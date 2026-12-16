import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/super-admin/", "/api/", "/dashboard/", "/auth/", "/verify", "/set-password"],
        },
        sitemap: `${SITE_URL.replace(/\/$/, "")}/sitemap.xml`,
    }
}
