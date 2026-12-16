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
    mutate, // SWR refresh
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
      statusOptions.find((opt) => opt.value === "invited")! // safe fallback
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
      decisionOptions.find((opt) => opt.value === "pending")! // safe fallback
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
    <RequireRole roles={["chief_editor"]}>
      <div className="space-y-8">
        {/* Header */}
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

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className=" border border-gray-100 bg-white">
            <CardContent className="">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Total Reviews
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#25215d" }}>
                    {meta?.total || 0}
                  </div>
                </div>
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ backgroundColor: "#25215d" }}
                >
                  <Star className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className=" border border-gray-100 bg-white">
            <CardContent className="">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    In Progress
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#1782c5" }}>
                    {inProgressCount}
                  </div>
                </div>
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ backgroundColor: "#1782c5" }}
                >
                  <AlertCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className=" border border-gray-100 bg-white">
            <CardContent className="">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Completed
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#edd899" }}>
                    {submittedCount}
                  </div>
                </div>
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ backgroundColor: "#edd899", color: "#25215d" }}
                >
                  <CheckCircle className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className=" border border-gray-100 bg-white">
            <CardContent className="">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Overdue
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#dc2626" }}>
                    {overdueCount}
                  </div>
                </div>
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ backgroundColor: "#dc2626" }}
                >
                  <AlertCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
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
            {/* Search & Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-8">
              <div className="lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search reviews by reviewer, manuscript, or comments..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      setPage(1)
                    }}
                    className="pl-12 py-3 border border-gray-300"
                  />
                </div>
              </div>

              <div>
                <Select
                  value={statusFilter}
                  onValueChange={(value) => {
                    setStatusFilter(value)
                    setPage(1)
                  }}
                >
                  <SelectTrigger className="w-full border border-gray-300">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-500" />
                      <SelectValue placeholder="Filter by status" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => {
                      const Icon = option.icon
                      return (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex items-center gap-2">
                            {Icon && <Icon className="h-4 w-4" style={{ color: option.color }} />}
                            {option.label}
                          </div>
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Select
                  value={decisionFilter}
                  onValueChange={(value) => {
                    setDecisionFilter(value)
                    setPage(1)
                  }}
                >
                  <SelectTrigger className="w-full border border-gray-300">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-500" />
                      <SelectValue placeholder="Filter by decision" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {decisionOptions.map((option) => {
                      const Icon = option.icon
                      return (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex items-center gap-2">
                            {Icon && <Icon className="h-4 w-4" style={{ color: option.color }} />}
                            {option.label}
                          </div>
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Select value="newest" onValueChange={() => { }}>
                  <SelectTrigger className="w-full border border-gray-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <SelectValue placeholder="Sort by date" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest first</SelectItem>
                    <SelectItem value="oldest">Oldest first</SelectItem>
                    <SelectItem value="due_date">Due date</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Reviews Table */}
            {isLoading ? (
              <div className="flex justify-center py-16">
                <div className="text-center">
                  <LoadingSpinner className="mx-auto mb-4" />
                  <p className="text-gray-500">Loading reviews...</p>
                </div>
              </div>
            ) : list.length === 0 ? (
              <div className="text-center py-16  border border-gray-100 bg-white">
                <Star className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
                <Button
                  variant="outline"
                  className="border-gray-300"
                  onClick={() => {
                    setSearch("")
                    setStatusFilter("all")
                    setDecisionFilter("all")
                    setPage(1)
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className=" border border-gray-100 bg-white">
                {/* Table Header */}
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

                {/* Reviews List */}
                <div className="divide-y divide-gray-100">
                  {list.map((r) => {
                    // Logic for days remaining using due_at
                    const daysRemaining = getDaysRemaining(r.due_at)
                    const showOverdue = daysRemaining !== null && daysRemaining < 0
                    const showSoon =
                      daysRemaining !== null && daysRemaining >= 0 && daysRemaining <= 3

                    return (
                      <div
                        key={r.id}
                        className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="col-span-2">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-gray-900 uppercase text-xs tracking-wider">Review ID: {r.id}</h4>
                              {r.comments_to_editor && (
                                <MessageSquare className="h-4 w-4 text-gray-400" />
                              )}
                            </div>
                            <div className="text-sm text-gray-600 line-clamp-2">
                              {r.comments?.slice(0, 120) || "No comments"}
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
                                  {r.reviewer?.name || "Unassigned Reviewer"}
                                </span>
                              </div>
                              <div className="text-xs text-gray-500 ml-6">
                                {r.reviewer?.email || "No email"}
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <FileText className="h-4 w-4 text-gray-500" />
                                <Link
                                  href={`/dashboard/chief-editor/manuscripts/${r.manuscript?.id}`}
                                  className="text-sm font-medium hover:underline leading-[120%]"
                                  style={{ color: "#1782c5" }}
                                >
                                  {r.manuscript?.title?.slice(0, 50) ||
                                    "Manuscript #" + r.manuscript_id}
                                  <div className="text-xs text-mubas-process-blue font-bold bg-mubas-process-blue/10 py-2 px-4 rounded-2xl w-fit mt-1 ">
                                    MS-{r.manuscript?.id}
                                  </div>
                                </Link>
                              </div>

                            </div>
                          </div>
                        </div>

                        <div className="col-span-2">
                          <div className="space-y-3">
                            <div>
                              <div className="text-xs text-gray-500 mb-1">Assigned</div>
                              <div className="text-sm font-medium text-gray-900">
                                {formatDate(r.created_at || "")}
                              </div>
                            </div>
                            {r.due_at && (
                              <div>
                                <div className="text-xs text-gray-500 mb-1 flex items-center justify-between">
                                  <span>Due Date</span>
                                  {/* Calendar Logic can be complex here so simplifying display */}
                                </div>
                                <div className="text-sm font-medium text-gray-900">
                                  {formatDate(r.due_at)}
                                </div>
                              </div>
                            )}
                            {r.submitted_at && (
                              <div>
                                <div className="text-xs text-gray-500 mb-1">Completed</div>
                                <div className="text-sm font-medium text-gray-900">
                                  {formatDate(r.submitted_at)}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="col-span-1">
                          <div className="flex items-center gap-1">
                            <div className="relative group">
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8 w-8 p-0 border-gray-300 hover:border-gray-400"
                              >
                                <MoreVertical className="h-4 w-4" />
                              </Button>

                              {/* Dropdown Menu */}
                              <div className="absolute right-0 mt-1 w-48 bg-white  border border-gray-100 bg-white shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                <div className="py-1">
                                  <Link href={`/dashboard/chief-editor/reviews/${r.id}`}>
                                    <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer">
                                      <Eye className="h-4 w-4" />
                                      <span>View Details</span>
                                    </div>
                                  </Link>
                                  <Link href={`/dashboard/chief-editor/reviews/${r.id}/edit`}>
                                    <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer">
                                      <Edit className="h-4 w-4" />
                                      <span>Edit Review</span>
                                    </div>
                                  </Link>

                                  <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer">
                                    <RefreshCw className="h-4 w-4" />
                                    <span>Send Reminder</span>
                                  </div>

                                  <Link href={`/dashboard/chief-editor/manuscripts/${r.manuscript?.id}`}>
                                    <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer">
                                      <FileText className="h-4 w-4" />
                                      <span>View Manuscript</span>
                                    </div>
                                  </Link>

                                  <div className="border-t border-gray-100 my-1" />

                                  <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-red-50 cursor-pointer text-red-600">
                                    <Trash2 className="h-4 w-4" />
                                    <span>Delete Review</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-8 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  Showing {(meta.current_page - 1) * meta.per_page + 1} to{" "}
                  {Math.min(meta.current_page * meta.per_page, meta.total)} of {meta.total} reviews
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(page - 1)}
                    disabled={page <= 1}
                    className="border-gray-300 disabled:opacity-50"
                  >
                    Previous
                  </Button>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, meta.last_page) }, (_, i) => {
                      let pageNum
                      if (meta.last_page <= 5) {
                        pageNum = i + 1
                      } else if (page <= 3) {
                        pageNum = i + 1
                      } else if (page >= meta.last_page - 2) {
                        pageNum = meta.last_page - 4 + i
                      } else {
                        pageNum = page - 2 + i
                      }

                      return (
                        <Button
                          key={pageNum}
                          variant={page === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => setPage(pageNum)}
                          className={page === pageNum ? "border" : "border-gray-300"}
                          style={
                            page === pageNum
                              ? {
                                backgroundColor: "#25215d",
                                borderColor: "#25215d",
                                color: "white",
                              }
                              : {}
                          }
                        >
                          {pageNum}
                        </Button>
                      )
                    })}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(page + 1)}
                    disabled={page >= meta.last_page}
                    className="border-gray-300 disabled:opacity-50"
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
