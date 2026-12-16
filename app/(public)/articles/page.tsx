import { ArticlesList } from "@/components/public/articles-list"

export const metadata = {
    title: "Browse Articles - MJASI",
    description: "Browse all published articles in the Malawi Journal of Applied Sciences and Innovation – MUBAS",
    alternates: { canonical: "/articles" },
}

export default function ArticlesPage() {
    return (
        <div className="min-h-screen bg-white">
            <header className="border-b border-[var(--border)] bg-mubas-neutral">
                <div className="container mx-auto px-4 py-10 lg:px-8 lg:py-14">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-mubas-process-blue">MJASI publications</p>
                    <h1 className="text-4xl font-bold tracking-tight text-mubas-dark-blue">Browse articles</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-[#666666]">
                        Search and browse peer-reviewed research published in the Malawi Journal of Applied Sciences and Innovation.
                    </p>
                </div>
            </header>

            <div className="container mx-auto px-4 py-10 lg:px-8 lg:py-14">
                <ArticlesList />
            </div>
        </div>
    )
}
