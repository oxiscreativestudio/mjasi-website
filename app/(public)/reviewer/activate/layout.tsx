import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Activate Reviewer Account", "Activate your reviewer account for the Malawi Journal of Applied Sciences and Innovation at MUBAS.", "/reviewer/activate")

export default function ReviewerActivateLayout({ children }: { children: React.ReactNode }) {
    return children
}
