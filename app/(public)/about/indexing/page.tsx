import { Metadata } from "next"
import { HeroSection, JournalIdentity } from "@/components/shared"
import { ShieldCheck, Globe, Activity, Award } from "@/components/ui/icons"

export const metadata: Metadata = {
    title: "Indexing & Abstracting - MJASI",
    description: "Database indexing and metrics for MJASI",
    alternates: { canonical: "/about/indexing" },
}

export default function IndexingPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Impact"
                title="Indexing & Abstracting"
                description="Ensuring maximum visibility, reach, and recognition for your research."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12 bg-mubas-gold/20 p-10">
                        <div className="">
                            <div className="w-24 h-24 bg-mubas-dark-blue rounded-full flex items-center justify-center">
                                <Globe className="h-10 w-10 text-white stroke-1" />
                            </div>
                        </div>
                        <div className="">
                            <h2 className="text-2xl font-semibold mb-2 text-mubas-dark-blue">Global Reach</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                MJASI&apos;s indexing and abstracting information will be published here when confirmed by the editorial team. Please contact the journal office if you need current information.
                            </p>
                        </div>
                    </div>

                    <div className="mb-16 rounded-md border border-gray-200 bg-mubas-neutral/60 p-6 sm:p-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-mubas-process-blue mb-1">
                                Journal Identification
                            </p>
                            <h3 className="text-lg font-semibold text-mubas-dark-blue">
                                Official Registration &amp; Publisher
                            </h3>
                        </div>
                        <JournalIdentity variant="light" align="right" showPublisher />
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-20">
                        {/* Current Indexing */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-semibold text-mubas-dark-blue flex items-center gap-3">
                                Indexing Information
                            </h3>
                            <div className="grid gap-4">
                                {[
                                    { name: "Contact the MJASI editorial office", status: "For current details" },
                                ].map((item, i) => (
                                    <div key={i} className="bg-white border border-gray-100 p-6 flex justify-between items-center group hover:border-mubas-gold transition-colors">
                                        <div>
                                            <h4 className="font-bold text-mubas-dark-blue">{item.name}</h4>
                                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Official journal contact</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-mubas-process-blue font-bold text-xs uppercase tracking-widest">
                                            <ShieldCheck className="h-4 w-4" />
                                            {item.status}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Targeted */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-semibold text-mubas-dark-blue flex items-center gap-3">
                                Metrics
                            </h3>
                            <div className="grid gap-4">
                                {[
                                    { name: "Journal metrics", status: "Refer to the source database" },
                                ].map((item, i) => (
                                    <div key={i} className="bg-mubas-neutral border border-gray-100 p-6 flex justify-between items-center group">
                                        <div>
                                            <h4 className="font-bold text-gray-500">{item.name}</h4>
                                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Check source records</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-400 font-bold text-[10px] uppercase tracking-widest bg-white px-3 py-1 border border-gray-100">
                                            {item.status}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 border-t border-gray-100 pt-16">
                        <div className="flex flex-col gap-2">
                            <div className="flex-shrink-0 w-16 h-16 bg-mubas-gold rounded-full flex items-center justify-center">
                                <Activity className="h-8 w-8 text-white stroke-1" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg text-mubas-dark-blue mb-1">Dynamic Metrics</h4>
                                <p className="text-base text-gray-600 leading-relaxed">
                                    Article-level metrics may be displayed with published research when available.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex-shrink-0 w-16 h-16 bg-mubas-process-blue rounded-full flex items-center justify-center">
                                <Award className="h-8 w-8 text-white stroke-1" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg text-mubas-dark-blue mb-1">Academic Integrity</h4>
                                <p className="text-base text-gray-600 leading-relaxed">
                                    The journal&apos;s peer-review criteria are relevance, quality, importance, originality, clarity, and fit with its aims and scope.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
