"use client"

import React from "react"
import { UserGuideSidebar } from "@/components/dashboard/user-guide/sidebar"
import {
    Info,
    ShieldAlert,
    Key,
    FileEdit,
    BellRing,
    Lightbulb,
    BookOpen
} from "@/components/ui/icons"
import { UserGuideHeader } from "@/components/dashboard/user-guide/user-guide-header"

const sidebarItems = [
    { label: "Overview", href: "/dashboard/reviewer/user-guide", icon: BookOpen },
    { label: "1. Introduction", href: "/dashboard/reviewer/user-guide/introduction", icon: Info },
    { label: "2. Responsibilities & Ethics", href: "/dashboard/reviewer/user-guide/responsibilities-ethics", icon: ShieldAlert },
    { label: "3. Access & Assignments", href: "/dashboard/reviewer/user-guide/access-assignments", icon: Key },
    { label: "4. The Review Process", href: "/dashboard/reviewer/user-guide/review-process", icon: FileEdit },
    { label: "5. Notifications & Support", href: "/dashboard/reviewer/user-guide/notifications-support", icon: BellRing },
    { label: "6. Best Practices", href: "/dashboard/reviewer/user-guide/best-practices", icon: Lightbulb },
]

export default function ReviewerUserGuideLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 gap-8">
            <UserGuideHeader
                role="reviewer"
                title="Reviewer Excellence Guide"
            />

            <div className="flex flex-col lg:flex-row gap-8">
                <UserGuideSidebar
                    items={sidebarItems}
                    title="Guide Sections"
                    className="shrink-0"
                />
                <main className="flex-1 bg-white rounded-none overflow-hidden min-h-[600px]">
                    {children}
                </main>
            </div>
        </div>
    )
}
