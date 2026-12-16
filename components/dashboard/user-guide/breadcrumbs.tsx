"use client"

import React from "react"
import Link from "next/link"
import { ChevronRight, Home } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

interface BreadcrumbItem {
    label: string
    href?: string
}

interface UserGuideBreadcrumbsProps {
    items: BreadcrumbItem[]
    className?: string
}

export function UserGuideBreadcrumbs({
    items,
    className,
}: UserGuideBreadcrumbsProps) {
    return (
        <nav className={cn("flex mb-6 overflow-x-auto pb-2 scrollbar-hide", className)} aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-sm text-gray-500 whitespace-nowrap">
                <li>
                    <Link
                        href="/dashboard"
                        className="flex items-center hover:text-mubas-process-blue transition-colors"
                    >
                        <Home className="w-4 h-4 mr-1" />
                        <span>Dashboard</span>
                    </Link>
                </li>
                {items.map((item, index) => (
                    <li key={index} className="flex items-center space-x-2">
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                        {item.href ? (
                            <Link
                                href={item.href}
                                className="hover:text-mubas-process-blue transition-colors"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span className="font-semibold text-mubas-process-blue">
                                {item.label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    )
}
