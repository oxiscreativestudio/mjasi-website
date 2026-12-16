"use client"

import React from "react"
import { UserGuideCard } from "@/components/dashboard/user-guide/user-guide-card"
import { Button } from "@/components/ui/button"
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import {
    Users,
    Settings,
    LayoutDashboard,
    BarChart,
    Shield,
    Info
} from "@/components/ui/icons"

const sections = [
    {
        title: "1. USER MANAGEMENT",
        description: "Guidelines for managing user accounts, permissions, and editorial role assignments.",
        icon: Users,
        href: "/dashboard/super-admin/user-guide/users"
    },
    {
        title: "2. SYSTEM SETTINGS",
        description: "Configuring platform-wide parameters, email templates, and submission deadlines.",
        icon: Settings,
        href: "/dashboard/super-admin/user-guide/settings"
    },
    {
        title: "3. SITE CONTENT",
        description: "Managing announcements, news items, and static pages across the public portal.",
        icon: LayoutDashboard,
        href: "/dashboard/super-admin/user-guide/content"
    },
    {
        title: "4. ANALYTICS & STATS",
        description: "Leveraging performance metrics to monitor journal growth and review efficiency.",
        icon: BarChart,
        href: "/dashboard/super-admin/user-guide/analytics"
    },
    {
        title: "5. SECURITY & ROLES",
        description: "Understanding system security protocols and the scope of administrative authority.",
        icon: Shield,
        href: "/dashboard/super-admin/user-guide/security"
    },
    {
        title: "6. PLATFORM POLICIES",
        description: "Standard operating procedures for managing disputes and system abuse.",
        icon: Info,
        href: "/dashboard/super-admin/user-guide/policies"
    }
]

export default function AdminOverviewPage() {
    return (
        <div className="p-10 lg:p-16 text-gray-900 font-sans">
            <div className="max-w-4xl mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-3 uppercase tracking-tighter">ADMINISTRATION GUIDE</h2>
                <p className="text-sm font-medium text-gray-600 leading-relaxed max-w-2xl">
                    As an Administrator, you maintain the engine that drives the Malawi Journal of Applied Sciences and Innovation. This guide provides the technical and operational protocols required for system oversight.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 text-[#25215d]">
                {sections.map((section, index) => (
                    <UserGuideCard
                        key={index}
                        {...section}
                    />
                ))}
            </div>

            {/* Quick Start Section */}
            <div className="relative bg-black p-12 overflow-hidden rounded-none shadow-none group">
                {/* Brandmark Watermark */}
                <div className="absolute right-[-100px] bottom-[-100px] w-[400px] h-[400px] opacity-[0.05] pointer-events-none transition-transform duration-700 group-hover:scale-110">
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
                    <h3 className="text-3xl font-bold text-white mb-3 uppercase tracking-tighter">CORE CONFIGURATION</h3>
                    <p className="text-sm font-medium text-white/70 mb-6 leading-relaxed max-w-2xl">
                        Need to adjust system-wide variables? Visit the <strong>SYSTEM SETTINGS</strong> section for best practices on platform configuration.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button
                            variant="outline"
                            className="rounded-full border-white/20 text-white hover:bg-white hover:text-black px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto border-2"
                        >
                            Security Protocol PDF
                        </Button>
                        <Button
                            variant="outline"
                            className="rounded-full border-white/20 text-white hover:bg-white hover:text-black px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto border-2"
                        >
                            Audit Guidelines
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
