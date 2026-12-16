import { NewsDetails } from "@/components/public/news-details"
import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const title = slug ? `MJASI News: ${slug.replace(/[-_]/g, " ")}` : "MJASI News and Updates"
    return createPageMetadata(title, "Read news and announcements from the Malawi Journal of Applied Sciences and Innovation at MUBAS.", `/news/${slug}`)
}

export default function NewsDetailsPage() {
    return (
        <div className="bg-white min-h-screen">
            <NewsDetails />
        </div>
    )
}
