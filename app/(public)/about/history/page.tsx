import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { BookOpen, Globe, ShieldCheck } from "@/components/ui/icons"

export const metadata: Metadata = {
    title: "History - MJASI",
    description: "History of the Malawi Journal of Applied Sciences and Innovation",
    alternates: { canonical: "/about/history" },
}

export default function HistoryPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="About MJASI"
                title="Our History"
                description="An overview of MJASI and its role in disseminating applied scientific research."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-20 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-mubas-neutral text-mubas-gold mb-6">
                            <BookOpen className="h-8 w-8 stroke-1" />
                        </div>
                        <h2 className="text-3xl font-bold text-mubas-dark-blue mb-4 uppercase tracking-tighter">About MJASI</h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed italic">
                            The Malawi Journal of Applied Sciences and Innovation is an international, peer-reviewed, open-access journal of the Malawi University of Business and Applied Sciences.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        <section className="border border-gray-100 bg-mubas-neutral p-8">
                            <Globe className="mb-5 h-8 w-8 text-mubas-process-blue" />
                            <h3 className="mb-3 text-xl font-bold text-mubas-dark-blue">Aims and Scope</h3>
                            <p className="leading-relaxed text-gray-600">
                                MJASI publishes original research and review articles across applied sciences. See the journal&apos;s aims and scope for its subject areas.
                            </p>
                        </section>
                        <section className="border border-gray-100 bg-mubas-neutral p-8">
                            <ShieldCheck className="mb-5 h-8 w-8 text-mubas-process-blue" />
                            <h3 className="mb-3 text-xl font-bold text-mubas-dark-blue">Editorial Standards</h3>
                            <p className="leading-relaxed text-gray-600">
                                Submissions are peer reviewed against relevance, quality, importance, originality, clarity, and alignment with the journal&apos;s aims and scope.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}
