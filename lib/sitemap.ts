import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

const publicRoutes = [
    "/",
    "/home",
    "/about",
    "/about/aims-scope",
    "/about/history",
    "/about/indexing",
    "/announcements",
    "/announcements/subscribe",
    "/apply",
    "/apply/copyright-and-licensing",
    "/apply/guide",
    "/apply/publisher-responsibilities",
    "/apply/transparency",
    "/articles",
    "/authors",
    "/authors/fees",
    "/authors/guidelines",
    "/authors/submission",
    "/contact",
    "/editorial-team",
    "/editorial-team/editor-in-chief",
    "/issues",
    "/news",
    "/policies/ethics",
    "/policies/open-access",
    "/policies/peer-review",
    "/policies/plagiarism",
    "/reviewer/activate",
    "/reviewers/ethics",
    "/reviewers/guidelines",
    "/reviewers/volunteer",
    "/search",
    "/support",
    "/privacy",
    "/terms",
] as const

type SitemapEntity = { slug?: string; updated_at?: string; published_at?: string }

async function fetchEntities(endpoint: string): Promise<SitemapEntity[]> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    if (!apiUrl) return []

    try {
        const response = await fetch(`${apiUrl.replace(/\/$/, "")}${endpoint}`, {
            next: { revalidate: 3600 },
        })
        if (!response.ok) return []
        const payload = await response.json() as { data?: SitemapEntity[] }
        return Array.isArray(payload.data) ? payload.data : []
    } catch {
        return []
    }
}

export async function getSitemapEntries(): Promise<MetadataRoute.Sitemap> {
    const lastModified = new Date()
    const [articles, issues, news] = await Promise.all([
        fetchEntities("/articles?per_page=1000"),
        fetchEntities("/issues?per_page=1000"),
        fetchEntities("/news?per_page=1000&status=published"),
    ])

    const dynamicRoutes = [
        ...articles.filter((item) => item.slug).map((item) => ({ route: `/articles/${item.slug}`, item })),
        ...issues.filter((item) => item.slug).map((item) => ({ route: `/issues/${item.slug}`, item })),
        ...news.filter((item) => item.slug).map((item) => ({ route: `/news/${item.slug}`, item })),
    ]

    const staticEntries: MetadataRoute.Sitemap = publicRoutes.map((route) => ({
        url: new URL(route, SITE_URL).toString(),
        lastModified,
        changeFrequency: (route === "/" || route === "/home" ? "weekly" : "monthly") as "weekly" | "monthly",
        priority: route === "/" || route === "/home" ? 1 : 0.7,
    }))

    const dynamicEntries = dynamicRoutes.map(({ route, item }) => ({
        url: new URL(route, SITE_URL).toString(),
        lastModified: item.updated_at || item.published_at || lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.8,
    }))

    return [...staticEntries, ...dynamicEntries]
}
