"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useIssues, useManuscripts, useUsers } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import {
    FileText,
    BookMarked,
    Clock,
    ArrowRight,
    ClipboardCheck,
    Edit,
    Users,
    Book,
    Bell,
    CheckCircle,
    AlertCircle
} from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"

export function ChiefEditorDashboard() {
    const { data: allManuscripts, isLoading: allLoading } = useManuscripts()
    const { data: underReview, isLoading: reviewLoading } = useManuscripts({ status: "under_review" })
    const { data: draftIssues, isLoading: issueLoading } = useIssues({ status: "draft" })
    const { data: revisionRequired } = useManuscripts({ status: "revision_required" })
    const { data: editorsData } = useUsers({ role: "associate_editor" })
    const editors = editorsData?.data || []

    const getEditorName = (id: number | null | undefined) => {
        if (!id) return null
        const editor = editors.find((e: any) => e.id === id)
        return editor?.name || `Editor #${id}`
    }

    const stats = {
        total: allManuscripts?.meta?.total ?? 0,
        under_review: underReview?.meta?.total ?? 0,
        issues: draftIssues?.meta?.total ?? 0,
        decisions: revisionRequired?.meta?.total ?? 0,
    }

    const statConfig = [
        { label: "Total Manuscripts", value: stats.total, icon: FileText, color: "#25215d", desc: "All submissions" },
        { label: "Under Review", value: stats.under_review, icon: Clock, color: "#1782c5", desc: "In review process" },
        { label: "Pending Decision", value: stats.decisions, icon: ClipboardCheck, color: "#edd899", desc: "Awaiting final decision", textColor: "#25215d" },
        { label: "Draft Issues", value: stats.issues, icon: BookMarked, color: "#25215d", desc: "Issues in progress" },
    ]

    const latestManuscripts = allManuscripts?.data?.slice(0, 5) || []

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 flex items-center justify-center border bg-mubas-gold border-mubas-gold rounded-none">
                        <Edit className="h-5 w-5 text-mubas-dark-blue" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-mubas-dark-blue">Chief Editor Dashboard</h1>
                        <p className="text-gray-600">Journal oversight and management</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {statConfig.map((stat) => (
                    <Card key={stat.label} className="bg-white border border-gray-200 gap-0 rounded-none hover:border-blue-300 transition-all group">
                        <CardHeader className="">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-[600] uppercase tracking-wide text-gray-500">{stat.label}</CardTitle>
                                <div
                                    className="w-10 h-10 flex items-center justify-center transition-colors group-hover:scale-105 rounded-none"
                                    style={{ backgroundColor: stat.color, color: stat.textColor || 'white' }}
                                >
                                    <stat.icon className="h-5 w-5" />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="">
                            <div className="text-3xl font-bold mb-1" style={{ color: "#25215d" }}>{stat.value}</div>
                            <p className="text-xs text-gray-500">{stat.desc}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Feed */}
                <div className="lg:col-span-2">
                    <Card className="border border-gray-200 bg-white rounded-none">
                        <CardHeader className="border-b border-gray-100 pb-4 flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-lg font-bold text-mubas-dark-blue">Latest Submissions</CardTitle>
                                <CardDescription>Recent manuscripts requiring attention</CardDescription>
                            </div>
                            <Button asChild variant="link" className="text-mubas-process-blue">
                                <Link href="/dashboard/chief-editor/manuscripts">View All</Link>
                            </Button>
                        </CardHeader>
                        <CardContent className="pt-0">
                            {allLoading ? (
                                <div className="flex justify-center py-8"><LoadingSpinner /></div>
                            ) : latestManuscripts.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">No manuscripts found.</div>
                            ) : (
                                <div className="divide-y divide-gray-100">
                                    {latestManuscripts.map((m) => (
                                        <div key={m.id} className="p-4 hover:bg-gray-50 flex items-start justify-between gap-4 group">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-xs font-mono text-gray-400">#{m.id}</span>
                                                    <StatusBadge status={m.status as any} />
                                                </div>
                                                <Link href={`/dashboard/chief-editor/manuscripts/${m.id}`} className="block">
                                                    <h4 className="font-bold text-gray-900 group-hover:text-blue-600 line-clamp-1">{m.title}</h4>
                                                </Link>
                                                <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <Users className="h-3 w-3" />
                                                        {m.author?.name || 'Unknown'}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {m.created_at ? new Date(m.created_at).toLocaleDateString() : 'N/A'}
                                                    </span>
                                                    <span className="text-gray-300">|</span>
                                                    {m.assigned_editor_id ? (
                                                        <span className="flex items-center gap-1 text-mubas-dark-blue font-bold">
                                                            <Edit className="h-3 w-3" />
                                                            {m.assigned_editor?.name || getEditorName(m.assigned_editor_id)}
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center gap-1 italic text-gray-400">
                                                            Unassigned
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <Button asChild size="sm" variant="outline" className="rounded-none">
                                                <Link href={`/dashboard/chief-editor/manuscripts/${m.id}`}>Manage</Link>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Strategies / Actions */}
                <div className="space-y-6">
                    <Card className="border border-gray-200 bg-white rounded-none">
                        <CardHeader className="border-b border-gray-100 pb-4">
                            <CardTitle className="text-lg font-bold text-mubas-dark-blue">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 grid gap-3">
                            <Link href="/dashboard/chief-editor/manuscripts" className="flex items-center gap-3 p-3 border hover:border-blue-300 hover:bg-mubas-process-blue/10 transition-colors">
                                <div className="p-2 bg-blue-100 text-blue-700"><FileText className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Manage Manuscripts</span>
                            </Link>
                            <Link href="/dashboard/chief-editor/issues" className="flex items-center gap-3 p-3 border hover:border-purple-300 hover:bg-purple-50 transition-colors">
                                <div className="p-2 bg-purple-100 text-purple-700"><BookMarked className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Manage Issues</span>
                            </Link>
                            <Link href="/dashboard/chief-editor/users" className="flex items-center gap-3 p-3 border hover:border-amber-300 hover:bg-amber-50 transition-colors">
                                <div className="p-2 bg-amber-100 text-amber-700"><Users className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Manage Users</span>
                            </Link>
                            <Link href="/dashboard/chief-editor/articles" className="flex items-center gap-3 p-3 border hover:border-green-300 hover:bg-green-50 transition-colors">
                                <div className="p-2 bg-green-100 text-green-700"><Book className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Manage Articles</span>
                            </Link>
                            <Link href="/dashboard/notifications" className="flex items-center gap-3 p-3 border hover:border-amber-300 hover:bg-amber-50 transition-colors">
                                <div className="p-2 bg-amber-100 text-amber-700"><Bell className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Manage Notifications</span>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
