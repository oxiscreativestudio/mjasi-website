"use client"

import React from "react"
import { UserGuideSidebar } from "@/components/dashboard/user-guide/sidebar"
import {
    Info,
    FileUp,
    Clock,
    Edit3,
    Key,
    HelpCircle,
    BookOpen
} from "@/components/ui/icons"
import { UserGuideHeader } from "@/components/dashboard/user-guide/user-guide-header"

const sidebarItems = [
    { label: "Overview", href: "/dashboard/author/user-guide", icon: BookOpen },
    { label: "1. Introduction & Duties", href: "/dashboard/author/user-guide/introduction", icon: Info },
    { label: "2. Account & Access", href: "/dashboard/author/user-guide/account-access", icon: Key },
    { label: "3. Submitting a Manuscript", href: "/dashboard/author/user-guide/submission", icon: FileUp },
    { label: "4. Managing & Decisions", href: "/dashboard/author/user-guide/management", icon: Clock },
    { label: "5. Revisions", href: "/dashboard/author/user-guide/revisions", icon: Edit3 },
    { label: "6. Support & Resources", href: "/dashboard/author/user-guide/support", icon: HelpCircle },
]

export default function AuthorUserGuideLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 gap-8">
            <UserGuideHeader
                role="author"
                title="Author Submission Excellence"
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
