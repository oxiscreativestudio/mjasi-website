"use client"

import React from "react"
import { UserGuideCard } from "@/components/dashboard/user-guide/user-guide-card"
import { Button } from "@/components/ui/button"
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import {
    Info,
    Settings,
    Activity,
    Send,
    ShieldCheck,
    Lightbulb
} from "@/components/ui/icons"

const sections = [
    {
        title: "1. INTRODUCTION",
        description: "Purpose of this guide and overview of the operational bridge role.",
        icon: Info,
        href: "/dashboard/managing-editor/user-guide/introduction"
    },
    {
        title: "2. RESPONSIBILITIES & ACCESS",
        description: "Editorial office management, operational authority, and access rights.",
        icon: Settings,
        href: "/dashboard/managing-editor/user-guide/responsibilities-access"
    },
    {
        title: "3. WORKFLOWS & TRACKING",
        description: "Manuscript lifecycle, peer review progress, and milestone tracking.",
        icon: Activity,
        href: "/dashboard/managing-editor/user-guide/workflows"
    },
    {
        title: "4. PUBLISHING & COMMS",
        description: "Issue preparation, final release, and internal/external communications.",
        icon: Send,
        href: "/dashboard/managing-editor/user-guide/publishing-communication"
    },
    {
        title: "5. QUALITY & COMPLIANCE",
        description: "Ensuring metadata accuracy, structural consistency, and policy adherence.",
        icon: ShieldCheck,
        href: "/dashboard/managing-editor/user-guide/quality-compliance"
    },
    {
        title: "6. BEST PRACTICES",
        description: "Anticipating bottlenecks, efficiency strategies, and guide completion.",
        icon: Lightbulb,
        href: "/dashboard/managing-editor/user-guide/best-practices"
    }
]

export default function ManagingEditorOverviewPage() {
    return (
        <div className="p-10 lg:p-16">
            <div className="max-w-4xl mb-16">
                <h2 className="text-4xl font-bold text-mubas-dark-blue mb-3 uppercase tracking-tight">MANAGING EDITOR GUIDE</h2>
                <p className="text-sm font-medium text-gray-600 leading-relaxed max-w-2xl">
                    As the Managing Editor for the Malawi Journal of Applied Sciences and Innovation (MUBAS), you manage the day-to-day operations of the editorial office. This guide helps you navigate workflows, coordinate peer review, and manage production to ensure timely publication.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                {sections.map((section, index) => (
                    <UserGuideCard
                        key={index}
                        {...section}
                    />
                ))}
            </div>

            {/* Quick Start Section */}
            <div className="relative bg-[#1782c5] p-12 overflow-hidden rounded-none shadow-none group">
                {/* Brandmark Watermark */}
                <div className="absolute right-[-100px] bottom-[-100px] w-[400px] h-[400px] opacity-[0.08] pointer-events-none transition-transform duration-700 group-hover:scale-110">
                    <Logo
                        brandName="mjasi"
                        type="brandmark"
                        variant="complimentary"
                        format="svg"
                        width={400}
                        height={400}
                    />
                </div>

                <div className="relative z-10 w-full">
                    <h3 className="text-3xl font-bold text-white mb-3 uppercase tracking-tight">OPERATIONAL QUICK START</h3>
                    <p className="text-sm font-medium text-white/90 mb-6 leading-relaxed max-w-2xl">
                        Ready to jump in? Visit the <strong>WORKFLOWS & TRACKING</strong> section to learn how to monitor peer review and manage the manuscript lifecycle.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button
                            variant="outline"
                            className="rounded-full border-mubas-gold text-white hover:bg-mubas-gold hover:text-mubas-dark-blue px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                        >
                            Operations Manual PDF
                        </Button>
                        <Button
                            variant="outline"
                            className="rounded-full border-mubas-gold text-white hover:bg-mubas-gold hover:text-mubas-dark-blue px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                        >
                            Workflow FAQ
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
