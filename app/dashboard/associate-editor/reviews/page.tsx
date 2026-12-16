"use client"

import { useState } from "react"
import { RequireRole } from "@/components/require-role"
import { useReviews } from "@/hooks/use-api"
import { useAuth } from "@/contexts/auth-context"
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
    RefreshCw,
    Edit,
    ThumbsUp,
    ThumbsDown,
    MessageSquare,
    MoreVertical,
} from "@/components/ui/icons"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card"
import { api } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"

export default function AssociateEditorReviewsPage() {
    const { user } = useAuth()
    const { toast } = useToast()
    const [search, setSearch] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [decisionFilter, setDecisionFilter] = useState("all")
    const [page, setPage] = useState(1)
    const [confirmOpen, setConfirmOpen] = useState(false)
    const [confirmTitle, setConfirmTitle] = useState<string | undefined>(undefined)
    const [confirmDescription, setConfirmDescription] = useState<string | undefined>(undefined)
    const [confirmIntent, setConfirmIntent] = useState<"default" | "danger">("danger")
    const [confirmProcessing, setConfirmProcessing] = useState(false)
    const [confirmAction, setConfirmAction] = useState<(() => Promise<void>) | null>(null)

    const {
        data,
        isLoading,
        mutate,
    } = useReviews({
        q: search || undefined,
        status: statusFilter === "all" ? undefined : statusFilter,
        decision: decisionFilter === "all" ? undefined : decisionFilter,
        assigned_editor_id: user?.id,
        page,
    })

    // The backend is the source of truth for which reviews belong to this Associate Editor.
    // The review payload does not include the manuscript's assigned_editor_id in the nested object,
    // so client-side filtering by that field is unreliable and causes the list to appear empty.
    const list = data?.data || []

    const meta = data?.meta

    const statusOptions = [
        { value: "all", label: "All Status", color: "#6b7280", icon: Filter },
        { value: "invited", label: "Invited", color: "#6b7280", icon: Clock },
        { value: "accepted", label: "Accepted", color: "#3b82f6", icon: CheckCircle },
        { value: "declined", label: "Declined", color: "#ef4444", icon: XCircle },
        { value: "in_progress", label: "In Progress", color: "#f59e0b", icon: AlertCircle },
        { value: "completed", label: "Completed", color: "#10b981", icon: CheckCircle },
        { value: "overdue", label: "Overdue", color: "#dc2626", icon: AlertCircle },
    ]

    const decisionOptions = [
        { value: "all", label: "All Decisions", color: "#6b7280", icon: Filter },
        { value: "accept", label: "Accept", color: "#10b981", icon: ThumbsUp },
        { value: "minor_revision", label: "Minor Revision", color: "#3b82f6", icon: RefreshCw },
        { value: "major_revision", label: "Major Revision", color: "#f59e0b", icon: AlertCircle },
        { value: "reject", label: "Reject", color: "#ef4444", icon: ThumbsDown },
        { value: "pending", label: "Pending", color: "#6b7280", icon: Clock },
    ]

    const getStatusBadge = (status: string) => {
        const option =
            statusOptions.find((opt) => opt.value === status) ||
            statusOptions.find((opt) => opt.value === "invited")!
        const Icon = option.icon

        return (
            <Badge
                className="flex items-center gap-1 border rounded-none"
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
                className="flex items-center gap-1 border rounded-none"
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

    return (
        <RequireRole roles={["associate_editor", "chief_editor", "super-admin"]}>
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 flex items-center justify-center border border-mubas-dark-blue bg-mubas-dark-blue rounded-none">
                                <Star className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-mubas-dark-blue">
                                    Assigned Reviews
                                </h1>
                                <p className="text-gray-600">
                                    Monitor reviews for manuscripts assigned to you
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button
                                variant="outline"
                                size="sm"
                                className="border-gray-200 hover:bg-gray-50 rounded-none"
                                onClick={() => mutate()}
                            >
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Refresh
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Info Banner */}
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-none flex items-start gap-3">
                    <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                        <h4 className="text-sm font-bold text-blue-900">Review Monitoring</h4>
                        <p className="text-sm text-blue-700 mt-1">
                            Keep track of independent reviewer progress. Once at least two reviews are completed, you can make a formal editorial recommendation for the manuscript.
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <Card className="border border-gray-100 bg-white rounded-none">
                    <CardHeader className="border-b border-gray-100">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <CardTitle className="text-lg font-bold text-mubas-dark-blue">
                                    Active Reviews
                                </CardTitle>
                                <p className="text-sm text-gray-600 mt-1">
                                    {list.length} review assignments found for your manuscripts
                                </p>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="pt-6">
                        {/* Search & Filters */}
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
                            <div className="lg:col-span-2">
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                    <Input
                                        placeholder="Search by reviewer or manuscript..."
                                        value={search}
                                        onChange={(e) => {
                                            setSearch(e.target.value)
                                            setPage(1)
                                        }}
                                        className="pl-12 py-3 border border-gray-300 rounded-none"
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
                                    <SelectTrigger className="w-full border border-gray-300 rounded-none">
                                        <div className="flex items-center gap-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <SelectValue placeholder="Status" />
                                        </div>
                                    </SelectTrigger>
                                    <SelectContent className="rounded-none">
                                        {statusOptions.map((option) => {
                                            const Icon = option.icon
                                            return (
                                                <SelectItem key={option.value} value={option.value} className="rounded-none cursor-pointer">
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
                                    <SelectTrigger className="w-full border border-gray-300 rounded-none">
                                        <div className="flex items-center gap-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <SelectValue placeholder="Decision" />
                                        </div>
                                    </SelectTrigger>
                                    <SelectContent className="rounded-none">
                                        {decisionOptions.map((option) => {
                                            const Icon = option.icon
                                            return (
                                                <SelectItem key={option.value} value={option.value} className="rounded-none cursor-pointer">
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
                        </div>

                        {/* Reviews List View */}
                        {isLoading ? (
                            <div className="flex justify-center py-16">
                                <div className="text-center">
                                    <LoadingSpinner className="mx-auto mb-4" />
                                    <p className="text-gray-500">Loading reviews...</p>
                                </div>
                            </div>
                        ) : list.length === 0 ? (
                            <div className="text-center py-16 border border-gray-100 bg-gray-50">
                                <Star className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews found</h3>
                                <p className="text-gray-500">You don&apos;t have any reviews to monitor at the moment.</p>
                            </div>
                        ) : (
                            <div className="border border-gray-100 bg-white overflow-hidden">
                                <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 bg-gray-50 font-medium text-sm text-gray-700 uppercase tracking-wide">
                                    <div className="col-span-4">Manuscript & Reviewer</div>
                                    <div className="col-span-3">Status</div>
                                    <div className="col-span-3">Decision</div>
                                    <div className="col-span-2 text-right">Actions</div>
                                </div>

                                <div className="divide-y divide-gray-100">
                                    {list.map((r) => (
                                        <div
                                            key={r.id}
                                            className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-50 transition-colors"
                                        >
                                            <div className="col-span-4">
                                                <div className="space-y-3">
                                                    <Link
                                                        href={`/dashboard/associate-editor/manuscripts/${r.manuscript?.id}`}
                                                        className="block font-bold text-gray-900 hover:text-blue-600 line-clamp-1"
                                                    >
                                                        {r.manuscript?.title || "Manuscript #" + r.manuscript_id}
                                                    </Link>
                                                    <div className="flex items-center gap-2">
                                                        <User className="h-3.5 w-3.5 text-gray-400" />
                                                        <span className="text-sm text-gray-600">{r.reviewer?.name || "Unassigned"}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-span-3 self-center">
                                                {getStatusBadge(r.status || "invited")}
                                                <div className="text-[10px] text-gray-400 mt-1">
                                                    Assigned: {formatDate(r.created_at || "")}
                                                </div>
                                            </div>

                                            <div className="col-span-3 self-center">
                                                {getDecisionBadge(r.decision || "pending")}
                                            </div>

                                            <div className="col-span-2 self-center flex justify-end">
                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    size="sm"
                                                    className="rounded-none border-gray-300"
                                                >
                                                    <Link href={`/dashboard/associate-editor/reviews/${r.id}`}>
                                                        <Eye className="h-4 w-4 mr-2" />
                                                        View
                                                    </Link>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="ml-2 text-red-600 rounded-none"
                                                    onClick={() => {
                                                        setConfirmTitle('Unassign reviewer?')
                                                        setConfirmDescription('This will remove the reviewer assignment.')
                                                        setConfirmIntent('danger')
                                                        setConfirmAction(async () => {
                                                            setConfirmProcessing(true)
                                                            try {
                                                                await api.delete(`/reviews/${r.id}`)
                                                                await mutate()
                                                                toast({ title: 'Reviewer Unassigned', description: 'The reviewer was removed.' })
                                                            } catch (err: unknown) {
                                                                const message = err instanceof Error ? err.message : 'Failed to unassign reviewer'
                                                                toast({ title: 'Error', description: message, variant: 'destructive' })
                                                            } finally {
                                                                setConfirmProcessing(false)
                                                            }
                                                        })
                                                        setConfirmOpen(true)
                                                    }}
                                                >
                                                    Unassign
                                                </Button>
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
                confirmLabel={confirmIntent === "danger" ? "Unassign" : "Confirm"}
                intent={confirmIntent}
                onConfirm={async () => {
                    if (confirmAction) await confirmAction()
                }}
                isProcessing={confirmProcessing}
            />
        </RequireRole>
    )
}
