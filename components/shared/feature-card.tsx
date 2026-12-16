'use client'

/**
 * @file components/shared/feature-card.tsx
 * @description Reusable card component for feature/benefit display
 */

import Link from "next/link"
import { ReactNode } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight } from "@/components/ui/icons"

export interface FeatureCardProps {
    /** Icon component */
    icon: ReactNode

    /** Icon background color */
    iconBgColor?: string

    /** Title of the feature */
    title: string

    /** Subtitle/small text under title */
    subtitle?: string

    /** List of feature points */
    items?: string[]

    /** Link href */
    href?: string

    /** Link label */
    linkLabel?: string

    /** Link color */
    linkColor?: string

    /** Custom className */
    className?: string
}

export function FeatureCard({
    icon,
    iconBgColor,
    title,
    subtitle,
    items,
    href,
    linkLabel = "Learn more",
    linkColor = "#1782c5",
    className = "",
}: FeatureCardProps) {
    return (
        <Card className={`rounded-none border border-gray-200 hover:border-gray-300 hover:bg-mubas-neutral transition-all ${className}`}>
            <CardHeader className=" pb-0">
                <CardTitle className="flex items-center gap-3">
                    {iconBgColor ? (
                        <div className="w-16 h-16 flex items-center justify-center" style={{ backgroundColor: iconBgColor }}>
                            <div style={iconBgColor === "#edd899" ? { color: "#25215d" } : { color: "white" }}>
                                {icon}
                            </div>
                        </div>
                    ) : (
                        icon
                    )}
                    <div>
                        <h3 className="text-2xl font-bold">{title}</h3>
                        {subtitle && <p className="text-xs text-gray-600 font-normal">{subtitle}</p>}
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent>
                {items && (
                    <ul className="space-y-2 text-base text-gray-700 mb-4">
                        {items.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                                <ChevronRight className="h-4 w-4 flex-shrink-0" style={{ color: linkColor }} />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                )}
                {href && (
                    <Link
                        href={href}
                        className="inline-flex items-center gap-2 text-sm font-medium group"
                        style={{ color: linkColor }}
                    >
                        {linkLabel}
                        <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                )}
            </CardContent>
        </Card>
    )
}
