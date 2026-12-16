import type { Metadata } from "next"
import { SITE_CONFIG } from "@/lib/constants"

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || `https://${SITE_CONFIG.DOMAIN}`
export const SITE_NAME = SITE_CONFIG.NAME
export const SITE_DESCRIPTION = SITE_CONFIG.DESCRIPTION

export function canonicalUrl(route = "/") {
    return new URL(route, SITE_URL).toString()
}

export function createPageMetadata(
    title: string,
    description: string,
    route: string,
): Metadata {
    return {
        title,
        description,
        alternates: { canonical: route },
        openGraph: {
            title,
            description,
            url: route,
            type: "website",
            siteName: SITE_NAME,
            locale: "en_MW",
            images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/opengraph-image"],
        },
    }
}
