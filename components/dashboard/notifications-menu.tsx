"use client"

import { useState } from "react"
import { useNotifications, useMarkNotificationRead, useMarkAllNotificationsRead } from "@/hooks/use-api"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Bell, Info, AlertTriangle, CheckCircle, XCircle } from "@/components/ui/icons"
import { ScrollArea } from "@/components/ui/scroll-area"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { getReviewAssignmentLinks, isReviewAssignmentNotification, normalizeNotificationData } from "@/lib/notifications"
import type { Notification } from "@/lib/types"

export function NotificationsMenu() {
    const { data, mutate } = useNotifications()
    const { user } = useAuth()
    const { trigger: markRead } = useMarkNotificationRead()
    const { trigger: markAllRead } = useMarkAllNotificationsRead()
    const [open, setOpen] = useState(false)

    // Handle both PaginatedResponse and array
    const notifications: Notification[] = Array.isArray(data) ? data : data?.data || []

    // Filter unread
    const unreadCount = notifications.filter(n => !n.read_at).length

    const handleMarkAllRead = async () => {
        await markAllRead()
        mutate() // Refresh list
    }

    const handleNotificationClick = async (n: Notification) => {
        if (!n.read_at) {
            await markRead(n.id)
            mutate()
        }
        setOpen(false)
    }

    const getIcon = (type: string) => {
        switch (type) {
            case "success": return <CheckCircle className="h-4 w-4 text-green-600" />
            case "error": return <XCircle className="h-4 w-4 text-red-600" />
            case "warning": return <AlertTriangle className="h-4 w-4 text-amber-600" />
            default: return <Info className="h-4 w-4 text-blue-600" />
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

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-gray-100">
                    <Bell className="h-5 w-5 text-gray-600" />
                    {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-red-600 ring-2 ring-white" />
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-120 p-0 rounded-none shadow-lg bg-white border-gray-200" align="end">
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                    <h4 className="font-semibold text-sm text-gray-900">Notifications</h4>
                    {unreadCount > 0 && (
                        <button
                            onClick={handleMarkAllRead}
                            className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors"
                        >
                            Mark all as read
                        </button>
                    )}
                </div>
                <ScrollArea className="h-[300px]">
                    {notifications.length > 0 ? (
                        <div className="divide-y divide-gray-100">
                            {notifications.map((notification) => {
                                const payload = notification.data || {}
                                const normalized = normalizeNotificationData(notification)
                                const type = payload.type || 'info'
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
                                            message: `${normalized.reviewerName} was assigned to review this manuscript by ${normalized.assignedBy.name || 'the editor'}. Due ${normalized.dueAt ? new Date(normalized.dueAt).toLocaleDateString() : 'soon'}. Status: ${statusDisplay}`,
                                            link: reviewLinks.review || reviewLinks.manuscript || undefined
                                        }
                                    }

                                    // Fallback for other notification types
                                    return {
                                        title: payload.title || 'Notification',
                                        message: payload.message || 'No details',
                                        link: payload.link
                                    }
                                }

                                const content = getNotificationContent()

                                return (
                                    <div
                                        key={notification.id}
                                        className={cn(
                                            "p-4 hover:bg-gray-50 transition-colors cursor-pointer group relative",
                                            !notification.read_at && "bg-blue-50/30"
                                        )}
                                        onClick={() => handleNotificationClick(notification)}
                                    >
                                        <div className="flex gap-3">
                                            <div className={cn("mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0", getBgColor(type))}>
                                                {getIcon(type)}
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium text-gray-900 leading-none">
                                                    {content.title}
                                                </p>
                                                <p className="text-xs text-gray-500 line-clamp-2">
                                                    {content.message}
                                                </p>
                                                <p className="text-[10px] text-gray-400 pt-1">
                                                    {new Date(notification.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                            {!notification.read_at && (
                                                <div className="absolute right-3 top-4 h-2 w-2 rounded-full bg-blue-600" />
                                            )}
                                        </div>
                                        {content.link && (
                                            <Link
                                                href={content.link}
                                                className="absolute inset-0 z-10"
                                                onClick={(e) => {
                                                    e.stopPropagation() // Let parent handler manage read status
                                                    handleNotificationClick(notification)
                                                    // router.push happens via Link standard behavior
                                                }}
                                            />
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full py-8 text-center px-4">
                            <Bell className="h-10 w-10 text-gray-300 mb-2" />
                            <p className="text-sm font-medium text-gray-900">No notifications</p>
                            <p className="text-xs text-gray-500">You&apos;re all caught up!</p>
                        </div>
                    )}
                </ScrollArea>
                <div className="p-2 border-t border-gray-100 bg-gray-50 text-center">
                    <Link href="/dashboard/notifications" className="text-xs text-mubas-process-blue hover:underline font-bold">
                        View all notifications
                    </Link>
                </div>
            </PopoverContent>
        </Popover>
    )
}
