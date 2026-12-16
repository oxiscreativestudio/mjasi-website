import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Editor-in-Chief", "Meet the Editor-in-Chief of the Malawi Journal of Applied Sciences and Innovation at MUBAS.", "/editorial-team/editor-in-chief")

export default function EditorInChiefLayout({ children }: { children: React.ReactNode }) {
    return children
}
