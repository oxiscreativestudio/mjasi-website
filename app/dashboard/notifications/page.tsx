"use client"

import { NotificationsList } from "@/components/dashboard/notifications-list"
import { Bell, Home } from "@/components/ui/icons"
import Link from "next/link"

export default function NotificationsPage() {
    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            {/* Header / Breadcrumb */}
            <div className="flex flex-col gap-4">
                <nav className="flex items-center gap-2 text-sm text-gray-500">
                    <Link href="/dashboard" className="hover:text-mubas-process-blue transition-colors flex items-center gap-1">
                        <Home className="h-4 w-4" />
                        Dashboard
                    </Link>
                    <span>/</span>
                    <span className="text-gray-900 font-medium">Notifications</span>
                </nav>

                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-mubas-process-blue flex items-center justify-center border border-mubas-dark-blue/30">
                        <Bell className="h-7 w-7 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-mubas-dark-blue tracking-tight">
                            Notifications
                        </h1>
                        <p className="text-gray-600 mt-1">
                            Stay updated with the latest activity and system alerts.
                        </p>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-100 pt-8">
                <NotificationsList />
            </div>
        </div>
    )
}
