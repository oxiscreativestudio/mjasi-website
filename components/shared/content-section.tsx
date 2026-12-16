'use client'

/**
 * @file components/shared/content-section.tsx
 * @description Reusable content section wrapper
 * Provides consistent spacing, container, and border treatment
 */

import { ReactNode } from "react"
import { CONTAINER_CLASSES } from "@/lib/constants"
import { BORDER_CLASSES } from "@/lib/styles"

export interface ContentSectionProps {
    /** Section content */
    children: ReactNode

    /** Section background color */
    bgClass?: string

    /** Show border at bottom */
    borderBottom?: boolean

    /** Show border at top */
    borderTop?: boolean

    /** Padding size */
    paddingSize?: "small" | "medium" | "large"

    /** Add container max-width */
    withContainer?: boolean

    /** Custom ID for linking */
    id?: string

    /** Custom className */
    className?: string
}

export function ContentSection({
    children,
    bgClass = "bg-white",
    borderBottom = true,
    borderTop = false,
    paddingSize = "medium",
    withContainer = true,
    id,
    className = "",
}: ContentSectionProps) {
    const paddingMap = {
        small: "py-8",
        medium: "py-12",
        large: "py-16",
    }

    const borders = [
        borderBottom && "border-b border-gray-200",
        borderTop && "border-t border-gray-200",
    ]
        .filter(Boolean)
        .join(" ")

    const content = withContainer ? (
        <div className={CONTAINER_CLASSES.base}>
            {children}
        </div>
    ) : (
        children
    )

    return (
        <section
            id={id}
            className={`${bgClass} ${paddingMap[paddingSize]} ${borders} ${className}`}
        >
            {content}
        </section>
    )
}
