"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card"
import { useManuscripts } from "@/hooks/use-api"
import { api } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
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
    AlertCircle,
    CheckCircle,
    XCircle,
    TrendingUp,
    Clock,
    ClipboardCheck
} from "@/components/ui/icons"
import Link from "next/link"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"

const statusOptions = [
    { value: "all", label: "All Status", color: "#6b7280", icon: Filter },
    { value: "submitted", label: "Submitted", color: "#6b7280", icon: AlertCircle },
    { value: "under_review", label: "Under Review", color: "#f59e0b", icon: Clock },
    { value: "revision_required", label: "Revision Required", color: "#3b82f6", icon: RefreshCw },
    { value: "accepted", label: "Accepted", color: "#10b981", icon: CheckCircle },
    { value: "rejected", label: "Rejected", color: "#ef4444", icon: XCircle },
    { value: "published", label: "Published", color: "#8b5cf6", icon: TrendingUp },
]

export default function AssociateEditorManuscriptsPage() {
    const router = useRouter()
    const { user } = useAuth()
    const { toast } = useToast()

    const [search, setSearch] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [page, setPage] = useState(1)
    const [showDropdownId, setShowDropdownId] = useState<number | null>(null)
    const [confirmOpen, setConfirmOpen] = useState(false)
    const [confirmTitle, setConfirmTitle] = useState<string | undefined>(undefined)
    const [confirmDescription, setConfirmDescription] = useState<string | undefined>(undefined)
    const [confirmIntent, setConfirmIntent] = useState<"default" | "danger">("danger")
    const [confirmProcessing, setConfirmProcessing] = useState(false)
    const [confirmAction, setConfirmAction] = useState<(() => Promise<void>) | null>(null)

    // Fetch all manuscripts (or preferably, an endpoint that returns 'my' assignments)
    // For now, fetching all and filtering client-side or passing user ID if API supports it.
    // Assuming generic list for now and filtering.
    const { data: manuscripts, isLoading, mutate } = useManuscripts({
        status: statusFilter === "all" ? undefined : statusFilter,
        q: search || undefined,
        assigned_editor_id: user?.id,
        page,
    })

    const displayList = manuscripts?.data || []

    const getStatusBadge = (status: string) => {
        const option = statusOptions.find((opt) => opt.value === status) || statusOptions[1]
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
        <RequireRole roles={["associate_editor", "super-admin"]}>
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
                                    My Assignments
                                </h1>
                                <p className="text-gray-600">
                                    Manage manuscripts assigned to you for review and decision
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

                {/* Info Banner */}
                <div className="bg-mubas-process-blue/10 border border-mubas-process-blue/20 p-4 rounded-none flex items-start gap-3">
                    <ClipboardCheck className="h-5 w-5 text-mubas-process-blue mt-0.5" />
                    <div>
                        <h4 className="text-sm font-bold text-mubas-process-blue">Associate Editor Role</h4>
                        <p className="text-sm text-mubas-dark-blue mt-1">
                            You are viewing only manuscripts where you are the assigned editor. You can assign reviewers, track progress, and make editorial decisions for these submissions.
                        </p>
                    </div>
                </div>

                {/* Main Content Area */}
                <Card className="border bg-white border-gray-200 rounded-none">
                    <CardHeader className="border-b border-gray-100 pb-4">
                        <CardTitle className="text-lg font-bold text-mubas-dark-blue">
                            Assigned Manuscripts
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="pt-6">
                        {/* Toolbar */}
                        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 mb-8">
                            <div className="lg:col-span-4">
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                    <Input
                                        placeholder="Search your assignments..."
                                        value={search}
                                        onChange={(e) => {
                                            setSearch(e.target.value)
                                            setPage(1)
                                        }}
                                        className="pl-12 py-3 border border-gray-300 focus:border-gray-400 rounded-none"
                                    />
                                </div>
                            </div>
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
                        </div>

                        {/* List View */}
                        {isLoading ? (
                            <div className="flex justify-center py-16">
                                <LoadingSpinner />
                            </div>
                        ) : displayList.length === 0 ? (
                            <div className="text-center py-16 border border-gray-200 bg-gray-50 rounded-none">
                                <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments found</h3>
                                <p className="text-gray-500 mb-6">You don&apos;t have any manuscripts assigned matching your filters.</p>
                                <Button variant="outline" className="rounded-none" onClick={() => { setSearch(""); setStatusFilter("all"); }}>
                                    Clear Filters
                                </Button>
                            </div>
                        ) : (
                            <div className="border border-gray-200 rounded-none">
                                <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 bg-gray-50">
                                    <div className="col-span-6 font-medium text-sm text-gray-700 uppercase tracking-wide">Manuscript</div>
                                    <div className="col-span-2 font-medium text-sm text-gray-700 uppercase tracking-wide">Status</div>
                                    <div className="col-span-3 font-medium text-sm text-gray-700 uppercase tracking-wide">Meta</div>
                                    <div className="col-span-1 text-right"></div>
                                </div>

                                <div className="divide-y divide-gray-100">
                                    {displayList.map((m) => (
                                        <div
                                            key={m.id}
                                            className="grid grid-cols-12 gap-4 p-4 transition-colors cursor-pointer group hover:bg-gray-50"
                                            onClick={() => router.push(`/dashboard/associate-editor/manuscripts/${m.id}`)}
                                        >
                                            <div className="col-span-6">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs font-mono text-gray-400 bg-gray-100 px-1.5 rounded-sm">#{m.id}</span>
                                                        <h4 className="font-bold text-gray-900 group-hover:text-mubas-process-blue transition-colors line-clamp-1">{m.title}</h4>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-span-2 self-center">{getStatusBadge(m.status)}</div>
                                            <div className="col-span-3 self-center text-sm text-gray-600">
                                                <div className="flex items-center gap-2">
                                                    <User className="h-3.5 w-3.5 text-gray-400" />
                                                    <span className="truncate max-w-[140px]">{m.author?.name || 'Unknown'}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-3.5 w-3.5 text-gray-400" />
                                                    <span>{new Date(m.created_at || "").toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                            <div className="col-span-1 self-center flex justify-end">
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
                                                {showDropdownId === m.id && (
                                                    <div
                                                        className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 shadow-xl z-50 rounded-none py-1"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <Link href={`/dashboard/associate-editor/manuscripts/${m.id}`}>
                                                            <div className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 text-gray-700">
                                                                <Eye className="h-4 w-4" />
                                                                View Details & Manage
                                                            </div>
                                                        </Link>
                                                        <div
                                                            className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 text-gray-700 cursor-pointer"
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                setConfirmTitle("Remove all reviewers?")
                                                                setConfirmDescription("This will remove all assigned reviewers from this manuscript. This action cannot be undone.")
                                                                setConfirmIntent("danger")
                                                                setConfirmAction(async () => {
                                                                    setConfirmProcessing(true)
                                                                    try {
                                                                        await api.post(`/manuscripts/${m.id}/reset-reviewers`, {})
                                                                        toast({ title: 'Reviewers Reset', description: 'All reviewer assignments removed.' })
                                                                        mutate()
                                                                    } catch (err: unknown) {
                                                                        const message = err instanceof Error ? err.message : 'Failed to reset reviewers'
                                                                        toast({ title: 'Error', description: message, variant: 'destructive' })
                                                                    } finally {
                                                                        setConfirmProcessing(false)
                                                                    }
                                                                })
                                                                setConfirmOpen(true)
                                                            }}
                                                        >
                                                            <RefreshCw className="h-4 w-4" />
                                                            Reset Reviewers
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
            <ConfirmDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title={confirmTitle}
                description={confirmDescription}
                confirmLabel={confirmIntent === "danger" ? "Confirm" : "Confirm"}
                intent={confirmIntent}
                onConfirm={async () => {
                    if (confirmAction) await confirmAction()
                }}
                isProcessing={confirmProcessing}
            />
        </RequireRole>
    )
}
