"use client"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Calendar,
    User,
    FileText,
    Tag,
    Clock,
    CheckCircle,
    Trash2,
    ExternalLink,
} from "@/components/ui/icons"
import Link from "next/link"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { getReviewAssignmentLinks, isReviewAssignmentNotification, normalizeNotificationData } from "@/lib/notifications"
import type { Notification } from "@/lib/types"

interface NotificationDetailModalProps {
    notification: Notification | null
    onClose: () => void
    onMarkRead: (id: string) => void
    onDelete: (id: string) => void
}

export function NotificationDetailModal({
    notification,
    onClose,
    onMarkRead,
    onDelete
}: NotificationDetailModalProps) {
    const { user } = useAuth()

    if (!notification) return null

    const payload = notification.data || {}
    const normalized = normalizeNotificationData(notification)
    const isRead = !!notification.read_at
    const reviewLinks = getReviewAssignmentLinks(notification, user?.roles || [])

    // Handle review-assignment notifications from the new backend payload shape
    const isReviewAssignment = isReviewAssignmentNotification(notification)

    const getStatusColor = (status?: string) => {
        switch (status?.toLowerCase()) {
            case 'invited':
                return 'bg-amber-100 text-amber-800 border-amber-200'
            case 'accepted':
                return 'bg-green-100 text-green-800 border-green-200'
            case 'declined':
            case 'declined_no_recommendation':
            case 'declined_with_recommendation':
                return 'bg-red-100 text-red-800 border-red-200'
            case 'pending':
                return 'bg-blue-100 text-blue-800 border-blue-200'
            case 'submitted':
                return 'bg-purple-100 text-purple-800 border-purple-200'
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200'
        }
    }

    const formatStatus = (status: string) => {
        return status?.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) || 'Unknown'
    }

    const handleMarkReadAndClose = () => {
        if (!isRead) {
            onMarkRead(notification.id)
        }
        onClose()
    }

    const handleDeleteAndClose = () => {
        onDelete(notification.id)
        onClose()
    }

    return (
        <Dialog open={!!notification} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl rounded-none max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                            <DialogTitle className="text-xl font-bold text-mubas-dark-blue">
                                Notification Details
                            </DialogTitle>
                            <DialogDescription className="flex items-center gap-2 mt-2">
                                <Calendar className="h-3 w-3" />
                                {format(new Date(notification.created_at), "MMMM d, yyyy 'at' HH:mm")}
                            </DialogDescription>
                        </div>
                        {!isRead && (
                            <Badge className="bg-mubas-process-blue rounded-none">NEW</Badge>
                        )}
                    </div>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {isReviewAssignment ? (
                        <>
                            {/* Manuscript Information */}
                            <div className="space-y-3">
                                <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-mubas-process-blue" />
                                    Manuscript Details
                                </h3>
                                <div className="bg-gray-50 border border-gray-200 p-4 space-y-3">
                                    <div>
                                        <p className="text-xs font-bold text-gray-500 uppercase mb-1">Title</p>
                                        <p className="text-sm font-semibold text-gray-900">
                                            {normalized.manuscriptTitle}
                                        </p>
                                    </div>

                                    {normalized.manuscript?.abstract && (
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase mb-1">Abstract</p>
                                            <p className="text-sm text-gray-700 leading-relaxed">
                                                {normalized.manuscript.abstract}
                                            </p>
                                        </div>
                                    )}

                                    {normalized.manuscript?.keywords && (
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase mb-1">Keywords</p>
                                            <div className="flex flex-wrap gap-2">
                                                {(Array.isArray(normalized.manuscript.keywords)
                                                    ? normalized.manuscript.keywords
                                                    : String(normalized.manuscript.keywords).split(',')
                                                ).map((keyword: string, idx: number) => (
                                                    <Badge key={idx} variant="outline" className="rounded-none text-xs">
                                                        <Tag className="h-3 w-3 mr-1" />
                                                        {String(keyword).trim()}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-200">
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase mb-1">Manuscript ID</p>
                                            <p className="text-sm font-mono font-semibold text-gray-900">
                                                #{normalized.manuscript?.id || payload.manuscript_id}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase mb-1">Status</p>
                                            <Badge className={cn("rounded-none text-xs", getStatusColor(normalized.manuscript?.status))}>
                                                {formatStatus(normalized.manuscript?.status || 'unknown')}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Assignment Information */}
                            <div className="space-y-3">
                                <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                                    <User className="h-5 w-5 text-mubas-process-blue" />
                                    Assignment Information
                                </h3>
                                <div className="bg-blue-50 border border-blue-200 p-4 space-y-3">
                                    {normalized.assignedBy && (
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase mb-1">Assigned By</p>
                                            <p className="text-sm font-semibold text-gray-900">
                                                {normalized.assignedBy.name}
                                            </p>
                                            {normalized.assignedBy.email && (
                                                <p className="text-xs text-gray-500">{normalized.assignedBy.email}</p>
                                            )}
                                        </div>
                                    )}

                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase mb-1">Review ID</p>
                                            <p className="text-sm font-mono font-semibold text-gray-900">
                                                #{normalized.review?.id || payload.review_id}
                                            </p>
                                        </div>
                                        {normalized.dueAt && (
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase mb-1">Due Date</p>
                                                <p className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                                                    <Clock className="h-3 w-3" />
                                                    {format(new Date(normalized.dueAt), "MMM d, yyyy")}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <p className="text-xs font-bold text-gray-500 uppercase mb-1">Invitation Status</p>
                                        <Badge className={cn("rounded-none", getStatusColor(normalized.reviewStatus))}>
                                            {formatStatus(normalized.reviewStatus || 'invited')}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        /* Generic Notification Display */
                        <div className="space-y-3">
                            <h3 className="font-bold text-lg text-gray-900">
                                {payload.title || 'Notification'}
                            </h3>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                {payload.message || 'No details provided.'}
                            </p>
                        </div>
                    )}
                </div>

                <DialogFooter className="flex flex-col sm:flex-row gap-2">
                    <div className="flex-1 flex gap-2">
                        {!isRead && (
                            <Button
                                variant="outline"
                                onClick={() => onMarkRead(notification.id)}
                                className="rounded-none border-green-600 text-green-600 hover:bg-green-50"
                            >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Mark as Read
                            </Button>
                        )}
                        <Button
                            variant="outline"
                            onClick={handleDeleteAndClose}
                            className="rounded-none border-red-600 text-red-600 hover:bg-red-50"
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                        </Button>
                    </div>
                    {isReviewAssignment && reviewLinks.review && (
                        <Button
                            asChild
                            className="rounded-none bg-mubas-process-blue hover:bg-blue-700"
                            onClick={handleMarkReadAndClose}
                        >
                            <Link href={reviewLinks.review}>
                                Go to Review
                                <ExternalLink className="h-4 w-4 ml-2" />
                            </Link>
                        </Button>
                    )}
                    {isReviewAssignment && reviewLinks.manuscript && (
                        <Button
                            asChild
                            variant="outline"
                            className="rounded-none border-mubas-process-blue text-mubas-process-blue hover:bg-mubas-process-blue hover:text-white"
                            onClick={handleMarkReadAndClose}
                        >
                            <Link href={reviewLinks.manuscript}>
                                View Manuscript
                                <ExternalLink className="h-4 w-4 ml-2" />
                            </Link>
                        </Button>
                    )}
                    {!isReviewAssignment && payload.link && (
                        <Button
                            asChild
                            className="rounded-none bg-mubas-process-blue hover:bg-blue-700"
                            onClick={handleMarkReadAndClose}
                        >
                            <Link href={payload.link}>
                                View Details
                                <ExternalLink className="h-4 w-4 ml-2" />
                            </Link>
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
