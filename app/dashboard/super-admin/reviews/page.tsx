"use client"

import { useMemo, useState } from "react"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAdminReviews } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Filter,
  Eye,
  FileText,
  User,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Star,
  Download,
  MoreVertical,
  RefreshCw,
  Edit,
  ThumbsUp,
  Trash2,
  ThumbsDown,
  MessageSquare,
} from "@/components/ui/icons"

export default function AdminReviewsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [decisionFilter, setDecisionFilter] = useState("all")
  const [page, setPage] = useState(1)

  const {
    data,
    isLoading,
    mutate,
  } = useAdminReviews({
    q: search || undefined,
    status: statusFilter === "all" ? undefined : statusFilter,
    decision: decisionFilter === "all" ? undefined : decisionFilter,
    page,
  })

  const list = data?.data || []
  const meta = data?.meta

  const statusOptions = [
    { value: "all", label: "All Status", color: "#6b7280", icon: Filter },
    { value: "invited", label: "Invited", color: "#6b7280", icon: Clock },
    { value: "pending", label: "Pending", color: "#3b82f6", icon: CheckCircle },
    { value: "declined", label: "Declined", color: "#ef4444", icon: XCircle },
    { value: "in_progress", label: "In Progress", color: "#f59e0b", icon: AlertCircle },
    { value: "submitted", label: "Submitted", color: "#10b981", icon: CheckCircle },
    { value: "overdue", label: "Overdue", color: "#dc2626", icon: AlertCircle },
    { value: "cancelled", label: "Cancelled", color: "#9ca3af", icon: XCircle },
  ]

  const decisionOptions = [
    { value: "all", label: "All Decisions", color: "#6b7280", icon: Filter },
    { value: "accept", label: "Accept", color: "#10b981", icon: ThumbsUp },
    { value: "minor_revision", label: "Minor Revision", color: "#3b82f6", icon: RefreshCw },
    { value: "major_revision", label: "Major Revision", color: "#f59e0b", icon: AlertCircle },
    { value: "reject", label: "Reject", color: "#ef4444", icon: ThumbsDown },
    { value: "pending", label: "Pending", color: "#6b7280", icon: Clock },
  ]

  // Dynamic per-page counts for summary cards
  const { inProgressCount, submittedCount, overdueCount } = useMemo(() => {
    let inProgress = 0
    let submitted = 0
    let overdue = 0

    list.forEach((r) => {
      if (r.status === "in_progress") inProgress += 1
      if (r.status === "submitted") submitted += 1
      if (r.status === "overdue") overdue += 1
    })

    return { inProgressCount: inProgress, submittedCount: submitted, overdueCount: overdue }
  }, [list])

  const getStatusBadge = (status: string) => {
    const option =
      statusOptions.find((opt) => opt.value === status) ||
      statusOptions.find((opt) => opt.value === "invited")!
    const Icon = option.icon

    return (
      <Badge
        className="flex items-center gap-1 border"
        style={{
          backgroundColor: `${option.color}20`,
          color: option.color,
          borderColor: `${option.color}40`,
        }}
      >
        {Icon && <Icon className="h-3 w-3" />}
        <span className="capitalize">{option.label}</span>
      </Badge>
    )
  }

  const getDecisionBadge = (decision: string) => {
    const option =
      decisionOptions.find((opt) => opt.value === decision) ||
      decisionOptions.find((opt) => opt.value === "pending")!
    const Icon = option.icon

    return (
      <Badge
        className="flex items-center gap-1 border"
        style={{
          backgroundColor: `${option.color}20`,
          color: option.color,
          borderColor: `${option.color}40`,
        }}
      >
        {Icon && <Icon className="h-3 w-3" />}
        <span className="capitalize">{option.label}</span>
      </Badge>
    )
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return "—"
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getDaysRemaining = (dueDate: string | null | undefined) => {
    if (!dueDate) return null
    const due = new Date(dueDate)
    const today = new Date()
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <RequireRole roles={["super-admin"]}>
      <div className="space-y-8">
        <div className="border-b border-gray-200 pb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 flex items-center justify-center border border-mubas-dark-blue bg-mubas-dark-blue"
              >
                <Star className="h-6 w-6 text-mubas-gold" />
              </div>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: "#25215d" }}>
                  Review Management
                </h1>
                <p className="text-gray-600">
                  Monitor and manage all peer review activities in the system
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="border-gray-200 hover:bg-gray-50"
                onClick={() => mutate()}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm" className="border-gray-200 hover:bg-gray-50">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* List */}
        <Card className=" border border-gray-100 bg-white">
          <CardHeader className="border-b border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>
                  All Reviews
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  {meta
                    ? `${meta.total} reviews found • Page ${meta.current_page} of ${meta.last_page}`
                    : "Loading reviews..."}
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            {/* ... Search ... */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-8">
              <div className="lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search reviews..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      setPage(1)
                    }}
                    className="pl-12 py-3 border border-gray-300"
                  />
                </div>
              </div>
              <Select
                value={statusFilter}
                onValueChange={(value) => {
                  setStatusFilter(value)
                  setPage(1)
                }}
              >
                <SelectTrigger className="w-full border border-gray-300">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={decisionFilter}
                onValueChange={(value) => {
                  setDecisionFilter(value)
                  setPage(1)
                }}
              >
                <SelectTrigger className="w-full border border-gray-300">
                  <SelectValue placeholder="Decision" />
                </SelectTrigger>
                <SelectContent>
                  {decisionOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {isLoading ? (
              <div className="flex justify-center py-16">
                <LoadingSpinner />
              </div>
            ) : list.length === 0 ? (
              <div className="text-center py-16">
                <p>No reviews found</p>
              </div>
            ) : (
              <div className=" border border-gray-100 bg-white">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 bg-gray-50">
                  <div className="col-span-2 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Review Details
                  </div>
                  <div className="col-span-2 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Status
                  </div>
                  <div className="col-span-2 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Decision
                  </div>
                  <div className="col-span-3 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Reviewer & Manuscript
                  </div>
                  <div className="col-span-2 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Timeline
                  </div>
                  <div className="col-span-1 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Actions
                  </div>
                </div>

                <div className="divide-y divide-gray-100">
                  {list.map((r) => {
                    const daysRemaining = getDaysRemaining(r.due_at)
                    const showOverdue = daysRemaining !== null && daysRemaining < 0
                    const showSoon = daysRemaining !== null && daysRemaining >= 0 && daysRemaining <= 3

                    return (
                      <div
                        key={r.id}
                        className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="col-span-2">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-gray-900">#{r.id}</h4>
                              {r.comments_to_editor && (
                                <MessageSquare className="h-4 w-4 text-gray-400" />
                              )}
                            </div>
                            <div className="text-sm text-gray-600 line-clamp-2">
                              {r.comments || "—"}
                            </div>
                          </div>
                        </div>

                        <div className="col-span-2 flex items-start">
                          {getStatusBadge(r.status || "invited")}
                        </div>

                        <div className="col-span-2 flex items-start">
                          {getDecisionBadge(r.decision || "pending")}
                        </div>

                        <div className="col-span-3">
                          <div className="space-y-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-500" />
                                <span className="font-medium text-gray-900">
                                  {r.reviewer?.name || "Unassigned"}
                                </span>
                              </div>
                            </div>
                            <div>
                              <Link
                                href={`/dashboard/super-admin/manuscripts/${r.manuscript?.id}`}
                                className="text-sm font-medium hover:underline text-mubas-process-blue block truncate"
                              >
                                {r.manuscript?.title || `MS-${r.manuscript_id}`}
                              </Link>
                            </div>
                          </div>
                        </div>

                        <div className="col-span-2">
                          <div className="space-y-1">
                            {r.due_at && (
                              <div className="text-sm">
                                <span className="text-xs text-gray-500 block">Due</span>
                                <span className={showOverdue ? "text-red-600 font-bold" : ""}>
                                  {formatDate(r.due_at)}
                                </span>
                              </div>
                            )}
                            {r.submitted_at && (
                              <div className="text-sm">
                                <span className="text-xs text-gray-500 block">Submitted</span>
                                {formatDate(r.submitted_at)}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="col-span-1">
                          <Link href={`/dashboard/super-admin/reviews/${r.id}`}>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Pagination Controls ... */}
            {meta && meta.last_page > 1 && (
              <div className="flex items-center gap-2 mt-4 justify-center">
                <Button variant="outline" size="sm" onClick={() => setPage(page - 1)} disabled={page <= 1}>Previous</Button>
                <Button variant="outline" size="sm" onClick={() => setPage(page + 1)} disabled={page >= meta.last_page}>Next</Button>
              </div>
            )}

          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
