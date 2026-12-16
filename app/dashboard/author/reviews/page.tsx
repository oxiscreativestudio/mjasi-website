"use client"

import { useMemo, useState } from "react"
import Link from "next/link"

import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LoadingSpinner } from "@/components/ui/loading-spinner"

import { useManuscripts } from "@/hooks/use-api"
import type { Manuscript, ManuscriptStatus } from "@/lib/types"
import {
  FileText,
  AlertCircle,
  CheckCircle,
  XCircle,
  RefreshCw,
  TrendingUp,
  Calendar,
  Search,
  ChevronRight,
} from "@/components/ui/icons"

const statusLabels: Record<string, string> = {
  submitted: "Submitted",
  under_review: "Under Review",
  revision_required: "Revision Required",
  accepted: "Accepted",
  rejected: "Rejected",
  published: "Published",
}

const statusColors: Record<string, { bg: string; border: string; text: string }> = {
  submitted: { bg: "#e5e7eb", border: "#d1d5db", text: "#374151" },
  under_review: { bg: "#fef3c7", border: "#fbbf24", text: "#92400e" },
  revision_required: { bg: "#dbeafe", border: "#60a5fa", text: "#1d4ed8" },
  accepted: { bg: "#d1fae5", border: "#34d399", text: "#065f46" },
  rejected: { bg: "#fee2e2", border: "#fca5a5", text: "#991b1b" },
  published: { bg: "#ede9fe", border: "#a855f7", text: "#4c1d95" },
}

function StatusBadge({ status }: { status: string }) {
  const config =
    statusColors[status] ??
    { bg: "#e5e7eb", border: "#d1d5db", text: "#374151" }

  const label = statusLabels[status] ?? status

  return (
    <Badge
      className="px-2 py-1 text-xs font-medium"
      style={{
        backgroundColor: config.bg,
        borderColor: config.border,
        color: config.text,
        borderWidth: 1,
      }}
    >
      {label}
    </Badge>
  )
}

export default function AuthorReviewStatusPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<ManuscriptStatus | "all">("all")
  const [page, setPage] = useState(1)

  // Role-aware: for authors, /manuscripts returns only their manuscripts
  const { data, isLoading } = useManuscripts({
    q: search || undefined,
    status: statusFilter === "all" ? undefined : statusFilter,
    page,
  })

  const manuscripts = (data?.data as Manuscript[] | undefined) ?? []
  const meta = data?.meta

  const stats = useMemo(() => {
    const total = manuscripts.length
    const byStatus: Record<string, number> = {}

    manuscripts.forEach((m) => {
      const s = m.status || "submitted"
      byStatus[s] = (byStatus[s] ?? 0) + 1
    })

    return {
      total,
      byStatus,
    }
  }, [manuscripts])

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return "—"
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <RequireRole roles={["author"]}>
      <div className="space-y-8">
        {/* Header */}
        <div className="border-b border-gray-200 pb-6 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center border border-mubas-process-blue bg-mubas-process-blue">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ color: "#25215d" }}>
                Review Status
              </h1>
              <p className="text-gray-600">
                Track the review progress and editorial decisions for all your submissions.
              </p>
            </div>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border bg-white border-gray-100">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Total Submissions
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#25215d" }}>
                    {meta?.total ?? stats.total}
                  </div>
                </div>
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-full"
                  style={{ backgroundColor: "#25215d" }}
                >
                  <FileText className="h-5 w-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-white border-gray-100">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Under Review
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#f59e0b" }}>
                    {stats.byStatus["under_review"] ?? 0}
                  </div>
                </div>
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-full"
                  style={{ backgroundColor: "#f59e0b" }}
                >
                  <AlertCircle className="h-5 w-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-white border-gray-100">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Revision Required
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#3b82f6" }}>
                    {stats.byStatus["revision_required"] ?? 0}
                  </div>
                </div>
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-full"
                  style={{ backgroundColor: "#3b82f6" }}
                >
                  <RefreshCw className="h-5 w-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-white border-gray-100">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Accepted / Published
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#10b981" }}>
                    {(stats.byStatus["accepted"] ?? 0) +
                      (stats.byStatus["published"] ?? 0)}
                  </div>
                </div>
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-full"
                  style={{ backgroundColor: "#10b981" }}
                >
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border bg-white border-gray-100">
          <CardHeader className="border-b border-gray-100 pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>
                  Your Submissions
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Overview of all manuscripts you have submitted and their current review stage.
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search by title or keywords..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      setPage(1)
                    }}
                    className="pl-12 py-3 border border-gray-300 focus:border-gray-400"
                  />
                </div>
              </div>

              {/* Status filter */}
              <div>
                <Select
                  value={statusFilter}
                  onValueChange={(value) => {
                    setStatusFilter(value as ManuscriptStatus | "all")
                    setPage(1)
                  }}
                >
                  <SelectTrigger className="w-full border border-gray-300">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    <SelectItem value="submitted">Submitted</SelectItem>
                    <SelectItem value="under_review">Under review</SelectItem>
                    <SelectItem value="revision_required">Revision required</SelectItem>
                    <SelectItem value="accepted">Accepted</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* List */}
            {isLoading ? (
              <div className="flex justify-center py-16">
                <div className="text-center">
                  <LoadingSpinner className="mx-auto mb-4" />
                  <p className="text-gray-500">Loading your submissions…</p>
                </div>
              </div>
            ) : manuscripts.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-gray-200 rounded-md">
                <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  You haven&apos;t submitted any manuscripts yet
                </h3>
                <p className="text-gray-500 mb-6">
                  Once you submit a manuscript, you&apos;ll see its review progress here.
                </p>
                <Button asChild>
                  <Link href="/dashboard/author/manuscripts/new">
                    Submit a Manuscript
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {manuscripts.map((m) => {
                  const reviews = (m as Manuscript & { reviews?: any[] }).reviews || []
                  const latestReview = reviews[0] // assuming ordered by created_at DESC in resource if needed

                  return (
                    <Card key={m.id} className="border border-gray-200">
                      <CardContent className="pt-4 pb-4">
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                          {/* Left: title + meta */}
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-2">
                              <Link
                                href={`/dashboard/author/manuscripts/${m.id}`}
                                className="group"
                              >
                                <h3 className="font-semibold text-gray-900 group-hover:underline">
                                  {m.title || "Untitled manuscript"}
                                </h3>
                              </Link>
                            </div>
                            <p className="text-sm text-gray-600 line-clamp-2">
                              {m.abstract || "No abstract provided."}
                            </p>
                            <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                Submitted: {formatDate(m.submitted_at || m.created_at)}
                              </span>
                              {m.decision_at && (
                                <span className="flex items-center gap-1">
                                  <TrendingUp className="h-3 w-3" />
                                  Decision: {formatDate(m.decision_at)}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Middle: status + review info */}
                          <div className="flex flex-col gap-2 min-w-[180px]">
                            <div className="flex items-center gap-2">
                              <StatusBadge status={m.status || "submitted"} />
                            </div>
                            <div className="text-xs text-gray-500">
                              <div>
                                Reviews:{" "}
                                <span className="font-medium text-gray-800">
                                  {reviews.length}
                                </span>
                              </div>
                              {latestReview && (
                                <div className="mt-1">
                                  <div>
                                    Latest recommendation:{" "}
                                    <span className="font-medium text-gray-800 capitalize">
                                      {latestReview.recommendation?.replace("_", " ") ||
                                        "—"}
                                    </span>
                                  </div>
                                  {latestReview.status && (
                                    <div>
                                      Review status:{" "}
                                      <span className="font-medium text-gray-800">
                                        {latestReview.status}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Right: actions */}
                          <div className="flex flex-col items-end gap-2 min-w-[140px]">
                            <Button asChild variant="outline" size="sm">
                              <Link href={`/dashboard/author/manuscripts/${m.id}`}>
                                View details
                                <ChevronRight className="h-4 w-4 ml-1" />
                              </Link>
                            </Button>
                            {"decision_comments" in m && (m as any).decision_comments && (
                              <p className="text-xs text-gray-500 text-right">
                                Editorial note:{" "}
                                <span className="font-medium text-gray-800">
                                  {(m as any).decision_comments}
                                </span>
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="text-xs text-gray-500">
                  Showing {(meta.current_page - 1) * meta.per_page + 1} to{" "}
                  {Math.min(meta.current_page * meta.per_page, meta.total)} of{" "}
                  {meta.total} submissions
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => setPage(page - 1)}
                  >
                    Previous
                  </Button>
                  <span className="text-xs text-gray-600">
                    Page {meta.current_page} of {meta.last_page}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page >= meta.last_page}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
