import { ShieldAlert, Search, Percent, Gavel, Info, AlertTriangle } from "lucide-react"
import { Metadata } from "next"
import { HeroSection } from "@/components/shared"

export const metadata: Metadata = {
    title: "Plagiarism Policy - MJASI",
    description: "Policy on originality and plagiarism",
    alternates: { canonical: "/policies/plagiarism" },
}

export default function PlagiarismPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Governance"
                title="Plagiarism Policy"
                description="Ensuring academic integrity and zero tolerance for plagiarism."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-12 gap-16">

                        {/* Left Side: Similarity Index & Alert */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-24 space-y-8">
                                <div className="bg-mubas-dark-blue p-8 border-l-4 border-mubas-gold shadow-2xl">
                                    <h3 className="text-xs font-bold text-mubas-white uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
                                        <Percent className="h-4 w-4 text-mubas-gold" />
                                        Max Similarity Index
                                    </h3>
                                    <div className="text-center mb-8">
                                        <span className="text-7xl font-bold text-white tracking-tighter">15%</span>
                                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-2">Maximum Acceptable Limit</p>
                                    </div>
                                    <div className="p-4 bg-white/5 border border-white/10">
                                        <p className="text-xs text-gray-300 leading-relaxed italic">
                                            "All submissions are screened via Turnitin/iThenticate prior to peer review."
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-mubas-neutral p-8 border border-gray-100">
                                    <div className="flex items-center gap-3 mb-4">
                                        <ShieldAlert className="h-5 w-5 text-mubas-dark-blue" />
                                        <h4 className="font-bold text-mubas-dark-blue uppercase tracking-wider text-xs">Zero Tolerance</h4>
                                    </div>
                                    <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-tight">
                                        MJASI maintains a strict stance on originality. Non-compliant manuscripts are immediately rejected.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Detailed Policy */}
                        <div className="lg:col-span-8 space-y-16">
                            <div className="prose prose-lg max-w-none text-gray-700">
                                <section>
                                    <p className="text-xl text-gray-600 mb-12 border-b border-gray-100 pb-12 leading-relaxed">
                                        Modern academic publishing relies on the absolute <span className="text-mubas-dark-blue font-bold">integrity of primary research</span>. The Malawi Journal of Applied Sciences and Innovation (MJASI) defines plagiarism as the use of another's work, words, or ideas without appropriate attribution.
                                    </p>

                                    <div className="grid gap-12">
                                        {/* Detection */}
                                        <div className="flex gap-8 group">
                                            <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center shrink-0 group-hover:bg-mubas-dark-blue transition-colors duration-500">
                                                <Search className="h-8 w-8 text-mubas-dark-blue group-hover:text-mubas-gold" />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-mubas-dark-blue uppercase tracking-tight mb-3">Similarity Screening</h4>
                                                <p className="text-sm text-gray-600 leading-relaxed">
                                                    Manual and automated screening processes are applied to every manuscript. We utilize industry-standard software to compare submissions against global repositories.
                                                </p>
                                            </div>
                                        </div>

                                        {/* Criteria */}
                                        <div className="flex gap-8 group">
                                            <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center shrink-0 group-hover:bg-mubas-dark-blue transition-colors duration-500">
                                                <Info className="h-8 w-8 text-mubas-dark-blue group-hover:text-mubas-gold" />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-mubas-dark-blue uppercase tracking-tight mb-3">Acceptance Criteria</h4>
                                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                                    A similarity index of lower than 15% is required, but must also satisfy:
                                                </p>
                                                <ul className="grid sm:grid-cols-2 gap-4 list-none pl-0">
                                                    <li className="bg-gray-50 p-4 text-xs font-bold border-l-2 border-mubas-gold">Matches not from single source</li>
                                                    <li className="bg-gray-50 p-4 text-xs font-bold border-l-2 border-mubas-gold">Core results must be 100% original</li>
                                                </ul>
                                            </div>
                                        </div>

                                        {/* Consequences */}
                                        <div className="flex gap-8 group">
                                            <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center shrink-0 group-hover:bg-mubas-dark-blue transition-colors duration-500">
                                                <Gavel className="h-8 w-8 text-mubas-dark-blue group-hover:text-mubas-gold" />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-mubas-dark-blue uppercase tracking-tight mb-3">Consequences of Malpractice</h4>
                                                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                                    Violations of the plagiarism policy carry severe consequences depending on the timing of discovery:
                                                </p>
                                                <div className="bg-red-50 border border-red-100 p-6 flex gap-4">
                                                    <AlertTriangle className="h-6 w-6 text-red-600 shrink-0" />
                                                    <div className="text-sm">
                                                        <p className="text-red-900 font-bold mb-1 uppercase tracking-tight">Pre-Publication</p>
                                                        <p className="text-red-700">Immediate rejection and notification of the home institution.</p>
                                                        <p className="text-red-900 font-bold mt-4 mb-1 uppercase tracking-tight">Post-Publication</p>
                                                        <p className="text-red-700">Formal retraction and permanent public record of the violation.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
