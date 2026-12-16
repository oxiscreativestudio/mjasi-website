"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useIssues, useManuscripts, useNews } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import {
    BookMarked,
    Briefcase,
    CheckCircle,
    Clock,
    Edit,
    Megaphone,
    Newspaper,
    Users,
    ArrowRight,
} from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"

export function ManagingDirectorDashboard() {
    const { data: acceptedManuscripts, isLoading: acceptedLoading } = useManuscripts({ status: "accepted" })
    const { data: publishedIssues } = useIssues({ status: "published" })
    const { data: draftIssues } = useIssues({ status: "draft" })
    const { data: allNews } = useNews({ per_page: 5 })

    const newsCount = allNews?.meta?.total ?? 0
    const acceptedCount = acceptedManuscripts?.meta?.total ?? 0
    const publishedIssuesCount = publishedIssues?.meta?.total ?? 0
    const draftIssuesCount = draftIssues?.meta?.total ?? 0

    const statConfig = [
        { label: "News Items", value: newsCount, icon: Newspaper, color: "#1782c5", desc: "News & Announcements" },
        { label: "Accepted Manuscripts", value: acceptedCount, icon: CheckCircle, color: "#10b981", desc: "Awaiting publication" },
        { label: "Published Issues", value: publishedIssuesCount, icon: BookMarked, color: "#25215d", desc: "Live on site" },
        { label: "Draft Issues", value: draftIssuesCount, icon: Edit, color: "#edd899", desc: "In production", textColor: "#25215d" },
    ]

    const newsList = allNews?.data?.slice(0, 3) || []
    const acceptedList = acceptedManuscripts?.data?.slice(0, 3) || []

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-mubas-dark-blue">
                        <Briefcase className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-mubas-dark-blue">Managing Director Dashboard</h1>
                        <p className="text-gray-600">Full editorial and news management overview</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {statConfig.map((stat) => (
                    <Card key={stat.label} className="bg-white border border-gray-200 rounded-none hover:border-blue-300 transition-all group">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-bold uppercase tracking-wide text-gray-500">{stat.label}</CardTitle>
                                <div
                                    className="w-10 h-10 flex items-center justify-center transition-colors group-hover:scale-105 rounded-none"
                                    style={{ backgroundColor: stat.color, color: stat.textColor || "white" }}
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
                {/* Recent News */}
                <div className="lg:col-span-2">
                    <Card className="border border-gray-200 bg-white rounded-none">
                        <CardHeader className="border-b border-gray-100 pb-4 flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-lg font-bold text-mubas-dark-blue">Recent News</CardTitle>
                                <CardDescription>Latest published news & announcements</CardDescription>
                            </div>
                            <Button asChild variant="link" className="text-mubas-process-blue">
                                <Link href="/dashboard/managing-editor/news">View All</Link>
                            </Button>
                        </CardHeader>
                        <CardContent className="pt-0">
                            {acceptedLoading ? (
                                <div className="flex justify-center py-8"><LoadingSpinner /></div>
                            ) : newsList.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">No news items yet.</div>
                            ) : (
                                <div className="divide-y divide-gray-100">
                                    {newsList.map((item) => (
                                        <div key={item.id} className="p-4 flex items-start justify-between gap-4 group">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    {item.type === "announcement" ? (
                                                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                                                            <Megaphone className="h-3 w-3" />
                                                            Announcement
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                                                            <Newspaper className="h-3 w-3" />
                                                            News
                                                        </span>
                                                    )}
                                                    <span className={`text-xs px-2 py-0.5 rounded-full ${item.status === "published" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                                                        {item.status}
                                                    </span>
                                                </div>
                                                <h4 className="font-bold text-gray-900 group-hover:text-blue-600 line-clamp-1">{item.title}</h4>
                                                <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                                                    <Clock className="h-3 w-3" />
                                                    {item.published_at ? new Date(item.published_at).toLocaleDateString() : "Draft"}
                                                </div>
                                            </div>
                                            <Button asChild size="sm" variant="outline" className="rounded-none">
                                                <Link href={`/dashboard/managing-editor/news/${item.id}/edit`}>Edit</Link>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <Card className="border border-gray-200 bg-white rounded-none">
                        <CardHeader className="border-b border-gray-100 pb-4">
                            <CardTitle className="text-lg font-bold text-mubas-dark-blue">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 grid gap-3">
                            <Link href="/dashboard/managing-editor/news/create" className="flex items-center gap-3 p-3 border hover:border-blue-300 hover:bg-blue-50 transition-colors">
                                <div className="p-2 bg-blue-100 text-blue-700"><Newspaper className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Write News Item</span>
                            </Link>
                            <Link href="/dashboard/managing-editor/news" className="flex items-center gap-3 p-3 border hover:border-amber-300 hover:bg-amber-50 transition-colors">
                                <div className="p-2 bg-amber-100 text-amber-700"><Megaphone className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Manage News</span>
                            </Link>
                            <Link href="/dashboard/managing-editor/issues" className="flex items-center gap-3 p-3 border hover:border-purple-300 hover:bg-purple-50 transition-colors">
                                <div className="p-2 bg-purple-100 text-purple-700"><BookMarked className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">Manage Issues</span>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
