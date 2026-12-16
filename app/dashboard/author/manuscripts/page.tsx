"use client"

import { useState } from "react"
import { useManuscripts } from "@/hooks/use-api"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatusBadge } from "@/components/status-badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Plus, Search, Eye, Edit } from "@/components/ui/icons"
import Link from "next/link"
import type { ManuscriptStatus } from "@/lib/types"
import { CategoryBadge } from "@/components/ui/category-badge"

export default function AuthorManuscriptsPage() {
  return (
    <RequireRole roles={["author"]}>
      <ManuscriptsListContent />
    </RequireRole>
  )
}

function ManuscriptsListContent() {
  const [status, setStatus] = useState<string>("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const { data, isLoading } = useManuscripts({
    status: status || undefined,
    q: search || undefined,
    page,
  })

  const manuscripts = data?.data || []

  const canEdit = (manuscriptStatus: ManuscriptStatus) => {
    return ["submitted", "revision_required"].includes(manuscriptStatus)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">My Manuscripts</h1>
          <p className="text-muted-foreground">View and manage your manuscript submissions</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/author/manuscripts/new">
            <Plus className="h-4 w-4 mr-2" />
            Submit New
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="submitted">Submitted</SelectItem>
                <SelectItem value="under_review">Under Review</SelectItem>
                <SelectItem value="revision_required">Revision Required</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Manuscripts Table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner />
            </div>
          ) : manuscripts.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">No manuscripts found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left p-4 font-medium text-muted-foreground">Title</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Submitted</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Updated</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {manuscripts.map((manuscript) => (
                    <tr key={manuscript.id} className="border-b last:border-0 hover:bg-muted/30">
                      <td className="p-4">
                        <span className="font-medium text-foreground line-clamp-1">{manuscript.title}</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {manuscript.categories?.map(cat => (
                            <CategoryBadge key={cat.id} category={cat} className="text-[10px] px-1.5 py-0" />
                          ))}
                        </div>
                      </td>
                      <td className="p-4">
                        <StatusBadge status={manuscript.status} />
                      </td>
                      <td className="p-4 text-muted-foreground hidden md:table-cell">
                        {manuscript.created_at ? new Date(manuscript.created_at).toLocaleDateString() : "N/A"}
                      </td>
                      <td className="p-4 text-muted-foreground hidden lg:table-cell">
                        {manuscript.updated_at ? new Date(manuscript.updated_at).toLocaleDateString() : "N/A"}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/dashboard/author/manuscripts/${manuscript.id}`}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                          {canEdit(manuscript.status) && (
                            <Button variant="ghost" size="sm" asChild>
                              <Link href={`/dashboard/author/manuscripts/${manuscript.id}/edit`}>
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {data?.meta && data.meta.last_page > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
            Previous
          </Button>
          <span className="flex items-center px-4 text-sm text-muted-foreground">
            Page {data.meta.current_page} of {data.meta.last_page}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => p + 1)}
            disabled={page === data.meta.last_page}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
