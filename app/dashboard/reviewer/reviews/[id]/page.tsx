"use client"

import { useState, use } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  FileText,
  Download,
  Loader2,
  AlertCircle,
  User,
  Calendar,
} from "@/components/ui/icons"

import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useReview, useSubmitReview, useManuscript, useDownloadManuscript, useDownloadReviewAttachment } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import { mutate } from "swr"
import { api, type ApiError } from "@/lib/api"
import type { ReviewAttachment, ReviewDecision, ReviewStatus } from "@/lib/types"

export default function ReviewDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { toast } = useToast()

  const { data: review, isLoading: isReviewLoading } = useReview(id)
  const { trigger, isMutating } = useSubmitReview(id)

  // Figure out manuscript id from either the relation or a plain manuscript_id field
  const manuscriptId = review?.manuscript?.id ?? review?.manuscript_id ?? ""

  // Use ManuscriptResource for full details (abstract, author, file info, etc.)
  const { data: manuscript, isLoading: isManuscriptLoading } = useManuscript(manuscriptId)

  const { trigger: downloadManuscript, isMutating: isDownloadingManuscript } = useDownloadManuscript()
  const { trigger: downloadAttachment, isMutating: isDownloadingAttachment } = useDownloadReviewAttachment()

  // State
  const [commentsToAuthor, setCommentsToAuthor] = useState("")
  const [commentsToEditor, setCommentsToEditor] = useState("")
  const [recommendation, setRecommendation] = useState<ReviewDecision | "">("")

  // Scoring state: array of { criterion: string, score: number }
  const [scores, setScores] = useState<{ criterion: string; score: number }[]>([])

  // Attachments state
  const [newAttachments, setNewAttachments] = useState<File[]>([])

  const [error, setError] = useState<string | null>(null)

  const handleDownloadManuscript = async () => {
    if (!manuscript) return
    try {
      await downloadManuscript({
        manuscriptId: manuscript.id,
        filename: manuscript.file_name || `manuscript-${manuscript.id}.pdf`
      })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Could not download the manuscript."
      toast({
        title: "Download Failed",
        description: message,
        variant: "destructive"
      })
    }
  }

  const handleDownloadAttachment = async (attachment: ReviewAttachment) => {
    try {
      if (attachment.download_url) {
        const response = await fetch(attachment.download_url, {
          headers: {
            Authorization: `Bearer ${api.getToken()}`,
          },
        })

        if (!response.ok) {
          throw new Error("Download failed")
        }

        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = attachment.original_name || attachment.filename
        document.body.appendChild(link)
        link.click()
        link.remove()
        window.URL.revokeObjectURL(url)
        return
      }

      await downloadAttachment({
        reviewId: id,
        filename: attachment.filename,
      })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Could not download the attachment."
      toast({
        title: "Download Failed",
        description: message,
        variant: "destructive"
      })
    }
  }

  // Scoring helpers
  const addScoreCriteria = () => {
    setScores([...scores, { criterion: "", score: 0 }])
  }

  const removeScoreCriteria = (index: number) => {
    setScores(scores.filter((_, i) => i !== index))
  }

  const updateScore = (index: number, field: "criterion" | "score", value: string | number) => {
    const newScores = [...scores]
    if (field === "score") {
      newScores[index].score = Number(value)
    } else {
      newScores[index].criterion = String(value)
    }
    setScores(newScores)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      const invalidFile = files.find((file) => {
        const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"]
        const extension = file.name.split(".").pop()?.toLowerCase()
        const isAllowedType = allowedTypes.includes(file.type) || ["pdf", "doc", "docx", "txt"].includes(extension || "")
        return !isAllowedType || file.size > 5 * 1024 * 1024
      })

      if (invalidFile) {
        setError("Only PDF, DOC, DOCX, or TXT files under 5 MB are allowed.")
        e.target.value = ""
        setNewAttachments([])
        return
      }

      setNewAttachments(files)
      setError(null)
    }
  }

  const handleSubmit = async () => {
    if (!commentsToAuthor.trim()) {
      setError("Please provide comments to the author")
      return
    }
    if (!recommendation) {
      setError("Please select a recommendation")
      return
    }
    if (newAttachments.length === 0 && (!review?.attachments || review.attachments.length === 0)) {
      setError("Please upload at least one attachment before submitting your review.")
      return
    }

    // Validate scores
    // Convert scores array to Record<string, number>
    const scoresRecord: Record<string, number> = {}

    // If user added criteria rows but left them empty, we might want to warn or just ignore
    for (const item of scores) {
      if (item.criterion.trim()) {
        scoresRecord[item.criterion.trim()] = item.score
      }
    }

    setError(null)

    try {
      await trigger({
        comments_to_author: commentsToAuthor,
        comments_to_editor: commentsToEditor,
        recommendation: recommendation,
        scores: Object.keys(scoresRecord).length > 0 ? scoresRecord : undefined,
        attachments: newAttachments
      })

      toast({
        title: "Review Submitted",
        description: "Your review has been submitted successfully.",
      })

      mutate((key) => typeof key === "string" && key.includes("/reviews"))
      router.push("/dashboard/reviewer/reviews")
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || "Failed to submit review")
    }
  }

  if (isReviewLoading || isManuscriptLoading) {
    return (
      <RequireRole roles={["reviewer", "super-admin"]}>
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </RequireRole>
    )
  }

  if (!review) {
    return (
      <RequireRole roles={["reviewer", "super-admin"]}>
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold">Review not found</h2>
          <Button asChild className="mt-4">
            <Link href="/dashboard/reviewer/reviews">Back to Reviews</Link>
          </Button>
        </div>
      </RequireRole>
    )
  }

  const isCompleted = review.status === "submitted" || review.status === "completed"

  // Prefer assigned_at from ReviewResource, fall back to created_at
  const assignedDate = review.assigned_at || review.created_at

  // Full manuscript details from ManuscriptResource when available
  const manuscriptTitle =
    manuscript?.title ?? review.manuscript?.title ?? `Manuscript #${manuscriptId || review.id}`

  const authorName = manuscript?.author?.name

  // Show existing comments from resource
  const existingCommentsAuthor = review.comments_to_author ?? review.comments ?? ""
  const existingCommentsEditor = review.comments_to_editor ?? ""

  const existingRecommendation = review.recommendation ?? review.decision ?? null

  const existingScores = review.scores as Record<string, unknown> | null

  return (
    <RequireRole roles={["reviewer", "super-admin"]}>
      <div className="space-y-6">
        <Link
          href="/dashboard/reviewer/reviews"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Reviews
        </Link>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{manuscriptTitle}</h1>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              {assignedDate && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Assigned: {new Date(assignedDate).toLocaleDateString()}
                </span>
              )}
              {authorName && (
                <span className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Author: {authorName}
                </span>
              )}
            </div>
          </div>
          <StatusBadge status={review.status as ReviewStatus} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Manuscript Details */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Manuscript Details
              </CardTitle>
              {manuscript?.status && (
                <CardDescription className="capitalize">
                  Status: {manuscript.status.replace("_", " ")}
                </CardDescription>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              {manuscript?.abstract && (
                <div>
                  <Label className="text-muted-foreground">Abstract</Label>
                  <p className="mt-1 text-sm leading-relaxed">{manuscript.abstract}</p>
                </div>
              )}

              {manuscript?.keywords && (
                <div>
                  <Label className="text-muted-foreground">Keywords</Label>
                  <p className="mt-1 text-sm">{manuscript.keywords}</p>
                </div>
              )}

              {manuscript?.id && (
                <Button
                  onClick={handleDownloadManuscript}
                  variant="outline"
                  className="w-full bg-transparent mt-4"
                  disabled={isDownloadingManuscript}
                >
                  {isDownloadingManuscript ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="mr-2 h-4 w-4" />
                  )}
                  {manuscript.file_name ? `Download ${manuscript.file_name}` : "Download Manuscript PDF"}
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Review Form */}
          <Card>
            <CardHeader>
              <CardTitle>Your Review</CardTitle>
              <CardDescription>
                {isCompleted ? "Your submitted review details" : "Provide your assessment of the manuscript"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Comments to Author */}
              <div className="space-y-2">
                <Label>Comments to Author (Required)</Label>
                {isCompleted ? (
                  <div className="p-3 bg-muted rounded-md text-sm whitespace-pre-wrap">
                    {existingCommentsAuthor || "No comments provided"}
                  </div>
                ) : (
                  <Textarea
                    placeholder="Provide constructive feedback for the author..."
                    rows={6}
                    value={commentsToAuthor}
                    onChange={(e) => setCommentsToAuthor(e.target.value)}
                    disabled={isMutating}
                  />
                )}
              </div>

              {/* Comments to Editor */}
              <div className="space-y-2">
                <Label>Comments to Editor (Confidential)</Label>
                {isCompleted ? (
                  <div className="p-3 bg-muted rounded-md text-sm whitespace-pre-wrap">
                    {existingCommentsEditor || "No confidential comments provided"}
                  </div>
                ) : (
                  <Textarea
                    placeholder="Confidential remarks for the editor..."
                    rows={4}
                    value={commentsToEditor}
                    onChange={(e) => setCommentsToEditor(e.target.value)}
                    disabled={isMutating}
                  />
                )}
              </div>

              {/* Scoring Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Scoring Criteria</Label>
                  {!isCompleted && (
                    <Button variant="outline" size="sm" onClick={addScoreCriteria} type="button">
                      + Add Criteria
                    </Button>
                  )}
                </div>

                {isCompleted ? (
                  <div className="space-y-2">
                    {existingScores && Object.keys(existingScores).length > 0 ? (
                      Object.entries(existingScores).map(([key, value], idx) => (
                        <div key={idx} className="flex justify-between text-sm p-2 bg-muted rounded">
                          <span>{key}</span>
                          <span className="font-semibold">{String(value)}/5</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No scores provided.</p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {scores.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Input
                          placeholder="Criterion (e.g. Originality)"
                          value={item.criterion}
                          onChange={(e) => updateScore(index, "criterion", e.target.value)}
                          className="flex-1"
                        />
                        <Input
                          type="number"
                          min="0"
                          max="5"
                          className="w-20"
                          value={item.score}
                          onChange={(e) => updateScore(index, "score", e.target.value)}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 text-destructive hover:bg-destructive/10 shrink-0"
                          onClick={() => removeScoreCriteria(index)}
                        >
                          <span className="sr-only">Remove</span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </Button>
                      </div>
                    ))}
                    {scores.length === 0 && (
                      <p className="text-sm text-muted-foreground italic">No criteria added yet.</p>
                    )}
                  </div>
                )}
              </div>

              {/* Attachments */}
              <div className="space-y-3">
                <Label>Attachments</Label>
                {isCompleted ? (
                  <div className="space-y-2">
                    {review.attachments && review.attachments.length > 0 ? (
                      review.attachments.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-3 p-2 border rounded-md bg-muted/30">
                          <div className="min-w-0">
                            <p className="text-xs font-medium truncate max-w-[220px]">{file.original_name || file.filename}</p>
                            <p className="text-[10px] text-muted-foreground">
                              {file.mime || "Unknown type"}{file.size ? ` • ${(file.size / 1024 / 1024).toFixed(2)} MB` : ""}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 shrink-0"
                            onClick={() => handleDownloadAttachment(file)}
                            disabled={isDownloadingAttachment}
                          >
                            <Download className="h-3.5 w-3.5 mr-1" />
                            Download
                          </Button>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No attachments.</p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="grid w-full max-w-sm items-center gap-1.5">
                      <Label htmlFor="files" className="sr-only">Upload files</Label>
                      <Input
                        id="files"
                        type="file"
                        multiple
                        className="cursor-pointer"
                        onChange={handleFileChange}
                      />
                    </div>
                    {newAttachments.length > 0 && (
                      <ul className="text-sm space-y-1">
                        {newAttachments.map((f, i) => (
                          <li key={i} className="text-muted-foreground flex items-center gap-2">
                            <FileText className="h-3 w-3" /> {f.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-4 border-t">
                <Label>Recommendation (Required)</Label>
                {isCompleted ? (
                  <div className="p-3 bg-muted rounded-md text-sm capitalize font-medium">
                    {existingRecommendation ? String(existingRecommendation).replace("_", " ") : "No recommendation"}
                  </div>
                ) : (
                  <RadioGroup
                    value={recommendation}
                    onValueChange={(v) => setRecommendation(v as ReviewDecision)}
                    disabled={isMutating}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                  >
                    <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-accent cursor-pointer">
                      <RadioGroupItem value="accept" id="accept" />
                      <Label htmlFor="accept" className="font-normal cursor-pointer flex-1">
                        Accept
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-accent cursor-pointer">
                      <RadioGroupItem value="minor_revision" id="minor" />
                      <Label htmlFor="minor" className="font-normal cursor-pointer flex-1">
                        Minor Revision
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-accent cursor-pointer">
                      <RadioGroupItem value="major_revision" id="major" />
                      <Label htmlFor="major" className="font-normal cursor-pointer flex-1">
                        Major Revision
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-accent cursor-pointer">
                      <RadioGroupItem value="reject" id="reject" />
                      <Label htmlFor="reject" className="font-normal cursor-pointer flex-1">
                        Reject
                      </Label>
                    </div>
                  </RadioGroup>
                )}
              </div>

              {!isCompleted && (
                <Button onClick={handleSubmit} className="w-full mt-4" disabled={isMutating}>
                  {isMutating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit Review
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </RequireRole>
  )
}
