"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useIssues, useManuscripts, useNews } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import {
    FileText,
    BookMarked,
    Clock,
    ArrowRight,
    ClipboardCheck,
    Edit,
    Users,
    CheckCircle,
    AlertCircle,
    Briefcase,
    Newspaper,
    Megaphone,
} from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"

export function ManagingEditorDashboard() {
    const { data: acceptedManuscripts, isLoading: acceptedLoading } = useManuscripts({ status: "accepted" })
    const { data: publishedIssues, isLoading: issueLoading } = useIssues({ status: "published" })
    const { data: draftIssues } = useIssues({ status: "draft" })
    const { data: allNews } = useNews({ per_page: 1 })

    const stats = {
        accepted: acceptedManuscripts?.meta?.total ?? 0,
        published_issues: publishedIssues?.meta?.total ?? 0,
        draft_issues: draftIssues?.meta?.total ?? 0,
        news: allNews?.meta?.total ?? 0,
    }

    const statConfig = [
        { label: "Accepted Manuscripts", value: stats.accepted, icon: CheckCircle, color: "#10b981", desc: "Ready for publication" },
        { label: "Published Issues", value: stats.published_issues, icon: BookMarked, color: "#25215d", desc: "Live on site" },
        { label: "Draft Issues", value: stats.draft_issues, icon: Edit, color: "#edd899", desc: "In production", textColor: "#25215d" },
        { label: "News & Announcements", value: stats.news, icon: Newspaper, color: "#1782c5", desc: "Total published" },
    ]

    const acceptedList = acceptedManuscripts?.data?.slice(0, 5) || []

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 flex items-center justify-center border bg-mubas-process-blue border-mubas-process-blue rounded-none">
                        <Briefcase className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-mubas-dark-blue">Managing Editor Dashboard</h1>
                        <p className="text-gray-600">Publication pipeline and issue management</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {statConfig.map((stat) => (
                    <Card key={stat.label} className="bg-white border border-gray-200 rounded-none hover:border-blue-300 transition-all group ">
                        <CardHeader className="bg">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-bold uppercase tracking-wide text-gray-500">{stat.label}</CardTitle>
                                <div
                                    className="w-10 h-10 flex items-center justify-center transition-colors group-hover:scale-105 rounded-none"
                                    style={{ backgroundColor: stat.color, color: stat.textColor || 'white' }}
                                >
                                    <stat.icon className="h-5 w-5" />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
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
                                <CardTitle className="text-lg font-bold text-mubas-dark-blue">Accepted Manuscripts</CardTitle>
                                <CardDescription>Items ready to be assigned to an issue</CardDescription>
                            </div>
                            <Button asChild variant="link" className="text-mubas-process-blue">
                                <Link href="/dashboard/managing-editor/manuscripts">View All</Link>
                            </Button>
                        </CardHeader>
                        <CardContent className="pt-0">
                            {acceptedLoading ? (
                                <div className="flex justify-center py-8"><LoadingSpinner /></div>
                            ) : acceptedList.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">No accepted manuscripts pending publication.</div>
                            ) : (
                                <div className="divide-y divide-gray-100">
                                    {acceptedList.map((m) => (
                                        <div key={m.id} className="p-4 hover:bg-gray-50 flex items-start justify-between gap-4 group">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-xs font-mono text-gray-400">#{m.id}</span>
                                                    <StatusBadge status={m.status as any} />
                                                </div>
                                                <Link href={`/dashboard/editor/manuscripts/${m.id}`} className="block">
                                                    <h4 className="font-bold text-gray-900 group-hover:text-blue-600 line-clamp-1">{m.title}</h4>
                                                </Link>
                                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <Users className="h-3 w-3" />
                                                        {m.author?.name || 'Unknown'}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {m.created_at ? new Date(m.created_at).toLocaleDateString() : 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
                                            <Button asChild size="sm" variant="outline" className="rounded-none">
                                                <Link href={`/dashboard/managing-editor/manuscripts/${m.id}`}>Prepare</Link>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Actions */}
                <div className="space-y-6">
                    <Card className="border border-gray-200 bg-white rounded-none">
                        <CardHeader className="border-b border-gray-100 pb-4">
                            <CardTitle className="text-lg font-bold text-mubas-dark-blue">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 grid gap-3">
                            <Link href="/dashboard/managing-editor/issues" className="flex items-center gap-3 p-3 border hover:border-purple-300 hover:bg-purple-50 transition-colors">
                                <div className="p-2 bg-purple-100 text-purple-700"><BookMarked className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Manage Issues</span>
                            </Link>
                            <Link href="/dashboard/managing-editor/news" className="flex items-center gap-3 p-3 border hover:border-blue-300 hover:bg-blue-50 transition-colors">
                                <div className="p-2 bg-blue-100 text-blue-700"><Newspaper className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Manage News</span>
                            </Link>
                            <Link href="/dashboard/managing-editor/news/create" className="flex items-center gap-3 p-3 border hover:border-amber-300 hover:bg-amber-50 transition-colors">
                                <div className="p-2 bg-amber-100 text-amber-700"><Megaphone className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Write Announcement</span>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
