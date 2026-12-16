import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Search the Journal", "Search published articles and research from the Malawi Journal of Applied Sciences and Innovation at MUBAS.", "/search")

export default function SearchLayout({ children }: { children: React.ReactNode }) {
    return children
}