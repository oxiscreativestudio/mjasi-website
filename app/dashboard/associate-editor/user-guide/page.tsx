"use client"

import React from "react"
import { UserGuideCard } from "@/components/dashboard/user-guide/user-guide-card"
import { Button } from "@/components/ui/button"
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import {
    Info,
    ShieldCheck,
    FileText,
    Gavel,
    Lightbulb
} from "@/components/ui/icons"

const sections = [
    {
        title: "1. INTRODUCTION",
        description: "Purpose and scope of the Associate Editor role and this guide.",
        icon: Info,
        href: "/dashboard/associate-editor/user-guide/introduction"
    },
    {
        title: "2. RESPONSIBILITIES",
        description: "Core responsibilities, editorial accountability, and expectations.",
        icon: ShieldCheck,
        href: "/dashboard/associate-editor/user-guide/roles-responsibilities"
    },
    {
        title: "3. MANUSCRIPT WORKFLOW",
        description: "From submission receipt to recommendation and final decision.",
        icon: FileText,
        href: "/dashboard/associate-editor/user-guide/workflow"
    },
    {
        title: "4. ETHICS & CONDUCT",
        description: "Conflict of interest, research integrity, and professional standards.",
        icon: Gavel,
        href: "/dashboard/associate-editor/user-guide/ethics-conduct"
    },
    {
        title: "5. BEST PRACTICES",
        description: "Efficiency tips, common issues, and troubleshooting guides.",
        icon: Lightbulb,
        href: "/dashboard/associate-editor/user-guide/best-practices"
    }
]

export default function UserGuideOverviewPage() {
    return (
        <div className="p-10 lg:p-16">
            <div className="max-w-4xl mb-16">
                <h2 className="text-4xl font-bold text-mubas-dark-blue mb-3 uppercase tracking-tight">USER GUIDE</h2>
                <p className="text-sm font-medium text-gray-600 leading-relaxed max-w-2xl">
                    As an Associate Editor for the Malawi Journal of Applied Sciences and Innovation (MUBAS), you play a critical role in maintaining academic quality and managing the scholarly conversation. This guide is designed to help you navigate your responsibilities and our manuscript management system efficiently.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                {sections.map((section, index) => (
                    <UserGuideCard
                        key={index}
                        {...section}
                    />
                ))}
            </div>

            <div className="mt-20 relative bg-mubas-process-blue text-white p-12 overflow-hidden rounded-none flex items-start gap-8 group">
                {/* Watermark Logo */}
                <div className="absolute right-[-2.5em] -bottom-[3em] opacity-20 pointer-events-none select-none transition-transform group-hover:scale-110 duration-700">
                    <Logo
                        brandName="mjasi"
                        type="brandmark"
                        variant="main"
                        format="svg"
                        width={300}
                        height={300}
                        alt=""
                        className="flex"
                    />
                </div>

                <div className="relative z-10 w-full">
                    <h3 className="text-3xl font-bold text-white mb-3 uppercase tracking-tight">QUICK START</h3>
                    <p className="text-sm font-medium text-white/90 mb-4 leading-relaxed max-w-2xl">
                        If you're already familiar with the role, visit the <strong>MANUSCRIPT WORKFLOW</strong> section to see the step-by-step system procedures.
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
                            System FAQ
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
