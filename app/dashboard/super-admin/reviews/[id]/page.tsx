"use client"

import { use } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useReview, useDownloadManuscript, useDownloadReviewAttachment } from "@/hooks/use-api"
import { ArrowLeft, Edit, CalendarDays, User, FileText, Download } from "@/components/ui/icons"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api"
import type { ReviewAttachment } from "@/lib/types"

export default function AdminReviewDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <RequireRole roles={["super-admin"]}>
      <ReviewDetails reviewId={id} />
    </RequireRole>
  )
}

function ReviewDetails({ reviewId }: { reviewId: string }) {
  const { data: review, isLoading, error } = useReview(reviewId)
  const { trigger: downloadManuscript, isMutating: isDownloadingManuscript } = useDownloadManuscript()
  const { trigger: downloadAttachment, isMutating: isDownloadingAttachment } = useDownloadReviewAttachment()
  const { toast } = useToast()

  const handleDownloadManuscript = async () => {
    if (!review?.manuscript) return
    try {
      await downloadManuscript({
        manuscriptId: review.manuscript.id,
        filename: review.manuscript.file_name || `manuscript-${review.manuscript.id}.pdf`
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
        reviewId: Number(reviewId),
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

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error || !review) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-muted-foreground">Unable to load review.</p>
        <Button asChild variant="outline">
          <Link href="/dashboard/super-admin/reviews">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to reviews
          </Link>
        </Button>
      </div>
    )
  }

  const formatDate = (value?: string | null) => {
    if (!value) return "—"
    return new Date(value).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/super-admin/reviews"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to reviews
      </Link>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Review ID {review.id}</p>
          <h1 className="text-2xl font-bold">Reviewer feedback</h1>
        </div>
        <Button asChild>
          <Link href={`/dashboard/super-admin/reviews/${review.id}/edit`}>
            <Edit className="h-4 w-4 mr-2" />
            Edit review
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Reviewer</CardTitle>
            <CardDescription>Assigned expert</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="font-medium">{review.reviewer?.name}</p>
            <p className="text-sm text-muted-foreground">{review.reviewer?.email}</p>
            <Badge variant="secondary" className="w-fit capitalize">
              {review.status}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Decision</CardTitle>
            <CardDescription>Final reviewer recommendation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Badge className="capitalize">{review.decision || "pending"}</Badge>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              Updated {formatDate(review.updated_at)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Manuscript</CardTitle>
            <CardDescription>Submission info</CardDescription>
          </div>
          <Button variant="outline" asChild>
            <Link href={`/dashboard/super-admin/manuscripts/${review.manuscript_id}`}>
              <FileText className="h-4 w-4 mr-2" />
              View manuscript
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-1">
          <p className="font-medium">{review.manuscript?.title}</p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="h-4 w-4" />
            {review.manuscript?.author?.name}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reviewer comments</CardTitle>
          <CardDescription>Shared with author and editorial team</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {review.comments ? (
            <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{review.comments}</p>
          ) : (
            <p className="text-sm text-muted-foreground">No comments provided.</p>
          )}

          {review.attachments && review.attachments.length > 0 && (
            <div className="pt-4 border-t">
              <p className="text-sm font-semibold mb-3">Review Attachments</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {review.attachments.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3 p-3 border rounded-lg bg-muted/20">
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{file.original_name || file.filename}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {file.mime || "Unknown type"}{file.size ? ` • ${(file.size / 1024 / 1024).toFixed(2)} MB` : ""}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownloadAttachment(file)}
                      disabled={isDownloadingAttachment}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
