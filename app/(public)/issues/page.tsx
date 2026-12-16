import { IssuesList } from "@/components/public/issues-list"

export const metadata = {
    title: "Browse Issues - MJASI",
    description: "Browse all published issues of the Malawi Journal of Applied Sciences and Innovation – MUBAS",
    alternates: { canonical: "/issues" },
}

export default function IssuesPage() {
    return (
        <div className="min-h-screen bg-white">
            <header className="border-b border-[var(--border)] bg-mubas-neutral">
                <div className="container mx-auto px-4 py-10 lg:px-8 lg:py-14">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-mubas-process-blue">MJASI publications</p>
                    <h1 className="text-4xl font-bold tracking-tight text-mubas-dark-blue">Journal archive</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-[#666666]">
                        Browse published volumes and issues from the Malawi Journal of Applied Sciences and Innovation.
                    </p>
                </div>
            </header>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <IssuesList />
            </div>
        </div>
    )
}
