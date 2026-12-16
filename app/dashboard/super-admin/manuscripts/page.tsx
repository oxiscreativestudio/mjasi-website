"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAdminManuscripts, useAdminStats, useBulkDeleteManuscripts } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api"
import { DeleteConfirmationDialog } from "@/components/ui/delete-confirmation-dialog"

import {
  Search,
  Filter,
  Eye,
  FileText,
  User,
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  Download,
  MoreVertical,
  Users,
  RefreshCw,
  Edit,
  Trash2,
  ExternalLink,
  Mail,
  FileCheck,
} from "@/components/ui/icons"
import { formatAuthors } from "@/lib/helpers"

export default function AdminManuscriptsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [selectedManuscripts, setSelectedManuscripts] = useState<number[]>([])
  const [page, setPage] = useState(1)
  const [showDropdownId, setShowDropdownId] = useState<number | null>(null)
  const [updatingStatusId, setUpdatingStatusId] = useState<number | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [bulkDeleteDialogOpen, setBulkDeleteDialogOpen] = useState(false)

  const { toast } = useToast()
  const router = useRouter()

  // Manuscripts list (paginated) for table
  const {
    data,
    isLoading,
    mutate,
  } = useAdminManuscripts({
    q: search || undefined,
    status: statusFilter === "all" ? undefined : statusFilter,
    type: typeFilter === "all" ? undefined : typeFilter,
    page,
  })

  // Global stats for the top cards
  const {
    data: stats,
    isLoading: isStatsLoading,
  } = useAdminStats()

  const { trigger: bulkDelete } = useBulkDeleteManuscripts()

  const list = data?.data || []
  const meta = data?.meta

  const statusOptions = [
    { value: "all", label: "All Status", color: "#6b7280", icon: Filter },
    { value: "submitted", label: "Submitted", color: "#6b7280", icon: AlertCircle },
    { value: "under_review", label: "Under Review", color: "#f59e0b", icon: AlertCircle },
    { value: "revision_required", label: "Revision Required", color: "#3b82f6", icon: RefreshCw },
    { value: "accepted", label: "Accepted", color: "#10b981", icon: CheckCircle },
    { value: "rejected", label: "Rejected", color: "#ef4444", icon: XCircle },
    { value: "published", label: "Published", color: "#8b5cf6", icon: TrendingUp },
  ]

  const typeOptions = [
    { value: "all", label: "All Types" },
    { value: "research_paper", label: "Research Paper" },
    { value: "review_article", label: "Review Article" },
    { value: "case_study", label: "Case Study" },
    { value: "book_review", label: "Book Review" },
  ]

  // Helper to get counts from manuscripts_by_status
  const manuscriptStatusCounts = useMemo(() => {
    const map: Record<string, number> = {}

    const byStatus = (stats as any)?.manuscripts_by_status

    // handle both array-of-rows and plain object map
    if (Array.isArray(byStatus)) {
      byStatus.forEach((row: any) => {
        if (!row) return
        const status = row.status ?? row.name ?? row.key
        const count = Number(row.count ?? row.value ?? 0)
        if (status) {
          map[status] = (map[status] ?? 0) + (Number.isNaN(count) ? 0 : count)
        }
      })
    } else if (byStatus && typeof byStatus === "object") {
      Object.entries(byStatus).forEach(([status, value]) => {
        const count = Number(value)
        map[status] = Number.isNaN(count) ? 0 : count
      })
    }

    return map
  }, [stats])

  const totalManuscripts = (stats as any)?.total_manuscripts ?? meta?.total ?? 0
  const underReviewCount = manuscriptStatusCounts["under_review"] ?? 0
  const acceptedCount = manuscriptStatusCounts["accepted"] ?? 0
  const pendingReviewersCount = manuscriptStatusCounts["submitted"] ?? 0

  const getStatusBadge = (status: string) => {
    const option =
      statusOptions.find((opt) => opt.value === status) ||
      statusOptions.find((opt) => opt.value === "submitted")!

    const Icon = option.icon

    return (
      <Badge
        className="flex items-center gap-1 border px-2 py-1"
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

  const formatDate = (dateString: string) => {
    if (!dateString) return "—"
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const toggleManuscriptSelection = (id: number) => {
    setSelectedManuscripts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const toggleSelectAll = () => {
    if (selectedManuscripts.length === list.length) {
      setSelectedManuscripts([])
    } else {
      setSelectedManuscripts(list.map((m) => m.id))
    }
  }

  const handleBulkAction = (action: string) => {
    switch (action) {
      case "export":
        if (selectedManuscripts.length > 0) {
          const ids = selectedManuscripts.join(",")
          router.push(`/dashboard/super-admin/manuscripts/export?ids=${ids}`)
        }
        break
      case "delete":
        if (selectedManuscripts.length > 0) {
          setBulkDeleteDialogOpen(true)
        }
        break
      default:
        console.log(`Bulk ${action} for manuscripts:`, selectedManuscripts)
        break
    }
  }

  const handleBulkDeleteConfirm = async () => {
    try {
      await bulkDelete({ ids: selectedManuscripts })
      setSelectedManuscripts([])
      await mutate()
    } catch (error) {
      console.error(error)
      throw error // Let the dialog handle it
    }
  }

  const toggleDropdown = (id: number) => {
    setShowDropdownId(showDropdownId === id ? null : id)
  }

  const handleClickOutside = () => {
    setShowDropdownId(null)
  }

  // --- NEW: actions wired to API ---

  const handleChangeStatus = async (id: number, status: string) => {
    try {
      setUpdatingStatusId(id)
      await api.post(`/manuscripts/${id}/decision-from-reviews`, { status })
      toast({
        title: "Status updated",
        description: `Manuscript status changed to "${status.replace("_", " ")}".`,
      })
      await mutate()
      setShowDropdownId(null)
    } catch (error: any) {
      console.error(error)
      toast({
        title: "Failed to update status",
        description: error?.message || "Please try again.",
        variant: "destructive",
      })
    } finally {
      setUpdatingStatusId(null)
    }
  }

  const handleDeleteManuscript = (id: number) => {
    setDeleteId(id)
    setShowDropdownId(null)
  }

  const handleSingleDeleteConfirm = async () => {
    if (!deleteId) return
    try {
      await api.delete(`/manuscripts/${deleteId}`)
      await mutate()
    } catch (error) {
      console.error(error)
      throw error
    }
  }

  // Navigate to publish / schedule page for a manuscript
  const handlePublishManuscript = (id: number) => {
    // 🔧 tweak this path if your publish route is different
    router.push(`/dashboard/super-admin/manuscripts/${id}/publish`)
  }

  return (
    <RequireRole roles={["super-admin"]}>
      <div className="space-y-8" onClick={handleClickOutside}>
        {/* Header */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center border border-mubas-process-blue bg-mubas-process-blue">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: "#25215d" }}>
                  Manuscript Management
                </h1>
                <p className="text-gray-600">
                  Manage all manuscripts, track submissions, and oversee peer review
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="border border-gray-300 hover:bg-gray-50"
                onClick={() => mutate()}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border border-gray-300 hover:bg-gray-50"
                onClick={() => router.push("/dashboard/super-admin/manuscripts/export")}
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border bg-white border-gray-100">
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Total Manuscripts
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#25215d" }}>
                    {isStatsLoading ? "…" : totalManuscripts}
                  </div>
                </div>
                <div className="w-12 h-12 flex items-center justify-center" style={{ backgroundColor: "#25215d" }}>
                  <FileText className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-white border-gray-100">
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Under Review
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#1782c5" }}>
                    {isStatsLoading ? "…" : underReviewCount}
                  </div>
                </div>
                <div className="w-12 h-12 flex items-center justify-center" style={{ backgroundColor: "#1782c5" }}>
                  <AlertCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-white border-gray-100">
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Accepted
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#edd899" }}>
                    {isStatsLoading ? "…" : acceptedCount}
                  </div>
                </div>
                <div className="w-12 h-12 flex items-center justify-center" style={{ backgroundColor: "#edd899" }}>
                  <CheckCircle className="h-6 w-6" style={{ color: "#25215d" }} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-white border-gray-100">
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Pending Review
                  </div>
                  <div className="text-3xl font-bold mt-2" style={{ color: "#1782c5" }}>
                    {isStatsLoading ? "…" : pendingReviewersCount}
                  </div>
                </div>
                <div className="w-12 h-12 flex items-center justify-center" style={{ backgroundColor: "#1782c5" }}>
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card className="border bg-white border-gray-100">
          <CardHeader className="border-b border-gray-100 pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>
                  All Manuscripts
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  {meta
                    ? `${meta.total} manuscripts found • Page ${meta.current_page} of ${meta.last_page}`
                    : "Loading manuscripts..."}
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            {/* Search & Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 mb-8">
              <div className="lg:col-span-3">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search manuscripts by title, author, or keywords..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      setPage(1)
                    }}
                    className="pl-12 py-3 border border-gray-300 focus:border-gray-400"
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
                      <SelectValue placeholder="Status" />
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
                  value={typeFilter}
                  onValueChange={(value) => {
                    setTypeFilter(value)
                    setPage(1)
                  }}
                >
                  <SelectTrigger className="w-full border border-gray-300">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-500" />
                      <SelectValue placeholder="Type" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {typeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Select defaultValue="newest" onValueChange={() => { }}>
                  <SelectTrigger className="w-full border border-gray-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <SelectValue placeholder="Sort" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest first</SelectItem>
                    <SelectItem value="oldest">Oldest first</SelectItem>
                    <SelectItem value="modified">Last modified</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Bulk Actions Bar */}
            {selectedManuscripts.length > 0 && (
              <div className="flex items-center justify-between p-4 mb-4 border border-gray-200 bg-gray-50">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-700">
                    {selectedManuscripts.length} manuscript
                    {selectedManuscripts.length !== 1 ? "s" : ""} selected
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Select defaultValue="actions" onValueChange={(value) => handleBulkAction(value)}>
                    <SelectTrigger className="w-48 border border-gray-300">
                      <SelectValue placeholder="Bulk actions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="assign">Assign reviewers</SelectItem>
                      <SelectItem value="status">Change status</SelectItem>
                      <SelectItem value="export">Export selected</SelectItem>
                      <SelectItem value="delete">Delete selected</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border border-gray-300 hover:bg-gray-100"
                    onClick={() => setSelectedManuscripts([])}
                  >
                    Clear
                  </Button>
                </div>
              </div>
            )}

            {/* Manuscripts Table */}
            {isLoading ? (
              <div className="flex justify-center py-16">
                <div className="text-center">
                  <LoadingSpinner className="mx-auto mb-4" />
                  <p className="text-gray-500">Loading manuscripts...</p>
                </div>
              </div>
            ) : list.length === 0 ? (
              <div className="text-center py-16 border border-gray-200">
                <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No manuscripts found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
                <Button
                  variant="outline"
                  className="border border-gray-300 hover:bg-gray-50"
                  onClick={() => {
                    setSearch("")
                    setStatusFilter("all")
                    setTypeFilter("all")
                    setPage(1)
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className="border border-gray-200">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 bg-gray-50">
                  <div className="col-span-1 flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedManuscripts.length === list.length && list.length > 0}
                      onChange={toggleSelectAll}
                      className="h-4 w-4 border border-gray-300"
                    />
                  </div>
                  <div className="col-span-5 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Manuscript Details
                  </div>
                  <div className="col-span-2 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Status
                  </div>
                  <div className="col-span-3 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Details
                  </div>
                  <div className="col-span-1 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Actions
                  </div>
                </div>

                {/* Manuscripts List */}
                <div className="divide-y divide-gray-100">
                  {list.map((m) => (
                    <div
                      key={m.id}
                      className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-50 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="col-span-1 flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedManuscripts.includes(m.id)}
                          onChange={() => toggleManuscriptSelection(m.id)}
                          className="h-4 w-4 border border-gray-300"
                        />
                      </div>

                      <div className="col-span-5">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between">
                            <Link href={`/dashboard/super-admin/manuscripts/${m.id}`} className="group">
                              <h4 className="font-bold text-gray-900 group-hover:underline">
                                {m.title || "Untitled Manuscript"}
                              </h4>
                            </Link>
                            <ExternalLink className="h-4 w-4 text-gray-400" />
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {m.abstract?.slice(0, 120) || "No abstract available"}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            <span className="text-xs px-2 py-1 border border-gray-200 text-gray-700">
                              {m.manuscript_type?.replace("_", " ") || "Research Paper"}
                            </span>
                            {m.keywords
                              ?.split(",")
                              .slice(0, 2)
                              .map((keyword: string, idx: number) => (
                                <span
                                  key={idx}
                                  className="text-xs px-2 py-1 border border-gray-200 text-gray-700"
                                >
                                  {keyword.trim()}
                                </span>
                              ))}
                          </div>
                        </div>
                      </div>

                      <div className="col-span-2">
                        <div className="space-y-2">
                          {getStatusBadge(m.status || "submitted")}
                          <div className="text-xs text-gray-500">MS-{m.id}</div>
                        </div>
                      </div>

                      <div className="col-span-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-gray-500" />
                            <span className="text-sm font-medium text-gray-900">
                              {formatAuthors(m.authors) || m.author?.name || "Unknown Author"}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <div className="text-xs text-gray-500">Submitted</div>
                              <div className="text-sm font-medium text-gray-900">
                                {formatDate(m.created_at || "")}
                              </div>
                            </div>
                            {m.updated_at && m.updated_at !== m.created_at && (
                              <div>
                                <div className="text-xs text-gray-500">Updated</div>
                                <div className="text-sm font-medium text-gray-900">
                                  {formatDate(m.updated_at || "")}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="col-span-1">
                        <div className="flex items-center gap-2">
                          <div className="relative">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border border-gray-300 hover:border-gray-400"
                              onClick={() => toggleDropdown(m.id)}
                            >
                              <MoreVertical className="h-4 w-4" />
                            </Button>

                            {/* Dropdown Menu */}
                            {showDropdownId === m.id && (
                              <div
                                className="absolute right-0 mt-1 w-56 bg-white border border-gray-200 shadow-lg z-50"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <div className="py-1">
                                  <Link href={`/dashboard/super-admin/manuscripts/${m.id}`}>
                                    <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer">
                                      <Eye className="h-4 w-4" />
                                      <span>View Details</span>
                                    </div>
                                  </Link>

                                  <Link href={`/dashboard/super-admin/manuscripts/${m.id}/edit`}>
                                    <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer">
                                      <Edit className="h-4 w-4" />
                                      <span>Edit Manuscript</span>
                                    </div>
                                  </Link>

                                  <Link href={`/dashboard/super-admin/manuscripts/${m.id}/reviews`}>
                                    <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer">
                                      <Users className="h-4 w-4" />
                                      <span>Manage Reviews</span>
                                    </div>
                                  </Link>

                                  <Link href={`/dashboard/super-admin/manuscripts/${m.id}/assign`}>
                                    <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer">
                                      <User className="h-4 w-4" />
                                      <span>Assign Reviewers</span>
                                    </div>
                                  </Link>

                                  {/* Contact Author */}
                                  {m.author?.email ? (
                                    <a
                                      href={`mailto:${m.author.email}`}
                                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                                    >
                                      <Mail className="h-4 w-4" />
                                      <span>Contact Author</span>
                                    </a>
                                  ) : (
                                    <div className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 cursor-not-allowed">
                                      <Mail className="h-4 w-4" />
                                      <span>No author email</span>
                                    </div>
                                  )}

                                  {/* Publish / Schedule (only when accepted) */}
                                  {m.status === "accepted" && (
                                    <>
                                      <div className="border-t border-gray-100 my-1" />
                                      <button
                                        type="button"
                                        className="w-full flex items-center gap-2 px-4 py-2 text-left text-sm hover:bg-gray-50"
                                        onClick={() => handlePublishManuscript(m.id)}
                                      >
                                        <TrendingUp className="h-4 w-4" />
                                        <span>Publish / Schedule in Issue</span>
                                      </button>
                                    </>
                                  )}

                                  {/* Status actions (NO submitted, NO published here) */}
                                  <div className="border-t border-gray-100 my-1" />
                                  <div className="px-4 py-1 text-xs font-semibold text-gray-500 uppercase">
                                    Change Status
                                  </div>


                                  {/* Revision Required */}
                                  <button
                                    type="button"
                                    className="w-full flex items-center gap-2 px-4 py-2 text-left text-sm hover:bg-gray-50"
                                    onClick={() => handleChangeStatus(m.id, "revision_required")}
                                    disabled={updatingStatusId === m.id}
                                  >
                                    <RefreshCw className="h-4 w-4" />
                                    <span>Mark as Revision Required</span>
                                  </button>

                                  {/* Accepted */}
                                  <button
                                    type="button"
                                    className="w-full flex items-center gap-2 px-4 py-2 text-left text-sm hover:bg-gray-50"
                                    onClick={() => handleChangeStatus(m.id, "accepted")}
                                    disabled={updatingStatusId === m.id}
                                  >
                                    <CheckCircle className="h-4 w-4" />
                                    <span>Mark as Accepted</span>
                                  </button>

                                  {/* Rejected */}
                                  <button
                                    type="button"
                                    className="w-full flex items-center gap-2 px-4 py-2 text-left text-sm hover:bg-gray-50"
                                    onClick={() => handleChangeStatus(m.id, "rejected")}
                                    disabled={updatingStatusId === m.id}
                                  >
                                    <XCircle className="h-4 w-4" />
                                    <span>Mark as Rejected</span>
                                  </button>

                                  <div className="border-t border-gray-100 my-1" />

                                  <button
                                    type="button"
                                    className="w-full flex items-center gap-2 px-4 py-2 text-left text-sm hover:bg-red-50 text-red-600"
                                    onClick={() => handleDeleteManuscript(m.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                    <span>Delete Manuscript</span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-8 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  Showing {(meta.current_page - 1) * meta.per_page + 1} to{" "}
                  {Math.min(meta.current_page * meta.per_page, meta.total)} of {meta.total} manuscripts
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(page - 1)}
                    disabled={page <= 1}
                    className="border border-gray-300 hover:border-gray-400 disabled:opacity-50"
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
                          className={`border ${page === pageNum ? "border" : "border-gray-300 hover:border-gray-400"
                            }`}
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
                    className="border border-gray-300 hover:border-gray-400 disabled:opacity-50"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        <DeleteConfirmationDialog
          open={!!deleteId}
          onOpenChange={(open) => !open && setDeleteId(null)}
          onConfirm={handleSingleDeleteConfirm}
          itemName={list.find(m => m.id === deleteId)?.title || "manuscript"}
        />

        <DeleteConfirmationDialog
          open={bulkDeleteDialogOpen}
          onOpenChange={setBulkDeleteDialogOpen}
          onConfirm={handleBulkDeleteConfirm}
          itemCount={selectedManuscripts.length}
        />
      </div>
    </RequireRole>
  )
}
