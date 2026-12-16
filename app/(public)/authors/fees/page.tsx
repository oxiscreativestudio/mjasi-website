import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { ShieldCheck, Info, Banknote, Globe, WalletMinimal } from "@/components/ui/icons"

export const metadata: Metadata = {
    title: "Publication Fees - MJASI",
    description: "Information on Article Processing Charges and open access commitment",
    alternates: { canonical: "/authors/fees" },
}

export default function FeesPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Open Access"
                title={<>Publication <span className="text-mubas-gold">Fees</span></>}
                description="Contact the editorial office for current article-processing charges and licensing terms before submitting."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-5xl mx-auto">

                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        {/* Main Content */}
                        <div className="space-y-12">
                            <section>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center">
                                        <Banknote className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <h2 className="text-xl font-bold text-mubas-dark-blue uppercase tracking-tight">Article Processing Charges</h2>
                                </div>
                                <div className="prose prose-md text-gray-600 font-normal leading-relaxed">
                                    <p>
                                        MJASI is an open-access journal. Please contact the editorial office to confirm any submission, processing, or publication charges before submitting your manuscript.
                                    </p>
                                    <p>
                                        The journal&apos;s current fee schedule has not been confirmed on this website. Contact <a className="text-mubas-process-blue underline" href="mailto:mjasi@mubas.ac.mw">mjasi@mubas.ac.mw</a> for the latest information.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center">
                                        <WalletMinimal className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <h2 className="text-xl font-bold text-mubas-dark-blue uppercase tracking-tight">Waiver Policy</h2>
                                </div>
                                <div className="prose prose-md text-gray-600 font-normal leading-relaxed">
                                    <p>
                                        Ask the editorial office whether fee waivers are available and how to request one.
                                    </p>
                                    <p>
                                        Waiver eligibility and processes should be confirmed with the journal before manuscript submission.
                                    </p>
                                </div>
                            </section>
                        </div>

                        {/* Side Info Panel */}
                        <div className="space-y-6">
                            <div className="bg-mubas-dark-blue p-10 border-l-4 border-mubas-gold">
                                <div className="flex items-center gap-3 mb-8">
                                    <ShieldCheck className="h-6 w-6 text-mubas-gold" />
                                    <span className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Before You Submit</span>
                                </div>
                                <div className="space-y-5">
                                    {[
                                        "Confirm current submission fees",
                                        "Ask about processing charges",
                                        "Check any page or color charges",
                                        "Confirm waiver eligibility",
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-4 text-xs font-bold text-gray-300 items-baseline">
                                            <div className="w-1.5 h-1.5 bg-mubas-gold rounded-none shrink-0" />
                                            <span className="uppercase tracking-wide leading-tight">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-50 p-10 border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <Globe className="h-5 w-5 text-mubas-process-blue" />
                                    <h4 className="text-sm font-bold text-mubas-dark-blue uppercase tracking-tight">Supporting Partners</h4>
                                </div>
                                <p className="text-xs text-gray-500 font-normal leading-relaxed">
                                    MJASI is a journal of the Malawi University of Business and Applied Sciences (MUBAS).
                                </p>
                            </div>

                            <div className="p-8 bg-mubas-process-blue/5 border border-mubas-process-blue/10 flex gap-4">
                                <Info className="h-5 w-5 text-mubas-process-blue shrink-0 mt-0.5" />
                                <p className="text-xs text-mubas-process-blue font-bold m-0 leading-relaxed uppercase tracking-tight">
                                    Contact the editorial office to confirm the license terms that apply to your manuscript.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
