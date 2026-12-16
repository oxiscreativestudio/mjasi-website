"use client"

import React from "react"
import { UserGuideSidebar } from "@/components/dashboard/user-guide/sidebar"
import {
    Info,
    ShieldCheck,
    FileText,
    Layout,
    Gavel,
    Lightbulb,
    BookOpen
} from "@/components/ui/icons"

const sidebarItems = [
    { label: "Overview", href: "/dashboard/chief-editor/user-guide", icon: BookOpen },
    { label: "1. Introduction", href: "/dashboard/chief-editor/user-guide/introduction", icon: Info },
    { label: "2. Responsibilities & Authority", href: "/dashboard/chief-editor/user-guide/responsibilities-authority", icon: ShieldCheck },
    { label: "3. Editorial Workflow", href: "/dashboard/chief-editor/user-guide/editorial-workflow", icon: FileText },
    { label: "4. Issue Management", href: "/dashboard/chief-editor/user-guide/issue-management", icon: Layout },
    { label: "5. Ethics & Governance", href: "/dashboard/chief-editor/user-guide/ethics-governance", icon: Gavel },
    { label: "6. Best Practices", href: "/dashboard/chief-editor/user-guide/best-practices", icon: Lightbulb },
]

import { UserGuideHeader } from "@/components/dashboard/user-guide/user-guide-header"

export default function ChiefEditorUserGuideLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 gap-8">
            <UserGuideHeader
                role="chief-editor"
                title="Chief Editor Roles & permissions"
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
