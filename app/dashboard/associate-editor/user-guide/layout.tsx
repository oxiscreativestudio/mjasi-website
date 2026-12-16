"use client"

import React from "react"
import { UserGuideBreadcrumbs } from "@/components/dashboard/user-guide/breadcrumbs"
import { UserGuideSidebar } from "@/components/dashboard/user-guide/sidebar"
import {
    Info,
    ShieldCheck,
    FileText,
    Gavel,
    Lightbulb,
    BookOpen
} from "@/components/ui/icons"

const sidebarItems = [
    { label: "Overview", href: "/dashboard/associate-editor/user-guide", icon: BookOpen },
    { label: "Introduction", href: "/dashboard/associate-editor/user-guide/introduction", icon: Info },
    { label: "Responsibilities", href: "/dashboard/associate-editor/user-guide/roles-responsibilities", icon: ShieldCheck },
    { label: "Manuscript Workflow", href: "/dashboard/associate-editor/user-guide/workflow", icon: FileText },
    { label: "Ethics & Conduct", href: "/dashboard/associate-editor/user-guide/ethics-conduct", icon: Gavel },
    { label: "Best Practices", href: "/dashboard/associate-editor/user-guide/best-practices", icon: Lightbulb },
]

import { UserGuideHeader } from "@/components/dashboard/user-guide/user-guide-header"

export default function UserGuideLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen gap-8">
            <UserGuideHeader
                role="associate-editor"
                title="Associate Editor Roles & Permissions"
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
