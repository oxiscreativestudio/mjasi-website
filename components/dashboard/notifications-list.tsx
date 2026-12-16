"use client"

import { useState } from "react"
import {
    useNotifications,
    useMarkNotificationRead,
    useMarkAllNotificationsRead,
    useDeleteNotification
} from "@/hooks/use-api"
import { Button } from "@/components/ui/button"
import {
    Bell,
    Check,
    Info,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Trash2,
    Calendar,
    ExternalLink,
    Eye
} from "@/components/ui/icons"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { NotificationDetailModal } from "@/components/dashboard/notification-detail-modal"
import { useAuth } from "@/contexts/auth-context"
import { getReviewAssignmentLinks, isReviewAssignmentNotification, normalizeNotificationData } from "@/lib/notifications"
import type { Notification } from "@/lib/types"

export function NotificationsList() {
    const [page, setPage] = useState(1)
    const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null)
    const { user } = useAuth()
    const { data, isLoading, mutate } = useNotifications({ page, per_page: 20 })
    const { trigger: markRead } = useMarkNotificationRead()
    const { trigger: markAllRead } = useMarkAllNotificationsRead()
    const { trigger: deleteNotification } = useDeleteNotification()

    // Handle both PaginatedResponse and array
    const notifications: Notification[] = Array.isArray(data) ? data : data?.data || []
    const meta = !Array.isArray(data) ? data?.meta : null

    const handleMarkAllRead = async () => {
        try {
            await markAllRead()
            mutate()
        } catch (error) {
            console.error("Failed to mark all as read:", error)
        }
    }

    const handleMarkRead = async (id: string) => {
        try {
            await markRead(id)
            mutate()
        } catch (error) {
            console.error("Failed to mark notification as read:", error)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this notification?")) return
        try {
            await deleteNotification(id)
            mutate()
        } catch (error) {
            console.error("Failed to delete notification:", error)
        }
    }

    const getIcon = (type: string) => {
        switch (type) {
            case "success": return <CheckCircle className="h-5 w-5 text-green-600" />
            case "error": return <XCircle className="h-5 w-5 text-red-600" />
            case "warning": return <AlertTriangle className="h-5 w-5 text-amber-600" />
            default: return <Info className="h-5 w-5 text-blue-600" />
        }
    }

    const getBgColor = (type: string) => {
        switch (type) {
            case "success": return "bg-green-50"
            case "error": return "bg-red-50"
            case "warning": return "bg-amber-50"
            default: return "bg-blue-50"
        }
    }

    if (isLoading && notifications.length === 0) {
        return (
            <div className="flex justify-center items-center py-20">
                <LoadingSpinner size="lg" />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between bg-white p-4 border border-gray-200">
                <div className="flex items-center gap-2">
                    <Bell className="h-5 w-5 text-gray-500" />
                    <h2 className="text-lg font-bold text-mubas-dark-blue">Recent Notifications</h2>
                </div>
                {notifications.some(n => !n.read_at) && (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleMarkAllRead}
                        className="rounded-none border-mubas-process-blue text-mubas-process-blue hover:bg-mubas-process-blue hover:text-white transition-colors"
                    >
                        <Check className="h-4 w-4 mr-2" />
                        Mark all as read
                    </Button>
                )}
            </div>

            {notifications.length > 0 ? (
                <div className="grid gap-4">
                    {notifications.map((notification) => {
                        const payload = notification.data || {}
                        const normalized = normalizeNotificationData(notification)
                        const type = payload.type || 'info'
                        const isRead = !!notification.read_at
                        const isReviewAssignment = isReviewAssignmentNotification(notification)
                        const reviewLinks = getReviewAssignmentLinks(notification, user?.roles || [])

                        // Helper to format notification content based on type
                        const getNotificationContent = () => {
                            if (isReviewAssignment) {
                                const statusDisplay = normalized.reviewStatus
                                    .replace(/_/g, ' ')
                                    .replace(/\b\w/g, (l: string) => l.toUpperCase())

                                return {
                                    title: `Review Assigned: ${normalized.manuscriptTitle}`,
                                    message: `${normalized.reviewerName} was assigned to review this manuscript by ${normalized.assignedBy.name || 'the editor'}. Due ${normalized.dueAt ? format(new Date(normalized.dueAt), 'MMM d, yyyy') : 'soon'}. Status: ${statusDisplay}`,
                                    link: reviewLinks.review || reviewLinks.manuscript || undefined
                                }
                            }

                            // Fallback for other notification types
                            return {
                                title: payload.title || 'Notification',
                                message: payload.message || 'No details provided.',
                                link: payload.link
                            }
                        }

                        const content = getNotificationContent()

                        return (
                            <div
                                key={notification.id}
                                className={cn(
                                    "relative bg-white border p-5 transition-all hover:shadow-md",
                                    isRead ? "border-gray-200 opacity-80" : "border-mubas-process-blue/30 bg-blue-50/10 shadow-sm"
                                )}
                            >
                                {!isRead && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-mubas-process-blue" />
                                )}

                                <div className="flex gap-4">
                                    <div className={cn("shrink-0 w-12 h-12 rounded-none flex items-center justify-center border border-gray-100", getBgColor(type))}>
                                        {getIcon(type)}
                                    </div>

                                    <div className="flex-1 space-y-2">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <h3 className={cn("text-base font-bold", isRead ? "text-gray-700" : "text-mubas-dark-blue")}>
                                                    {content.title}
                                                </h3>
                                                <div className="flex items-center gap-3 mt-1">
                                                    <span className="flex items-center gap-1 text-xs text-gray-400">
                                                        <Calendar className="h-3 w-3" />
                                                        {format(new Date(notification.created_at), "MMM d, yyyy HH:mm")}
                                                    </span>
                                                    {!isRead && (
                                                        <Badge className="bg-mubas-process-blue text-[10px] px-1.5 py-0 rounded-none h-4">NEW</Badge>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-1">
                                                {!isRead && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => handleMarkRead(notification.id)}
                                                        className="h-8 w-8 p-0 text-gray-400 hover:text-green-600 hover:bg-green-50"
                                                        title="Mark as Read"
                                                    >
                                                        <Check className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDelete(notification.id)}
                                                    className="h-8 w-8 p-0 text-gray-400 hover:text-red-500 hover:bg-red-50"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>

                                        <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
                                            {content.message}
                                        </p>

                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setSelectedNotification(notification)}
                                                className="rounded-none border-mubas-process-blue text-mubas-process-blue hover:bg-mubas-process-blue hover:text-white"
                                            >
                                                <Eye className="h-3 w-3 mr-1" />
                                                View Full Details
                                            </Button>
                                            {content.link && (
                                                <Button
                                                    variant="link"
                                                    asChild
                                                    className="h-auto p-0 text-mubas-process-blue font-semibold hover:no-underline"
                                                >
                                                    <Link href={content.link} className="flex items-center gap-1">
                                                        Go to Review
                                                        <ExternalLink className="h-3 w-3" />
                                                    </Link>
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}

                    {/* Pagination */}
                    {meta && meta.last_page > 1 && (
                        <div className="flex justify-center items-center gap-4 py-8">
                            <Button
                                variant="outline"
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="rounded-none w-28"
                            >
                                Previous
                            </Button>
                            <span className="text-sm font-medium text-gray-600">
                                Page {meta.current_page} of {meta.last_page}
                            </span>
                            <Button
                                variant="outline"
                                onClick={() => setPage(p => Math.min(meta.last_page, p + 1))}
                                disabled={page === meta.last_page}
                                className="rounded-none w-28"
                            >
                                Next
                            </Button>
                        </div>
                    )}
                </div>
            ) : (
                <div className="bg-white border border-gray-200 py-20 text-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100">
                        <Bell className="h-10 w-10 text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">No notifications found</h3>
                    <p className="text-gray-500 mt-2">You&apos;re all caught up with your latest updates.</p>
                </div>
            )}

            {/* Notification Detail Modal */}
            <NotificationDetailModal
                notification={selectedNotification}
                onClose={() => setSelectedNotification(null)}
                onMarkRead={handleMarkRead}
                onDelete={handleDelete}
            />
        </div>
    )
}
