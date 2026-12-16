"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import type { HugeIconComponent } from "@/components/ui/icons"

interface SidebarItem {
    label: string
    href: string
    icon: HugeIconComponent
}

interface UserGuideSidebarProps {
    items: SidebarItem[]
    title: string
    className?: string
}

export function UserGuideSidebar({
    items,
    title,
    className,
}: UserGuideSidebarProps) {
    const pathname = usePathname()

    return (
        <aside className={cn("hidden lg:block w-72 shrink-0 space-y-4", className)}>
            <div className="bg-mubas-dark-blue border border-[#25215d] rounded-none overflow-hidden flex flex-col h-full">
                <div className="p-8">
                    <h2 className="text-sm font-bold text-mubas-gold mb-4 uppercase tracking-[0.2em]">GUIDE SECTIONS</h2>
                    <div className="h-px bg-white/10 w-full mb-8" />

                    <nav className="space-y-1">
                        {items.map((item) => {
                            const isActive = pathname === item.href
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "block py-3 text-xs font-semibold uppercase transition-all tracking-[0.1em]",
                                        isActive
                                            ? "text-mubas-gold"
                                            : "text-white/50 hover:text-white"
                                    )}
                                >
                                    {item.label}
                                </Link>
                            )
                        })}
                    </nav>
                </div>

                {/* Need Help Box */}
                <div className="mt-auto p-6">
                    <div className="bg-mubas-gold p-8 rounded-none shadow-none">
                        <h3 className="text-sm font-bold text-mubas-dark-blue mb-4 uppercase tracking-tighter">NEED HELP?</h3>
                        <p className="text-xs font-medium text-mubas-dark-blue/80 leading-relaxed mb-0">
                            If you encounter any issues or have questions that aren't answered here, please contact the Chief Editor or Technical Support.
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    )
}
