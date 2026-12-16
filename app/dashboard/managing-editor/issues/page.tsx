"use client"

// Managing Editor - Issues Page
// Based on EditorIssuesPage but tailored for Managing Editor role

import { useState } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useToast } from "@/hooks/use-toast"
import { mutate } from "swr"
import {
    Plus,
    Search,
    BookMarked,
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    Trash2,
    Edit,
    Calendar,
    Layers,
} from "@/components/ui/icons"
import { useIssues, useUpdateIssue, useDeleteIssue, useBulkDeleteIssues } from "@/hooks/use-api"
import { DeleteConfirmationDialog } from "@/components/ui/delete-confirmation-dialog"

// ---------------------------
// Status definitions
// ---------------------------
const VALID_STATUSES = [
    "draft",
    "open_for_submissions",
    "closed_for_submissions",
    "in_production",
    "published",
    "archived",
] as const

type Status = typeof VALID_STATUSES[number]

const STATUS_LABELS: Record<Status, string> = {
    draft: "Draft",
    open_for_submissions: "Open for Submissions",
    closed_for_submissions: "Closed for Submissions",
    in_production: "In Production",
    published: "Published",
    archived: "Archived",
}

// ---------------------------
// Page
// ---------------------------
export default function ManagingEditorIssuesPage() {
    const [statusFilter, setStatusFilter] = useState<string>("all")
    const [search, setSearch] = useState<string>("")
    const [page, setPage] = useState<number>(1)
    const [selectedIssues, setSelectedIssues] = useState<number[]>([])
    const [bulkDeleteDialogOpen, setBulkDeleteDialogOpen] = useState(false)

    const { data, isLoading, error } = useIssues({
        status: statusFilter === "all" ? undefined : statusFilter,
        q: search || undefined,
        page,
    })

    const { trigger: bulkDelete } = useBulkDeleteIssues()

    const meta = data?.meta
    const issues = data?.data ?? []
    const { toast } = useToast()

    const toggleIssueSelection = (id: number) => {
        setSelectedIssues((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
        )
    }

    const toggleSelectAll = () => {
        if (selectedIssues.length === issues.length) {
            setSelectedIssues([])
        } else {
            setSelectedIssues(issues.map((i: any) => i.id))
        }
    }

    const handleBulkDeleteConfirm = async () => {
        try {
            await bulkDelete({ ids: selectedIssues })
            setSelectedIssues([])
            refresh()
        } catch (error) {
            console.error(error)
            throw error
        }
    }

    const refresh = () => {
        mutate((key: any) => typeof key === "string" && key.startsWith("/issues"))
    }

    return (
        <RequireRole roles={["managing_editor", "super-admin"]}>
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 flex items-center justify-center border bg-mubas-gold border-mubas-gold rounded-none">
                                <BookMarked className="h-5 w-5 text-mubas-dark-blue" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-mubas-dark-blue">Issue Management</h1>
                                <p className="text-gray-600">Oversee issue production, content organization and publication</p>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="outline" onClick={refresh} className="rounded-none">
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Refresh
                            </Button>
                            <Button asChild className="bg-mubas-process-blue text-white rounded-none">
                                <Link href="/dashboard/managing-editor/issues/new"> {/* Keeping /editor/ route for sharing form logic or should I duplicate form? Keeping generic route is safer if form is shared */}
                                    <Plus className="h-4 w-4 mr-2" />
                                    New Issue
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <Card className="border border-gray-100 rounded-none shadow-none">
                    <CardContent className="pt-6">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input
                                    placeholder="Search by title or theme"
                                    className="pl-9 rounded-none"
                                    value={search}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                        setSearch(e.target.value)
                                        setPage(1)
                                    }}
                                />
                            </div>

                            <Select
                                value={statusFilter}
                                onValueChange={(v) => {
                                    setStatusFilter(v)
                                    setPage(1)
                                }}
                            >
                                <SelectTrigger className="rounded-none">
                                    <SelectValue placeholder="Filter by status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All statuses</SelectItem>
                                    {VALID_STATUSES.map((s) => (
                                        <SelectItem key={s} value={s}>{STATUS_LABELS[s]}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Button variant="outline" onClick={() => {
                                setSearch("")
                                setStatusFilter("all")
                                setPage(1)
                            }} className="rounded-none">
                                Clear Filters
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* States */}
                {isLoading && <LoadingSpinner className="mx-auto py-12" />}
                {error && (
                    <div className="text-center text-red-600 py-12">Failed to load issues.</div>
                )}

                {/* Bulk Actions Bar */}
                {selectedIssues.length > 0 && (
                    <div className="flex items-center justify-between p-4 border border-mubas-gold/30 bg-mubas-gold/10 rounded-none mb-4">
                        <div className="flex items-center gap-3 text-mubas-dark-blue font-medium">
                            <input
                                type="checkbox"
                                checked={selectedIssues.length === issues.length}
                                onChange={toggleSelectAll}
                                className="h-4 w-4 rounded-none border-gray-300"
                            />
                            <span>
                                {selectedIssues.length} issue
                                {selectedIssues.length !== 1 ? "s" : ""} selected
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => setBulkDeleteDialogOpen(true)}
                                className="rounded-none font-bold"
                            >
                                <Trash2 className="h-4 w-4 mr-1" />
                                DELETE SELECTED
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedIssues([])}
                                className="rounded-none"
                            >
                                CLEAR
                            </Button>
                        </div>
                    </div>
                )}

                {/* Issues Grid */}
                {!isLoading && !error && (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {issues.map((issue) => (
                            <IssueCard
                                key={issue.id}
                                issue={issue}
                                isSelected={selectedIssues.includes(issue.id)}
                                onSelect={() => toggleIssueSelection(issue.id)}
                            />
                        ))}
                    </div>
                )}

                <DeleteConfirmationDialog
                    open={bulkDeleteDialogOpen}
                    onOpenChange={setBulkDeleteDialogOpen}
                    onConfirm={handleBulkDeleteConfirm}
                    itemCount={selectedIssues.length}
                />

                {/* Pagination */}
                {meta && meta.last_page > 1 && (
                    <div className="flex items-center justify-between pt-4">
                        <p className="text-sm text-gray-500">
                            Showing {meta.from}–{meta.to} of {meta.total}
                        </p>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                disabled={meta.current_page === 1}
                                onClick={() => setPage((p: number) => p - 1)}
                                className="rounded-none"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="outline"
                                disabled={meta.current_page === meta.last_page}
                                onClick={() => setPage((p: number) => p + 1)}
                                className="rounded-none"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </RequireRole>
    )
}

// ---------------------------
// Issue Card
// ---------------------------
function IssueCard({
    issue,
    isSelected,
    onSelect,
}: {
    issue: any
    isSelected: boolean
    onSelect: () => void
}) {
    const updateIssue = useUpdateIssue(issue.id)
    const deleteIssue = useDeleteIssue(issue.id)
    const { toast } = useToast()
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

    const onStatusChange = async (status: Status) => {
        try {
            await updateIssue.trigger({ status })
            toast({ title: "Status updated", description: STATUS_LABELS[status] })
            mutate((key: any) => typeof key === "string" && key.startsWith("/issues"))
        } catch {
            toast({ title: "Update failed", variant: "destructive" })
        }
    }

    const onDeleteConfirm = async () => {
        try {
            await deleteIssue.trigger()
            mutate((key: any) => typeof key === "string" && key.startsWith("/issues"))
        } catch (error: any) {
            console.error(error)
            throw error
        }
    }

    return (
        <Card className={`border transition-all rounded-none shadow-none ${isSelected ? 'border-mubas-gold bg-mubas-gold/5' : 'border-gray-100 hover:border-gray-200'}`}>
            <CardHeader className="border-b border-gray-100 relative">
                <div className="absolute top-4 left-4">
                    <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={onSelect}
                        className="h-4 w-4 rounded-none border-gray-300"
                    />
                </div>
                <div className="flex items-start justify-between pl-8">
                    <div>
                        <CardTitle className="text-base text-mubas-dark-blue">
                            {issue.title || `Volume ${issue.volume}, Issue ${issue.number}`}
                        </CardTitle>
                        <CardDescription className="mt-1">
                            <span className="inline-flex items-center gap-2">
                                <Layers className="h-3 w-3" />
                                Vol {issue.volume} • No {issue.number}
                            </span>
                        </CardDescription>
                    </div>
                    <Badge className="bg-mubas-dark-blue text-white rounded-none py-1 px-3">
                        {STATUS_LABELS[issue.status as Status]}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-4">
                <div className="text-sm text-gray-600 flex items-center gap-2">
                    <Calendar className="h-4 w-4" /> {issue.year}
                    {issue.theme && ` • ${issue.theme}`}
                </div>

                <Select
                    value={issue.status}
                    onValueChange={onStatusChange}
                    disabled={updateIssue.isMutating}
                >
                    <SelectTrigger className="rounded-none">
                        <SelectValue />
                        {updateIssue.isMutating && <LoadingSpinner className="ml-2 h-4 w-4" />}
                    </SelectTrigger>
                    <SelectContent className="bg-gray-50">
                        {VALID_STATUSES.map((s) => (
                            <SelectItem key={s} value={s}>{STATUS_LABELS[s]}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <div className="flex justify-between pt-2">
                    <Button variant="outline" size="sm" asChild className="rounded-none">
                        <Link href={`/dashboard/managing-editor/issues/${issue.id}/edit`}>
                            <Edit className="h-4 w-4 mr-1" /> Edit
                        </Link>
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDeleteDialogOpen(true)}
                        className="text-red-600 border-red-300 hover:bg-red-50 rounded-none"
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>

                <DeleteConfirmationDialog
                    open={deleteDialogOpen}
                    onOpenChange={setDeleteDialogOpen}
                    onConfirm={onDeleteConfirm}
                    itemName={issue.title || `Issue ${issue.number}`}
                    isDeleting={deleteIssue.isMutating}
                />
            </CardContent>
        </Card>
    )
}
