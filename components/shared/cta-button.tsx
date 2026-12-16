'use client'

/**
 * @file components/shared/cta-button.tsx
 * @description Reusable call-to-action button with icon
 */

import Link from "next/link"
import { ReactNode } from "react"
import { ChevronRight } from "@/components/ui/icons"

export interface CTAButtonProps {
    /** Button label text */
    label: string

    /** Icon to display */
    icon?: ReactNode

    /** Link href */
    href: string

    /** Custom className */
    className?: string

    /** Button color */
    color?: string

    /** Show chevron icon */
    showChevron?: boolean
}

export function CTAButton({
    label,
    icon,
    href,
    className = "",
    color = "#1782c5",
    showChevron = true,
}: CTAButtonProps) {
    return (
        <Link
            href={href}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded transition-colors group ${className}`}
            style={{ color }}
        >
            {icon && <span>{icon}</span>}
            <span>{label}</span>
            {showChevron && (
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            )}
        </Link>
    )
}
