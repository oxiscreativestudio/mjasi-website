import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { ShieldCheck, Globe, Activity, Award } from "lucide-react"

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
                    <div className="flex flex-col md:flex-row items-center gap-12 mb-20 bg-mubas-neutral p-10 border border-gray-100">
                        <div className="md:w-1/3">
                            <div className="w-24 h-24 bg-white flex items-center justify-center mb-6">
                                <Globe className="h-10 w-10 text-mubas-gold stroke-1" />
                            </div>
                            <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter">Global Reach</h2>
                        </div>
                        <div className="md:w-2/3">
                            <p className="text-lg text-gray-600 leading-relaxed">
                                MJASI&apos;s indexing and abstracting information will be published here when confirmed by the editorial team. Please contact the journal office if you need current information.
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-20">
                        {/* Current Indexing */}
                        <div className="space-y-6">
                            <h3 className="text-xs font-bold text-mubas-dark-blue uppercase tracking-[0.3em] flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold" />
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
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em] flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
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
                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 bg-mubas-gold/10 flex items-center justify-center">
                                <Activity className="h-6 w-6 text-mubas-gold" />
                            </div>
                            <div>
                                <h4 className="font-bold text-mubas-dark-blue mb-2 uppercase tracking-wide">Dynamic Metrics</h4>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Article-level metrics may be displayed with published research when available.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 bg-mubas-process-blue/10 flex items-center justify-center">
                                <Award className="h-6 w-6 text-mubas-process-blue" />
                            </div>
                            <div>
                                <h4 className="font-bold text-mubas-dark-blue mb-2 uppercase tracking-wide">Academic Integrity</h4>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    The journal&apos;s peer-review criteria are relevance, quality, importance, originality, clarity, and fit with its aims and scope.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-20 bg-mubas-neutral p-8 border border-gray-100">
                <h3 className="font-bold text-mubas-dark-blue mb-2 uppercase tracking-widest">Note on Metrics</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                    This page does not make claims about database coverage or impact factors. Check the relevant indexing service directly or contact MJASI for confirmed information.
                </p>
            </div>
        </div>
    )
}
