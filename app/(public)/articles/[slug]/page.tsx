import { ArticleDetails } from "@/components/public/article-details"
import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const title = slug ? `Research Article: ${slug.replace(/[-_]/g, " ")}` : "Research Article"
    return createPageMetadata(title, "Read peer-reviewed research published by the Malawi Journal of Applied Sciences and Innovation at MUBAS.", `/articles/${slug}`)
}

export default async function ArticleDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <ArticleDetails articleSlug={slug} />
        </div>
    )
}
