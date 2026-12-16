"use client"

import React from "react"
import { UserGuideCard } from "@/components/dashboard/user-guide/user-guide-card"
import { Button } from "@/components/ui/button"
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import {
    Info,
    ShieldCheck,
    FileText,
    Layout,
    Gavel,
    Lightbulb
} from "@/components/ui/icons"

const sections = [
    {
        title: "1. INTRODUCTION",
        description: "Purpose and scope of the Chief Editor role and this guide.",
        icon: Info,
        href: "/dashboard/chief-editor/user-guide/introduction"
    },
    {
        title: "2. RESPONSIBILITIES & AUTHORITY",
        description: "Editorial leadership, decision authority, and system access rights.",
        icon: ShieldCheck,
        href: "/dashboard/chief-editor/user-guide/responsibilities-authority"
    },
    {
        title: "3. EDITORIAL WORKFLOW",
        description: "Manuscript screening, assigning editors, and final decision procedures.",
        icon: FileText,
        href: "/dashboard/chief-editor/user-guide/editorial-workflow"
    },
    {
        title: "4. ISSUE MANAGEMENT",
        description: "Full lifecycle of creating, assembling, and publishing journal issues.",
        icon: Layout,
        href: "/dashboard/chief-editor/user-guide/issue-management"
    },
    {
        title: "5. ETHICS & GOVERNANCE",
        description: "Ethical standards, conflict of interest, and escalation handling.",
        icon: Gavel,
        href: "/dashboard/chief-editor/user-guide/ethics-governance"
    },
    {
        title: "6. BEST PRACTICES",
        description: "Consistency, challenges resolution, and effective editorial leadership.",
        icon: Lightbulb,
        href: "/dashboard/chief-editor/user-guide/best-practices"
    }
]

export default function ChiefEditorUserGuidePage() {
    return (
        <div className="p-10 lg:p-16">
            <div className="max-w-4xl mb-16">
                <h2 className="text-4xl font-bold text-mubas-dark-blue mb-3 uppercase tracking-tight">CHIEF EDITOR GUIDE</h2>
                <p className="text-sm font-medium text-gray-600 leading-relaxed max-w-2xl">
                    As the Chief Editor for the Malawi Journal of Applied Sciences and Innovation (MUBAS), you are the highest editorial authority. This guide provides the workflows and standards required to lead the editorial process, oversee publication quality, and shape the journal's scholarly impact.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-20">
                {sections.map((section, index) => (
                    <UserGuideCard
                        key={index}
                        {...section}
                    />
                ))}
            </div>

            {/* Quick Start Section */}
            <div className="relative bg-mubas-process-blue p-12 overflow-hidden rounded-none shadow-none group">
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
                    <h3 className="text-3xl font-bold text-white mb-3 uppercase tracking-tight">QUICK START</h3>
                    <p className="text-sm font-medium text-white/90 mb-4 leading-relaxed max-w-2xl">
                        If you're already familiar with the executive workflow, visit the <strong>EDITORIAL WORKFLOW</strong> section to see the step-by-step final decision and screening procedures.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button
                            variant="outline"
                            className="rounded-full border-mubas-gold text-white hover:bg-mubas-gold hover:text-mubas-dark-blue px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                        >
                            Download PDF Version
                        </Button>
                        <Button
                            variant="outline"
                            className="rounded-full border-mubas-gold text-white hover:bg-mubas-gold hover:text-mubas-dark-blue px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                        >
                            Executive FAQ
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
