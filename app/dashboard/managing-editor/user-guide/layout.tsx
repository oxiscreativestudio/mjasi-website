"use client"

import React from "react"
import { UserGuideSidebar } from "@/components/dashboard/user-guide/sidebar"
import {
    Info,
    Settings,
    Activity,
    Send,
    ShieldCheck,
    Lightbulb,
    BookOpen
} from "@/components/ui/icons"
import { UserGuideHeader } from "@/components/dashboard/user-guide/user-guide-header"

const sidebarItems = [
    { label: "Overview", href: "/dashboard/managing-editor/user-guide", icon: BookOpen },
    { label: "1. Introduction", href: "/dashboard/managing-editor/user-guide/introduction", icon: Info },
    { label: "2. Responsibilities & Access", href: "/dashboard/managing-editor/user-guide/responsibilities-access", icon: Settings },
    { label: "3. Workflows & Tracking", href: "/dashboard/managing-editor/user-guide/workflows", icon: Activity },
    { label: "4. Publishing & Comms", href: "/dashboard/managing-editor/user-guide/publishing-communication", icon: Send },
    { label: "5. Quality & Compliance", href: "/dashboard/managing-editor/user-guide/quality-compliance", icon: ShieldCheck },
    { label: "6. Best Practices", href: "/dashboard/managing-editor/user-guide/best-practices", icon: Lightbulb },
]

export default function ManagingEditorUserGuideLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen gap-8">
            <UserGuideHeader
                role="managing-editor"
                title="Managing Editor Operations Guide"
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
