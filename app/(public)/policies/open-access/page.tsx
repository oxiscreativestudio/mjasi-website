import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { Unlock, Globe, FileText, Info, ExternalLink } from "lucide-react"

export const metadata: Metadata = {
    title: "Open Access Policy - MJASI",
    description: "MJASI open access statement",
    alternates: { canonical: "/policies/open-access" },
}

export default function OpenAccessPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Governance"
                title="Open Access Policy"
                description="Immediately available research to support a global exchange of knowledge."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-12 gap-16">

                        {/* Left Side: Policy at a Glance */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-24 space-y-8">
                                <div className="bg-mubas-neutral p-8 border-l-4 border-mubas-gold">
                                    <h3 className="text-xs font-bold text-mubas-dark-blue uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                        <Info className="h-4 w-4" />
                                        At a Glance
                                    </h3>
                                    <ul className="space-y-4">
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span><strong>Immediate</strong> access to content.</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span><strong>Free</strong> for all readers globally.</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span><strong>Creative Commons</strong> licensing.</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span>No subscription required.</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="p-8 border border-gray-100 bg-mubas-dark-blue">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Unlock className="h-5 w-5 text-mubas-gold" />
                                        <h4 className="font-bold text-mubas-white uppercase tracking-wider text-xs">Diamond OA</h4>
                                    </div>
                                    <p className="text-[10px] text-gray-300 leading-relaxed uppercase tracking-widest">
                                        Supporting the free exchange of academic knowledge.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Detailed Content */}
                        <div className="lg:col-span-8">
                            <div className="prose prose-lg max-w-none text-gray-700">
                                <section className="mb-16">
                                    <p className="text-xl leading-relaxed text-gray-600 mb-12">
                                        The Malawi Journal of Applied Sciences and Innovation provides immediate <strong className="text-mubas-dark-blue">open access</strong> to its content on the principle that making research freely available to the public supports a greater global exchange of knowledge.
                                    </p>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="bg-white border border-gray-100 p-8 hover:border-mubas-gold transition-colors duration-300">
                                            <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center mb-6">
                                                <Globe className="h-6 w-6 text-mubas-dark-blue" />
                                            </div>
                                            <h4 className="font-bold text-mubas-dark-blue uppercase tracking-tight mb-4">Universal Access</h4>
                                            <p className="text-sm leading-relaxed text-gray-600">
                                                Readers have free, unlimited access to the full-text of all articles published in MJASI without any barriers or registration requirements.
                                            </p>
                                        </div>
                                        <div className="bg-white border border-gray-100 p-8 hover:border-mubas-gold transition-colors duration-300">
                                            <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center mb-6">
                                                <FileText className="h-6 w-6 text-mubas-dark-blue" />
                                            </div>
                                            <h4 className="font-bold text-mubas-dark-blue uppercase tracking-tight mb-4">Reuse Rights</h4>
                                            <p className="text-sm leading-relaxed text-gray-600">
                                                Material may be re-used and adapted if proper citation to the original publication is provided, fostering academic collaboration.
                                            </p>
                                        </div>
                                    </div>
                                </section>

                                <section className="pt-12 border-t border-gray-100">
                                    <div className="flex items-center gap-4 mb-8">
                                        <h3 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter m-0">Licensing Framework</h3>
                                        <div className="h-px bg-gray-200 flex-grow" />
                                    </div>

                                    <div className="bg-mubas-neutral p-10 border border-gray-100">
                                        <div className="flex flex-col md:flex-row gap-8 items-start">
                                            <div className="bg-white p-4 shrink-0 border border-gray-100">
                                                <div className="w-20 h-20 border-4 border-mubas-dark-blue flex items-center justify-center font-bold text-2xl text-mubas-dark-blue">
                                                    CC
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-gray-700 leading-relaxed mb-6">
                                                    Articles are typically published under a <strong className="text-mubas-dark-blue">Creative Commons Attribution 4.0 International License (CC BY 4.0)</strong>.
                                                </p>
                                                <a
                                                    href="https://creativecommons.org/licenses/by/4.0/"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 text-mubas-process-blue font-bold hover:underline group"
                                                >
                                                    View License Terms
                                                    <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                                </a>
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
