"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useReview, useSubmitReview } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { mutate } from "swr"
import { ArrowLeft } from "@/components/ui/icons"
import type { ApiError } from "@/lib/api"

const decisionOptions = [
  { value: "accept", label: "Accept" },
  { value: "minor_revision", label: "Minor Revision" },
  { value: "major_revision", label: "Major Revision" },
  { value: "reject", label: "Reject" },
]

export default function AdminEditReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <RequireRole roles={["chief_editor"]}>
      <EditReviewContent reviewId={id} />
    </RequireRole>
  )
}

function EditReviewContent({ reviewId }: { reviewId: string }) {
  const { toast } = useToast()
  const { data: review, isLoading, error } = useReview(reviewId)
  const { trigger, isMutating } = useSubmitReview(reviewId)

  const [decision, setDecision] = useState(decisionOptions[0].value)
  const [comments, setComments] = useState("")
  const [formError, setFormError] = useState<string | null>(null)

  useEffect(() => {
    if (review) {
      setDecision(review.decision || decisionOptions[0].value)
      setComments(review.comments || "")
    }
  }, [review])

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
          <Link href="/dashboard/chief-editor/reviews">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to reviews
          </Link>
        </Button>
      </div>
    )
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!comments.trim()) {
      setFormError("Comments are required to save a review.")
      return
    }

    setFormError(null)
    try {
      await trigger({ decision, comments })
      toast({
        title: "Review updated",
        description: "Reviewer feedback has been saved.",
      })
      mutate((key) => typeof key === "string" && key.includes("reviews"))
    } catch (err) {
      const apiError = err as ApiError
      setFormError(apiError.message || "Failed to update review. Please try again.")
    }
  }

  return (
    <div className="space-y-6">
      <Link
        href={`/dashboard/chief-editor/reviews/${review.id}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to review
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Edit review</CardTitle>
          <CardDescription>Update reviewer recommendation and comments</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && (
              <Alert variant="destructive">
                <AlertDescription>{formError}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <p className="text-sm font-medium">Decision</p>
              <Select value={decision} onValueChange={setDecision} disabled={isMutating}>
                <SelectTrigger>
                  <SelectValue placeholder="Select decision" />
                </SelectTrigger>
                <SelectContent>
                  {decisionOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Comments</p>
              <Textarea
                rows={8}
                value={comments}
                onChange={(event) => setComments(event.target.value)}
                disabled={isMutating}
              />
            </div>

            <Button type="submit" disabled={isMutating}>
              {isMutating && <LoadingSpinner size="sm" className="mr-2" />}
              Save review
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
