import { ArticlesList } from "@/components/public/articles-list"

export const metadata = {
    title: "Browse Articles - MJASI",
    description: "Browse all published articles in the Malawi Journal of Applied Sciences and Innovation – MUBAS",
    alternates: { canonical: "/articles" },
}

export default function ArticlesPage() {
    return (
        <ArticlesList />
    )
}
