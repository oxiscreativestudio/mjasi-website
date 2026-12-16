"use client"

import React from "react"
import { UserGuideCard } from "@/components/dashboard/user-guide/user-guide-card"
import { Button } from "@/components/ui/button"
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import {
    Info,
    ShieldAlert,
    Key,
    FileEdit,
    BellRing,
    Lightbulb
} from "@/components/ui/icons"

const sections = [
    {
        title: "1. INTRODUCTION",
        description: "Overview of the reviewer role and the importance of independent peer review.",
        icon: Info,
        href: "/dashboard/reviewer/user-guide/introduction"
    },
    {
        title: "2. RESPONSIBILITIES & ETHICS",
        description: "Evaluation standards, ethical conduct, and conflict of interest policies.",
        icon: ShieldAlert,
        href: "/dashboard/reviewer/user-guide/responsibilities-ethics"
    },
    {
        title: "3. ACCESS & ASSIGNMENTS",
        description: "Managing invitations, accepting/declining, and accessing manuscript files.",
        icon: Key,
        href: "/dashboard/reviewer/user-guide/access-assignments"
    },
    {
        title: "4. THE REVIEW PROCESS",
        description: "Form structure, writing effective feedback, and final submission steps.",
        icon: FileEdit,
        href: "/dashboard/reviewer/user-guide/review-process"
    },
    {
        title: "5. NOTIFICATIONS & SUPPORT",
        description: "Tracking deadlines, managing reminders, and contacting editorial support.",
        icon: BellRing,
        href: "/dashboard/reviewer/user-guide/notifications-support"
    },
    {
        title: "6. BEST PRACTICES",
        description: "Efficiency strategies, common technical issues, and guide conclusion.",
        icon: Lightbulb,
        href: "/dashboard/reviewer/user-guide/best-practices"
    }
]

export default function ReviewerOverviewPage() {
    return (
        <div className="p-10 lg:p-16">
            <div className="max-w-4xl mb-16">
                <h2 className="text-4xl font-bold text-mubas-dark-blue mb-3 uppercase tracking-tight">REVIEWER USER GUIDE</h2>
                <p className="text-sm font-medium text-gray-600 leading-relaxed max-w-2xl">
                    Reviewers play a critical role in maintaining the academic integrity of the Malawi Journal of Applied Sciences and Innovation. This guide provides the tools and knowledge needed to provide high-quality, fair, and timely evaluations.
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
            <div className="relative bg-[#25215d] p-12 overflow-hidden rounded-none shadow-none group">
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
                    <h3 className="text-3xl font-bold text-[#edd899] mb-3 uppercase tracking-tight">REVIEWER QUICK START</h3>
                    <p className="text-sm font-medium text-white/90 mb-6 leading-relaxed max-w-2xl">
                        First time reviewing? Visit the <strong>THE REVIEW PROCESS</strong> section for a step-by-step guide on completing and submitting your report.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button
                            variant="outline"
                            className="rounded-full border-[#edd899] text-[#edd899] hover:bg-[#edd899] hover:text-[#25215d] px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                        >
                            Reviewer Policy PDF
                        </Button>
                        <Button
                            variant="outline"
                            className="rounded-full border-[#edd899] text-[#edd899] hover:bg-[#edd899] hover:text-[#25215d] px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                        >
                            Editorial Ethics
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
