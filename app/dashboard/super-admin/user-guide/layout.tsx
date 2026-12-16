"use client"

import React from "react"
import { UserGuideSidebar } from "@/components/dashboard/user-guide/sidebar"
import {
    Users,
    Settings,
    BarChart,
    LayoutDashboard,
    Shield,
    BookOpen,
    Info
} from "@/components/ui/icons"
import { UserGuideHeader } from "@/components/dashboard/user-guide/user-guide-header"

const sidebarItems = [
    { label: "Overview", href: "/dashboard/super-admin/user-guide", icon: BookOpen },
    { label: "1. User Management", href: "/dashboard/super-admin/user-guide/users", icon: Users },
    { label: "2. System Settings", href: "/dashboard/super-admin/user-guide/settings", icon: Settings },
    { label: "3. Site Content", href: "/dashboard/super-admin/user-guide/content", icon: LayoutDashboard },
    { label: "4. Analytics & Stats", href: "/dashboard/super-admin/user-guide/analytics", icon: BarChart },
    { label: "5. Security & Roles", href: "/dashboard/super-admin/user-guide/security", icon: Shield },
    { label: "6. Platform Policies", href: "/dashboard/super-admin/user-guide/policies", icon: Info },
]

export default function AdminUserGuideLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 gap-8">
            <UserGuideHeader
                role="super-admin"
                title="System Administration & Governance"
            />

            <div className="flex flex-col lg:flex-row gap-8">
                <UserGuideSidebar
                    items={sidebarItems}
                    title="Control Sections"
                    className="shrink-0"
                />
                <main className="flex-1 bg-white rounded-none overflow-hidden min-h-[600px]">
                    {children}
                </main>
            </div>
        </div>
    )
}
