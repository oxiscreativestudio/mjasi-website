import { IssueDetails } from "@/components/public/issue-details"
import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const title = slug ? `Journal Issue: ${slug.replace(/[-_]/g, " ")}` : "Journal Issue"
    return createPageMetadata(title, "Explore articles and publication details for this Malawi Journal of Applied Sciences and Innovation issue.", `/issues/${slug}`)
}

export default async function IssueDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <IssueDetails issueSlug={slug} />
        </div>
    )
}
