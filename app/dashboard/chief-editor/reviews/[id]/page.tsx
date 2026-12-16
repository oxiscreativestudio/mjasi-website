"use client"

import { use } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useReview } from "@/hooks/use-api"
import { ArrowLeft, Edit, CalendarDays, User, FileText, AlignLeft, UserCheck } from "@/components/ui/icons"

export default function AdminReviewDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <RequireRole roles={["chief_editor"]}>
      <ReviewDetails reviewId={id} />
    </RequireRole>
  )
}

function ReviewDetails({ reviewId }: { reviewId: string }) {
  const { data: review, isLoading, error } = useReview(reviewId)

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

  const formatDate = (value?: string | null) => {
    if (!value) return "—"
    return new Date(value).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/chief-editor/reviews"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to reviews
      </Link>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <span>Review ID {review.id}</span>
            <span>•</span>
            <span className="capitalize">{review.review_type?.replace("_", " ") || "Standard"} Review</span>
            <span>•</span>
            <span>Round {review.round_number || 1}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Reviewer feedback</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline">
            <Link href={`/dashboard/chief-editor/reviews/${review.id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit review
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Status & Decision</CardTitle>
            <CardDescription>Review process details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Current Status</p>
              <Badge variant="secondary" className="w-fit capitalize text-sm px-3 py-1">
                {review.status}
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Recommendation</p>
              <Badge className="capitalize text-sm px-3 py-1">
                {review.decision || review.recommendation || "Pending"}
              </Badge>
            </div>
            <div className="pt-4 border-t space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Assigned:</span>
                <span className="font-medium">{formatDate(review.assigned_at)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Due Date:</span>
                <span className="font-medium">{formatDate(review.due_at)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-indigo-600 font-semibold">
                <span>Submitted:</span>
                <span>{formatDate(review.submitted_at)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-lg">Parties involved</CardTitle>
              <CardDescription>Reviewer and assigning editor</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Reviewer</p>
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <p className="font-semibold text-base">{review.reviewer?.name}</p>
                  <p className="text-sm text-muted-foreground">{review.reviewer?.email}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <Badge variant="outline" className="text-xs capitalize">
                      Invitation: {review.invitation_status || "Accepted"}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Assigned By</p>
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <p className="font-semibold text-base">{review.assigned_by_editor?.name || "N/A"}</p>
                  <p className="text-sm text-muted-foreground">{review.assigned_by_editor?.email || ""}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between border-b bg-muted/30 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
              <FileText className="h-3 w-3" />
              Manuscript Info
            </div>
            <CardTitle className="text-xl">
              {review.manuscript?.title || "Untitled Manuscript"}
            </CardTitle>
          </div>
          {review.manuscript?.id && (
            <Button variant="outline" size="sm" asChild>
              <Link href={`/dashboard/chief-editor/manuscripts/${review.manuscript.id}`}>
                <FileText className="h-4 w-4 mr-2" />
                View manuscript
              </Link>
            </Button>
          )}
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase font-bold">Manuscript ID</p>
              <p className="font-mono text-sm">#{review.manuscript?.id}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase font-bold">Author</p>
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                {review.manuscript?.author?.name || "Unknown Author"}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase font-bold">Abstract</p>
            <p className="text-sm leading-relaxed text-muted-foreground italic">
              {review.manuscript?.abstract || "No abstract available."}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase font-bold">Keywords</p>
            <div className="flex flex-wrap gap-2">
              {review.manuscript?.keywords ? (
                review.manuscript.keywords.split(",").map((kw) => (
                  <Badge key={kw} variant="outline" className="font-normal text-xs">
                    {kw.trim()}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-muted-foreground">No keywords</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-indigo-50/10 border-indigo-100">
          <CardHeader>
            <div className="flex items-center gap-2 text-xs text-indigo-600 uppercase font-bold tracking-wider mb-1">
              <AlignLeft className="h-3 w-3" />
              Public Feedback
            </div>
            <CardTitle className="text-lg">Comments to Author</CardTitle>
            <CardDescription>Visible in the author dashaboard</CardDescription>
          </CardHeader>
          <CardContent>
            {review.comments_to_author ? (
              <p className="text-base text-foreground whitespace-pre-wrap leading-relaxed">{review.comments_to_author}</p>
            ) : review.comments ? (
              <p className="text-base text-foreground whitespace-pre-wrap leading-relaxed">{review.comments}</p>
            ) : (
              <p className="text-sm text-muted-foreground">No comments provided for the author.</p>
            )}
          </CardContent>
        </Card>

        <Card className="bg-amber-50/10 border-amber-100">
          <CardHeader>
            <div className="flex items-center gap-2 text-xs text-amber-600 uppercase font-bold tracking-wider mb-1">
              <UserCheck className="h-3 w-3" />
              Confidential Feedback
            </div>
            <CardTitle className="text-lg text-amber-900">Comments to Editor</CardTitle>
            <CardDescription>Only visible to editors and admins</CardDescription>
          </CardHeader>
          <CardContent>
            {review.comments_to_editor ? (
              <p className="text-base text-amber-900/80 whitespace-pre-wrap leading-relaxed">{review.comments_to_editor}</p>
            ) : (
              <p className="text-sm text-muted-foreground italic">No confidential comments provided.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
