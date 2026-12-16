import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Subscribe to Journal Announcements", "Subscribe for Malawi Journal of Applied Sciences and Innovation calls for papers and publication updates.", "/announcements/subscribe")

export default function SubscribeLayout({ children }: { children: React.ReactNode }) {
    return children
}
