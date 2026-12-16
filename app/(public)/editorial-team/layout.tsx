import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Editorial Team", "Meet the editorial team of the Malawi Journal of Applied Sciences and Innovation at MUBAS.", "/editorial-team")

export default function EditorialTeamLayout({ children }: { children: React.ReactNode }) {
    return children
}
