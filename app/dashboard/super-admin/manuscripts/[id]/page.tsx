"use client"

import { use } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Badge } from "@/components/ui/badge"
import { useManuscript, useDownloadManuscript } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import {
  ArrowLeft,
  Download,
  CalendarDays,
  Clock,
  User,
  FileText,
  Edit,
  Users,
  UserPlus,
  ChevronRight,
  FileCheck2,
  Tag,
} from "@/components/ui/icons"
import { formatAuthors } from "@/lib/helpers"

export default function AdminManuscriptDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <RequireRole roles={["super-admin"]}>
      <ManuscriptDetails manuscriptId={id} />
    </RequireRole>
  )
}

function ManuscriptDetails({ manuscriptId }: { manuscriptId: string }) {
  const { data: manuscript, isLoading, error } = useManuscript(manuscriptId)
  const { trigger: downloadManuscript, isMutating: isDownloading } = useDownloadManuscript()
  const { toast } = useToast()

  const handleDownload = async () => {
    if (!manuscript) return
    try {
      await downloadManuscript({
        manuscriptId: manuscript.id,
        filename: manuscript.file_name || `manuscript-${manuscript.id}.pdf`
      })
    } catch (err: any) {
      toast({
        title: "Download Failed",
        description: err.message || "Could not download the manuscript.",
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

  if (error || !manuscript) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Unable to load manuscript details.</p>
        <Button asChild variant="outline">
          <Link href="/dashboard/super-admin/manuscripts">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to manuscripts
          </Link>
        </Button>
      </div>
    )
  }

  const extended = manuscript as typeof manuscript & {
    type?: string
    keywords?: string
    reviewer_assignments?: {
      id?: number
      reviewer: { name?: string; email?: string }
      status?: string
      assigned_at?: string
    }[]
    status_history?: { status: string; changed_at: string; note?: string }[]
    decision_notes?: string
    word_count?: number
  }

  const formatDate = (value?: string) => {
    if (!value) return "—"
    return new Date(value).toLocaleString("en-US", {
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
        href="/dashboard/super-admin/manuscripts"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to manuscripts
      </Link>

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <StatusBadge status={manuscript.status as any} />
            <Badge variant="secondary" className="flex items-center gap-1">
              <FileText className="h-3.5 w-3.5" />
              MS-{manuscript.id}
            </Badge>
            {extended.type && (
              <Badge className="bg-blue-50 border border-blue-100 text-blue-700 capitalize">
                {extended.type.replace("_", " ")}
              </Badge>
            )}
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">{manuscript.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <CalendarDays className="h-4 w-4" />
              Submitted {formatDate(manuscript.created_at || undefined)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Updated {formatDate(manuscript.updated_at || undefined)}
            </span>
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {manuscript.author?.name}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {manuscript.status !== 'published' && (
            <>
              <Button variant="outline" asChild>
                <Link href={`/dashboard/super-admin/manuscripts/${manuscript.id}/assign`}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Assign reviewers
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={`/dashboard/super-admin/manuscripts/${manuscript.id}/reviews`}>
                  <Users className="h-4 w-4 mr-2" />
                  Manage reviews
                </Link>
              </Button>
            </>
          )}
          <Button asChild>
            <Link href={`/dashboard/super-admin/manuscripts/${manuscript.id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit manuscript
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Abstract</CardTitle>
          </CardHeader>
          <CardContent>
            {manuscript.abstract ? (
              <p className="leading-relaxed text-muted-foreground whitespace-pre-wrap">
                {manuscript.abstract}
              </p>
            ) : (
              <p className="text-muted-foreground italic">No abstract provided.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Metadata</CardTitle>
            <CardDescription>Submission context</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Word count</span>
              <span className="font-medium">{extended.word_count || "—"}</span>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Keywords</div>
              {extended.keywords ? (
                <div className="flex flex-wrap gap-2">
                  {extended.keywords.split(",").map((keyword) => (
                    <Badge key={keyword} variant="outline" className="capitalize flex items-center gap-1">
                      <Tag className="h-3 w-3" />
                      {keyword.trim()}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No keywords provided</p>
              )}
            </div>
            {manuscript.id && (
              <Button
                variant="outline"
                className="w-full"
                onClick={handleDownload}
                disabled={isDownloading}
              >
                {isDownloading ? (
                  <LoadingSpinner size="sm" className="mr-2" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Download manuscript
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Author</CardTitle>
            <CardDescription>Contact information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                {manuscript.author?.name?.[0]}
              </div>
              <div>
                <p className="font-medium">{manuscript.author?.name}</p>
                <p className="text-sm text-muted-foreground">{manuscript.author?.email}</p>
              </div>
            </div>
            {manuscript.authors && (
              <div className="pt-2">
                <p className="text-xs font-bold text-muted-foreground uppercase">Author(s)</p>
                <p className="text-sm font-medium">{formatAuthors(manuscript.authors)}</p>
              </div>
            )}
            <div className="text-sm text-muted-foreground">
              Track submissions, communicate decisions, and keep author updated on reviewer progress.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Review progress</CardTitle>
            <CardDescription>Assignments and submissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {manuscript.assigned_editor && (
              <div className="flex flex-col gap-1 p-3 border border-purple-100 bg-purple-50/50 rounded">
                <span className="text-xs font-bold text-purple-700 uppercase">Assigned Associate Editor</span>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-purple-600" />
                  <span className="font-semibold text-purple-900">{manuscript.assigned_editor.name}</span>
                </div>
              </div>
            )}
            <div className="text-sm font-bold text-muted-foreground uppercase tracking-tight">Assigned Reviewers</div>
            {extended.reviewer_assignments && extended.reviewer_assignments.length > 0 ? (
              <div className="space-y-3">
                {extended.reviewer_assignments.map((assignment, index) => (
                  <div
                    key={assignment.id || assignment.reviewer?.email || index}
                    className="flex items-center justify-between rounded border border-border px-3 py-2"
                  >
                    <div>
                      <p className="font-medium">{assignment.reviewer?.name}</p>
                      <p className="text-xs text-muted-foreground">{assignment.reviewer?.email}</p>
                    </div>
                    <Badge variant="outline" className="capitalize">
                      {assignment.status || "pending"}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No reviewers assigned yet.</p>
            )}
            <Button asChild variant="secondary" className="w-full">
              <Link href={`/dashboard/super-admin/manuscripts/${manuscript.id}/assign`}>
                Manage assignments
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Status timeline</CardTitle>
          <CardDescription>Track every editorial decision</CardDescription>
        </CardHeader>
        <CardContent>
          {extended.status_history && extended.status_history.length > 0 ? (
            <div className="space-y-4">
              {extended.status_history.map((entry, index) => (
                <div key={`${entry.status}-${index}`} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-3 w-3 rounded-full bg-primary" />
                    {index !== extended.status_history!.length - 1 && (
                      <div className="w-px flex-1 bg-border" />
                    )}
                  </div>
                  <div className="flex-1 pb-4 border-b last:border-none">
                    <div className="flex items-center justify-between">
                      <Badge className="capitalize">
                        {entry.status?.replace("_", " ") || "Updated"}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{formatDate(entry.changed_at)}</span>
                    </div>
                    {entry.note && <p className="text-sm text-muted-foreground mt-2">{entry.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No historical events recorded yet.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reviews</CardTitle>
          <CardDescription>All reviewer submissions for this manuscript</CardDescription>
        </CardHeader>
        <CardContent>
          {manuscript.reviews && manuscript.reviews.length > 0 ? (
            <div className="space-y-4">
              {manuscript.reviews.map((review) => (
                <div key={review.id} className="rounded border border-border p-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="font-semibold">{review.reviewer?.name}</p>
                      <p className="text-xs text-muted-foreground">{review.reviewer?.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="capitalize">
                        {review.decision || "pending"}
                      </Badge>
                      <Badge variant="secondary">{review.status}</Badge>
                    </div>
                  </div>
                  {review.comments && (
                    <p className="mt-3 text-sm text-muted-foreground whitespace-pre-wrap">
                      {review.comments}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>Submitted {formatDate(review.updated_at || undefined)}</span>
                    <span className="flex items-center gap-1">
                      <FileCheck2 className="h-4 w-4" />
                      Review ID {review.id}
                    </span>
                    <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-xs">
                      <Link href={`/dashboard/super-admin/reviews/${review.id}`}>
                        View full review
                        <ChevronRight className="h-3 w-3 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No reviewer feedback submitted yet. Assign reviewers to start the process.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
