"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card"
import { useManuscripts, useUsers } from "@/hooks/use-api"
import { useAuth } from "@/contexts/auth-context"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  Search,
  Filter,
  Eye,
  User,
  Calendar,
  MoreVertical,
  RefreshCw,
  Download,
  AlertCircle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Clock,
  Users
} from "@/components/ui/icons"
import Link from "next/link"

const statusOptions = [
  { value: "all", label: "All Status", color: "#6b7280", icon: Filter },
  { value: "submitted", label: "Submitted", color: "#6b7280", icon: AlertCircle },
  { value: "under_review", label: "Under Review", color: "#f59e0b", icon: Clock },
  { value: "revision_required", label: "Revision Required", color: "#3b82f6", icon: RefreshCw },
  { value: "accepted", label: "Accepted", color: "#10b981", icon: CheckCircle },
  { value: "rejected", label: "Rejected", color: "#ef4444", icon: XCircle },
  { value: "published", label: "Published", color: "#8b5cf6", icon: TrendingUp },
]

export default function EditorManuscriptsPage() {
  const router = useRouter()
  const { user, hasRole } = useAuth()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [page, setPage] = useState(1)
  const [showDropdownId, setShowDropdownId] = useState<number | null>(null)

  const isManagingEditor = hasRole("managing_editor")
  const isAssociateEditor = hasRole("associate_editor")
  const isChiefEditor = hasRole("chief_editor")

  // For Managing Editors, restrict to "accepted" only
  const effectiveStatusFilter = isManagingEditor ? "accepted" : (statusFilter === "all" ? undefined : statusFilter)

  // Main manuscripts fetch
  const { data: manuscripts, isLoading, mutate } = useManuscripts({
    status: effectiveStatusFilter,
    q: search || undefined,
    page,
  })

  // Additional fetches for Stats (replicating Dashboard logic for headers)
  const { data: revisionRequired } = useManuscripts({ status: "revision_required" })
  const { data: underReview } = useManuscripts({ status: "under_review" })
  const { data: allManuscriptsData } = useManuscripts() // for total count if needed globally

  const manuscriptList = manuscripts?.data || []
  const meta = manuscripts?.meta

  const stats = {
    total: allManuscriptsData?.meta?.total ?? 0,
    under_review: underReview?.meta?.total ?? 0,
    revision: revisionRequired?.meta?.total ?? 0,
    submitted: 0
  }

  const getStatusBadge = (status: string) => {
    const option = statusOptions.find((opt) => opt.value === status) || statusOptions[1] // Default to Submitted
    const Icon = option.icon

    return (
      <Badge
        className="flex items-center gap-1 border px-2 py-1 rounded-none"
        style={{
          backgroundColor: `${option.color}15`,
          color: option.color,
          borderColor: `${option.color}30`,
        }}
      >
        {Icon && <Icon className="h-3 w-3" />}
        <span className="text-xs font-medium capitalize">{option.label}</span>
      </Badge>
    )
  }

  return (
    <RequireRole roles={["editor", "super-admin", "chief_editor", "associate_editor", "managing_editor"]}>
      <div className="space-y-8" onClick={() => setShowDropdownId(null)}>
        {/* Header Section */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center border border-mubas-process-blue bg-mubas-process-blue rounded-none">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-mubas-dark-blue">
                  Manuscript Management
                </h1>
                <p className="text-gray-600">
                  {isManagingEditor
                    ? "Manage accepted manuscripts and publication process"
                    : "Manage all manuscripts, track submissions, and oversee peer review"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="border border-gray-300 hover:bg-gray-50 rounded-none"
                onClick={() => mutate()}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Summary Cards - Hide for Managing Editor as they only care about accepted */}
        {!isManagingEditor && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Card className="border bg-white border-gray-200 rounded-none">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                      Total Manuscripts
                    </div>
                    <div className="text-3xl font-bold mt-2 text-mubas-dark-blue">
                      {stats.total}
                    </div>
                  </div>
                  <div className="w-12 h-12 flex items-center justify-center bg-mubas-dark-blue rounded-none">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border bg-white border-gray-200 rounded-none">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                      Under Review
                    </div>
                    <div className="text-3xl font-bold mt-2 text-mubas-process-blue">
                      {stats.under_review}
                    </div>
                  </div>
                  <div className="w-12 h-12 flex items-center justify-center bg-mubas-process-blue rounded-none">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border bg-white border-gray-200 rounded-none">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                      Pending Decision
                    </div>
                    <div className="text-3xl font-bold mt-2 text-mubas-gold">
                      {stats.revision}
                    </div>
                  </div>
                  <div className="w-12 h-12 flex items-center justify-center bg-mubas-gold rounded-none">
                    <RefreshCw className="h-6 w-6 text-mubas-dark-blue" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content Area */}
        <Card className="border bg-white border-gray-200 rounded-none">
          <CardHeader className="border-b border-gray-100 pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-lg font-bold text-mubas-dark-blue">
                  {isManagingEditor ? "Accepted Manuscripts" : "All Manuscripts"}
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  {meta ? `${meta.total} manuscripts found • Page ${meta.current_page} of ${meta.last_page}` : 'Loading...'}
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            {/* Toolbar - Only show filter if not managing editor */}
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 mb-8">
              <div className="lg:col-span-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search by title, author, or ID..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      setPage(1)
                    }}
                    className="pl-12 py-3 border border-gray-300 focus:border-gray-400 rounded-none"
                  />
                </div>
              </div>
              {!isManagingEditor && (
                <div className="lg:col-span-2">
                  <Select
                    value={statusFilter}
                    onValueChange={(value) => {
                      setStatusFilter(value)
                      setPage(1)
                    }}
                  >
                    <SelectTrigger className="w-full border border-gray-300 rounded-none">
                      <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-gray-500" />
                        <SelectValue placeholder="Filter Status" />
                      </div>
                    </SelectTrigger>
                    <SelectContent className="rounded-none">
                      {statusOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value} className="rounded-none cursor-pointer">
                          <div className="flex items-center gap-2">
                            {option.icon && <option.icon className="h-4 w-4" style={{ color: option.color }} />}
                            {option.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {/* Table/List View */}
            {isLoading ? (
              <div className="flex justify-center py-16">
                <LoadingSpinner />
              </div>
            ) : manuscriptList.length === 0 ? (
              <div className="text-center py-16 border border-gray-200 bg-gray-50 rounded-none">
                <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No manuscripts found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
                <Button
                  variant="outline"
                  className="rounded-none"
                  onClick={() => {
                    setSearch("")
                    setStatusFilter("all")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="border border-gray-200 rounded-none">
                {/* Header Row */}
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 bg-gray-50">
                  <div className="col-span-6 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Manuscript Details
                  </div>
                  <div className="col-span-2 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Status
                  </div>
                  <div className="col-span-3 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Author & Date
                  </div>
                  <div className="col-span-1 font-medium text-sm text-gray-700 uppercase tracking-wide text-right">
                    Action
                  </div>
                </div>

                {/* Rows */}
                <div className="divide-y divide-gray-100">
                  {manuscriptList.map((m) => (
                    <div
                      key={m.id}
                      className={`grid grid-cols-12 gap-4 p-4 transition-colors cursor-pointer group ${isAssociateEditor && m.assigned_editor_id === user?.id
                        ? "bg-blue-50/60 hover:bg-blue-100/60 border-l-4 border-l-mubas-blue"
                        : "hover:bg-gray-50 border-l-4 border-l-transparent"
                        }`}
                      onClick={() => router.push(`/dashboard/editor/manuscripts/${m.id}`)}
                    >
                      <div className="col-span-6">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-gray-400 bg-gray-100 px-1.5 rounded-sm">
                              #{m.id}
                            </span>
                            <h4 className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                              {m.title}
                            </h4>
                            {isAssociateEditor && m.assigned_editor_id === user?.id && (
                              <Badge variant="outline" className="ml-2 text-[10px] h-5 bg-blue-100 text-blue-700 border-blue-200">
                                Assigned to you
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 line-clamp-2 pr-4">
                            {m.abstract || 'No abstract available.'}
                          </p>
                        </div>
                      </div>

                      <div className="col-span-2 self-center">
                        {getStatusBadge(m.status)}
                      </div>

                      <div className="col-span-3 self-center text-sm text-gray-600 space-y-1">
                        <div className="flex items-center gap-2">
                          <User className="h-3.5 w-3.5 text-gray-400" />
                          <span className="truncate max-w-[140px]">{m.author?.name || 'Unknown'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5 text-gray-400" />
                          <span>{new Date(m.created_at || "").toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="col-span-1 self-center flex justify-end relative">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 w-8 p-0 rounded-none border-gray-300"
                          onClick={(e) => {
                            e.stopPropagation()
                            setShowDropdownId(showDropdownId === m.id ? null : m.id)
                          }}
                        >
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Menu</span>
                        </Button>

                        {/* Dropdown Menu */}
                        {showDropdownId === m.id && (
                          <div
                            className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 shadow-xl z-50 rounded-none py-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Link href={`/dashboard/editor/manuscripts/${m.id}`}>
                              <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 text-gray-700">
                                <Eye className="h-4 w-4" />
                                View Details
                              </div>
                            </Link>
                            {m.status === 'submitted' && (
                              <Link href={`/dashboard/editor/manuscripts/${m.id}`}>
                                <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 text-gray-700">
                                  <Users className="h-4 w-4" />
                                  Assign Reviewers
                                </div>
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pagination settings */}
            {meta && meta.last_page > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8 py-4 bg-gray-50/50 rounded-none border border-gray-100">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(page - 1)}
                  disabled={page <= 1}
                  className="rounded-none w-24"
                >
                  Previous
                </Button>
                <span className="text-sm font-medium text-gray-600 px-4">
                  Page {meta.current_page} of {meta.last_page}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(page + 1)}
                  disabled={page >= meta.last_page}
                  className="rounded-none w-24"
                >
                  Next
                </Button>
              </div>
            )}

          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
