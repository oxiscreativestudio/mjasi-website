"use client"

import { use } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useManuscript } from "@/hooks/use-api"
import { ArrowLeft, Edit, UserCheck, PlusCircle, ChevronRight } from "@/components/ui/icons"

export default function AdminManuscriptReviewsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <RequireRole roles={["super-admin"]}>
      <ManuscriptReviewsContent manuscriptId={id} />
    </RequireRole>
  )
}

function ManuscriptReviewsContent({ manuscriptId }: { manuscriptId: string }) {
  const { data: manuscript, isLoading, error } = useManuscript(manuscriptId)

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error || !manuscript) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-muted-foreground">Unable to load manuscript reviews.</p>
        <Button asChild variant="outline">
          <Link href="/dashboard/super-admin/manuscripts">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to manuscripts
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
        href={`/dashboard/super-admin/manuscripts/${manuscript.id}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to manuscript
      </Link>

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Review workflow</p>
          <h1 className="text-2xl font-bold text-foreground">{manuscript.title}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <Link href={`/dashboard/super-admin/manuscripts/${manuscript.id}/assign`}>
              <UserCheck className="h-4 w-4 mr-2" />
              Assign reviewers
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/dashboard/super-admin/manuscripts/${manuscript.id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit manuscript
            </Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Assigned reviewers</CardTitle>
            <CardDescription>Track invitations and submissions</CardDescription>
          </div>
          <Button asChild variant="secondary">
            <Link href={`/dashboard/super-admin/manuscripts/${manuscript.id}/assign`}>
              <PlusCircle className="h-4 w-4 mr-2" />
              New assignment
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {manuscript.reviewer_assignments && manuscript.reviewer_assignments.length > 0 ? (
            <div className="space-y-3">
              {manuscript.reviewer_assignments.map((assignment) => (
                <div
                  key={assignment.id || assignment.reviewer?.email}
                  className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between rounded border border-border px-4 py-3"
                >
                  <div>
                    <p className="font-medium">{assignment.reviewer?.name}</p>
                    <p className="text-sm text-muted-foreground">{assignment.reviewer?.email}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <Badge variant="outline" className="capitalize">
                      {assignment.status || "pending"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      Assigned {formatDate(assignment.assigned_at)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No reviewer assignments yet.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reviews</CardTitle>
          <CardDescription>Decisions, comments, and submission history</CardDescription>
        </CardHeader>
        <CardContent>
          {manuscript.reviews && manuscript.reviews.length > 0 ? (
            <div className="space-y-4">
              {manuscript.reviews.map((review) => (
                <div key={review.id} className="rounded border border-border p-4 space-y-3">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="font-semibold">{review.reviewer?.name}</p>
                      <p className="text-sm text-muted-foreground">{review.reviewer?.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="capitalize">
                        {review.decision || "pending"}
                      </Badge>
                      <Badge variant="secondary">{review.status}</Badge>
                    </div>
                  </div>
                  {review.comments && (
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{review.comments}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span>Updated {formatDate(review.updated_at)}</span>
                    <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-xs">
                      <Link href={`/dashboard/super-admin/reviews/${review.id}`}>
                        View full review
                        <ChevronRight className="h-3 w-3 ml-1" />
                      </Link>
                    </Button>
                    <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-xs">
                      <Link href={`/dashboard/super-admin/reviews/${review.id}/edit`}>
                        Edit review
                        <Edit className="h-3 w-3 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No review submissions yet. Assign reviewers or send reminders.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
