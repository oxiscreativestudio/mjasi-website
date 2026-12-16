"use client"

/**
 * @file components/shared/hero-section.tsx
 * @description Reusable hero section component
 * Used across public pages for consistent hero patterns
 */

import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight } from "@/components/ui/icons"

export interface HeroSectionProps {
    /** Badge/tag above the title */
    badge?: string
    badgeColor?: string

    /** Main heading - can include spans for color variations */
    title: ReactNode

    /** Subtitle/description text */
    description?: ReactNode

    /** Content below description (search bars, CTAs, etc) */
    children?: ReactNode

    /** Optional divider at bottom */
    showDivider?: boolean

    /** Custom background class */
    bgClass?: string

    /** Custom padding size */
    paddingSize?: "small" | "medium" | "large" | "xlarge"

    /** Optional page-specific hero image */
    imageSrc?: string
    imageAlt?: string
}

const breadcrumbLabels: Record<string, string> = {
    about: "About Us",
    "aims-scope": "Aims & Scope",
    "open-access": "Open Access",
    "peer-review": "Peer Review",
    "editorial-team": "Editorial Team",
    "editor-in-chief": "Editor-in-Chief",
    "author": "Authors",
    "reviewers": "Reviewers",
    "ethics": "Ethics",
    "plagiarism": "Plagiarism",
    "subscribe": "Subscribe",
    "news": "News & Announcements",
    "contact": "Contact Us",
    "support": "Support",
    "fees": "Publication Fees",
}

export function HeroSection({
    title,
    description,
    children,
    imageSrc = "/mjasi-images/hero-background.jpg",
    imageAlt = "Malawi University of Business and Applied Sciences campus",
}: HeroSectionProps) {
    const pathname = usePathname()
    const segments = pathname.split("/").filter(Boolean)
    const breadcrumbs = [
        { label: "Home", href: "/home" },
        ...segments.map((segment, index) => ({
            label: breadcrumbLabels[segment] ?? segment.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
            href: `/${segments.slice(0, index + 1).join("/")}`,
        })),
    ]

    return (
        <section className="grid border-l-[8px] border-mubas-gold bg-[#f7f8fb] lg:min-h-[230px] lg:grid-cols-2">
            <div className="flex flex-col px-6 py-7 sm:px-10 sm:py-9 lg:min-h-[230px] lg:px-12 lg:py-12 xl:px-[5vw]">
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm sm:text-base">
                    {breadcrumbs.map((item, index) => {
                        const isCurrent = index === breadcrumbs.length - 1
                        return (
                            <span key={item.href} className="inline-flex items-center gap-2">
                                {index > 0 && <ChevronRight className="h-4 w-4 text-mubas-dark-blue/70" aria-hidden="true" />}
                                {isCurrent ? (
                                    <span aria-current="page" className="text-sm text-mubas-process-blue">
                                        {item.label}
                                    </span>
                                ) : (
                                    <Link href={item.href} className="text-sm text-mubas-dark-blue hover:text-mubas-process-blue">
                                        {item.label}
                                    </Link>
                                )}
                            </span>
                        )
                    })}
                </nav>

                <div className="mt-auto max-w-2xl pt-14 lg:pt-20">
                    <h1 className="text-2xl font-medium leading-[1.1] tracking-tight text-mubas-dark-blue [&_span]:!text-mubas-dark-blue sm:text-3xl">
                        {title}
                    </h1>
                    {description && (
                        <div className="mt-4 max-w-xl text-sm leading-6 text-[#53627b] sm:text-base">
                            {typeof description === "string" ? <p>{description}</p> : description}
                        </div>
                    )}
                    {children && <div className="mt-6">{children}</div>}
                </div>
            </div>
            <div className="relative overflow-hidden lg:min-h-[230px]">
                <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover"
                />
            </div>
        </section>
    )
}
