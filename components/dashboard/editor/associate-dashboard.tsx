"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useManuscripts } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import {
    FileText,
    Clock,
    ClipboardCheck,
    CheckCircle,
    UserCheck
} from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { useAuth } from "@/contexts/auth-context"

export function AssociateEditorDashboard() {
    const { user } = useAuth()

    // We need to fetch manuscripts and filter by assignment manually since API might not support `assigned_editor_id` filter yet
    // Or we fetch "all" and filter client side for now, or use `status=under_review` which is most relevant.
    // Ideally, valid usage: `useManuscripts({ assigned_editor_id: user?.id })` if backend supports it.
    // Falling back to Client Side filtering of "under_review" and "submitted" for demonstration if need be.
    const { data: allManuscripts, isLoading } = useManuscripts()

    const myAssignments = allManuscripts?.data?.filter(m => m.assigned_editor_id === user?.id) || []

    const pendingDecision = myAssignments.filter(m => m.status === 'revision_required').length
    const underReview = myAssignments.filter(m => m.status === 'under_review').length
    const totalAssigned = myAssignments.length

    const stats = {
        assigned: totalAssigned,
        under_review: underReview,
        decisions_pending: pendingDecision
    }

    const statConfig = [
        { label: "My Assignments", value: stats.assigned, icon: UserCheck, color: "#25215d", desc: "Total assigned manuscripts" },
        { label: "Under Review", value: stats.under_review, icon: Clock, color: "#1782c5", desc: "Waitng for reviews" },
        { label: "Pending Decision", value: stats.decisions_pending, icon: ClipboardCheck, color: "#edd899", desc: "Action required", textColor: "#25215d" },
    ]

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 flex items-center justify-center border bg-blue-600 border-blue-600 rounded-none">
                        <UserCheck className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-mubas-dark-blue">Associate Editor Dashboard</h1>
                        <p className="text-gray-600">My assignments and review management</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {statConfig.map((stat) => (
                    <Card key={stat.label} className="bg-white border border-gray-200 rounded-none hover:border-blue-300 transition-all group">
                        <CardHeader className="pb-2">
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
                                <CardTitle className="text-lg font-bold text-mubas-dark-blue">My Active Assignments</CardTitle>
                                <CardDescription>Manuscripts you are managing</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                            {isLoading ? (
                                <div className="flex justify-center py-8"><LoadingSpinner /></div>
                            ) : myAssignments.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">You have no active assignments.</div>
                            ) : (
                                <div className="divide-y divide-gray-100">
                                    {myAssignments.slice(0, 5).map((m) => (
                                        <div key={m.id} className="p-4 hover:bg-gray-50 flex items-start justify-between gap-4 group">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-xs font-mono text-gray-400">#{m.id}</span>
                                                    <StatusBadge status={m.status as any} />
                                                </div>
                                                <Link href={`/dashboard/associate-editor/manuscripts/${m.id}`} className="block">
                                                    <h4 className="font-bold text-gray-900 group-hover:text-blue-600 line-clamp-1">{m.title}</h4>
                                                </Link>
                                            </div>
                                            <Button asChild size="sm" variant="outline" className="rounded-none">
                                                <Link href={`/dashboard/associate-editor/manuscripts/${m.id}`}>Manage</Link>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="border border-gray-200 bg-white rounded-none">
                        <CardHeader className="border-b border-gray-100 pb-4">
                            <CardTitle className="text-lg font-bold text-mubas-dark-blue">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 grid gap-3">
                            <Link href="/dashboard/associate-editor/manuscripts" className="flex items-center gap-3 p-3 border hover:border-blue-300 hover:bg-mubas-process-blue/10 transition-colors">
                                <div className="p-2 bg-blue-100 text-blue-700"><FileText className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-gray-700">View All Manuscripts</span>
                            </Link>
                            <Link href="/dashboard/associate-editor/user-guide" className="flex items-center gap-3 p-3 border border-mubas-process-blue/20 bg-mubas-process-blue/5 hover:bg-mubas-process-blue/10 transition-colors">
                                <div className="p-2 bg-mubas-process-blue text-white"><CheckCircle className="h-4 w-4" /></div>
                                <span className="font-bold text-sm text-mubas-process-blue">User Guide</span>
                            </Link>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    )
}
