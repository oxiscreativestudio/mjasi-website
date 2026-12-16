"use client"

import React from "react"
import { UserGuideCard } from "@/components/dashboard/user-guide/user-guide-card"
import { Button } from "@/components/ui/button"
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import {
    Info,
    FileUp,
    Clock,
    Edit3,
    Key,
    HelpCircle
} from "@/components/ui/icons"

const sections = [
    {
        title: "1. INTRODUCTION & DUTIES",
        description: "Purpose of the guide and the core responsibilities of authors in the MJASI ecosystem.",
        icon: Info,
        href: "/dashboard/author/user-guide/introduction"
    },
    {
        title: "2. ACCOUNT & ACCESS",
        description: "Registering, logging in, and managing your institutional user profile.",
        icon: Key,
        href: "/dashboard/author/user-guide/account-access"
    },
    {
        title: "3. SUBMITTING A MANUSCRIPT",
        description: "Step-by-step submission guide, from metadata entry to final file upload.",
        icon: FileUp,
        href: "/dashboard/author/user-guide/submission"
    },
    {
        title: "4. MANAGING & DECISIONS",
        description: "Tracking submission status, viewing decisions, and accessing reviewer reports.",
        icon: Clock,
        href: "/dashboard/author/user-guide/management"
    },
    {
        title: "5. REVISIONS",
        description: "How to respond effectively to revision requests and submit updated manuscripts.",
        icon: Edit3,
        href: "/dashboard/author/user-guide/revisions"
    },
    {
        title: "6. SUPPORT & RESOURCES",
        description: "Communication tools, technical support, templates, and best practice summaries.",
        icon: HelpCircle,
        href: "/dashboard/author/user-guide/support"
    }
]

export default function AuthorOverviewPage() {
    return (
        <div className="p-10 lg:p-16 text-[#25215d]">
            <div className="max-w-4xl mb-16">
                <h2 className="text-4xl font-bold mb-3 uppercase tracking-tight">AUTHOR USER GUIDE</h2>
                <p className="text-sm font-medium text-gray-600 leading-relaxed max-w-2xl">
                    Welcome to the Malawi Journal of Applied Sciences and Innovation. This guide is designed to help you navigate the submission and peer-review process with efficiency and clarity.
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
                    <h3 className="text-3xl font-bold text-white mb-3 uppercase tracking-tight">READY TO SUBMIT?</h3>
                    <p className="text-sm font-medium text-white/90 mb-6 leading-relaxed max-w-2xl">
                        Looking for the submission form? Visit the <strong>SUBMISSION PROCESS</strong> section for a detailed walkthrough of the system procedures.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button
                            variant="outline"
                            className="rounded-full border-white text-white hover:bg-white hover:text-mubas-process-blue px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                        >
                            Submission Guidelines
                        </Button>
                        <Button
                            variant="outline"
                            className="rounded-full border-white text-white hover:bg-white hover:text-mubas-process-blue px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                        >
                            Author Templates
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
