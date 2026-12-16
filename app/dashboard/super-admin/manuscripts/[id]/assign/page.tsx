"use client"

import { use, useMemo, useState } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useAdminUsers, useAssignReviewers, useManuscript } from "@/hooks/use-api"
import { mutate } from "swr"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Search, UserCheck, Users } from "@/components/ui/icons"
import type { User } from "@/lib/types"
import type { ApiError } from "@/lib/api"

export default function AdminAssignReviewersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <RequireRole roles={["super-admin"]}>
      <AssignReviewersContent manuscriptId={id} />
    </RequireRole>
  )
}

function AssignReviewersContent({ manuscriptId }: { manuscriptId: string }) {
  const { toast } = useToast()
  const { data: manuscript, isLoading: manuscriptLoading } = useManuscript(manuscriptId)
  const [search, setSearch] = useState("")
  const [selectedReviewers, setSelectedReviewers] = useState<number[]>([])
  const [error, setError] = useState<string | null>(null)

  const { data: usersData, isLoading: usersLoading } = useAdminUsers()
  const { trigger, isMutating } = useAssignReviewers(manuscriptId)

  const reviewers = useMemo(() => {
    const all = usersData?.data || []
    const filtered = all.filter((user: User) => user.roles?.includes("reviewer"))
    if (!search.trim()) return filtered
    return filtered.filter((user) =>
      `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase())
    )
  }, [usersData, search])

  const toggleReviewer = (id: number) => {
    setSelectedReviewers((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]
    )
  }

  const handleAssign = async () => {
    if (selectedReviewers.length === 0) {
      setError("Select at least one reviewer to assign")
      return
    }

    setError(null)

    try {
      await trigger({ reviewer_ids: selectedReviewers })
      toast({
        title: "Reviewers Assigned",
        description: "Selected reviewers have been notified.",
      })
      mutate((key) => typeof key === "string" && key.includes("manuscripts"))
      setSelectedReviewers([])
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || "Failed to assign reviewers. Please try again.")
    }
  }

  return (
    <div className="space-y-6">
      <Link
        href={`/dashboard/super-admin/manuscripts/${manuscriptId}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to manuscript
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Assign reviewers</CardTitle>
          <CardDescription>
            Select reviewers to invite. Reviewers with fewer assignments are listed first.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Manuscript <span className="font-medium text-foreground">{manuscript?.title}</span>
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
              <Badge variant="outline" className="capitalize">
                {manuscript?.status || "submitted"}
              </Badge>
              {manuscript?.manuscript_type && (
                <Badge variant="secondary">{manuscript.manuscript_type}</Badge>
              )}
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reviewers by name or email"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="pl-9"
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {manuscript?.status === 'published' && (
            <Alert variant="destructive">
              <AlertDescription>Reviewers cannot be assigned to published manuscripts.</AlertDescription>
            </Alert>
          )}

          <div className="rounded border border-border divide-y max-h-[420px] overflow-auto">
            {usersLoading ? (
              <div className="flex justify-center py-12">
                <LoadingSpinner />
              </div>
            ) : reviewers.length === 0 ? (
              <div className="py-12 text-center text-sm text-muted-foreground">
                No reviewers found. Try a different search query.
              </div>
            ) : (
              reviewers.map((reviewer) => (
                <label
                  key={reviewer.id}
                  className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-muted/50 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={selectedReviewers.includes(reviewer.id)}
                      onCheckedChange={() => toggleReviewer(reviewer.id)}
                    />
                    <div>
                      <p className="font-medium">{reviewer.name}</p>
                      <p className="text-xs text-muted-foreground">{reviewer.email}</p>
                      <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {reviewer.roles?.join(", ")}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline">Available</Badge>
                </label>
              ))
            )}
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {selectedReviewers.length} reviewer{selectedReviewers.length === 1 ? "" : "s"} selected
            </p>
            <Button onClick={handleAssign} disabled={isMutating || selectedReviewers.length === 0 || manuscript?.status === 'published'}>
              {isMutating && <LoadingSpinner size="sm" className="mr-2" />}
              <UserCheck className="h-4 w-4 mr-2" />
              Assign reviewers
            </Button>
          </div>
        </CardContent>
      </Card>

      {manuscriptLoading ? null : (
        <Card>
          <CardHeader>
            <CardTitle>Current assignments</CardTitle>
            <CardDescription>Reviewers already attached to this manuscript</CardDescription>
          </CardHeader>
          <CardContent>
            {manuscript?.reviewer_assignments && manuscript.reviewer_assignments.length > 0 ? (
              <div className="space-y-3">
                {manuscript.reviewer_assignments.map((assignment) => (
                  <div
                    key={assignment.id || assignment.reviewer?.email}
                    className="flex items-center justify-between rounded border border-border px-4 py-3"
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
          </CardContent>
        </Card>
      )}
    </div>
  )
}
