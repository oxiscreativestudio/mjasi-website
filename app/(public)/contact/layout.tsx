import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Contact the Journal", "Contact the Malawi Journal of Applied Sciences and Innovation at MUBAS for submissions, editorial, and technical support.", "/contact")

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children
}
