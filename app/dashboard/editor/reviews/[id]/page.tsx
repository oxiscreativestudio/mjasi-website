"use client"

import { use } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useReview } from "@/hooks/use-api"
import { ArrowLeft, Edit, CalendarDays, User, FileText } from "@/components/ui/icons"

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
        <CardContent>
          {review.comments ? (
            <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{review.comments}</p>
          ) : (
            <p className="text-sm text-muted-foreground">No comments provided.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
