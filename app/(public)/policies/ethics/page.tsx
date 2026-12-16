import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { ShieldCheck, Users, Gavel, FileCheck, Info } from "lucide-react"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Publication Ethics", "Read the ethical standards for authors, reviewers, editors, and publishers at the Malawi Journal of Applied Sciences and Innovation.", "/policies/ethics")

export default function EthicsPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Governance"
                title="Publication Ethics"
                description="Standards of expected ethical behavior for all parties involved in the act of publishing."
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
                                        Policy at a Glance
                                    </h3>
                                    <ul className="space-y-4">
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span>Based on <strong>COPE</strong> Best Practice Guidelines.</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span>Mandatory originality check for all submissions.</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span>Strict confidentiality throughout peer review.</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span>Zero tolerance for authorship malpractice.</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="p-8 border border-gray-100">
                                    <h4 className="font-bold text-mubas-dark-blue mb-4 uppercase tracking-wider text-xs">Policy Details</h4>
                                    <div className="space-y-4 text-xs">
                                        <div className="flex justify-between border-b border-gray-50 pb-2">
                                            <span className="text-gray-400">Version</span>
                                            <span className="font-bold">v2.1</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-50 pb-2">
                                            <span className="text-gray-400">Effective Date</span>
                                            <span className="font-bold">Jan 2026</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Review Cycle</span>
                                            <span className="font-bold">Annual</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Detailed Content */}
                        <div className="lg:col-span-8 space-y-16">
                            <div className="prose prose-lg max-w-none text-gray-700">
                                <p className="text-xl leading-relaxed font-serif text-mubas-dark-blue/80 italic border-l-4 border-gray-100 pl-8 mb-12">
                                    "The Malawi Journal of Applied Sciences and Innovation (MJASI) follows the highest standards of publication ethics and takes all measures against publication malpractice. Our ethics policy is aligned with international scholarly standards."
                                </p>

                                <div className="grid gap-12">
                                    {/* Authors */}
                                    <section className="bg-white border border-gray-50 p-10 hover:shadow-xl transition-shadow duration-500">
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center">
                                                <Users className="h-8 w-8 text-mubas-dark-blue stroke-1" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter margin-0">Duties of Authors</h3>
                                                <div className="h-1 w-12 bg-mubas-gold mt-2" />
                                            </div>
                                        </div>
                                        <ul className="space-y-6 list-none pl-0">
                                            <li className="flex gap-4">
                                                <ShieldCheck className="h-5 w-5 text-mubas-gold shrink-0 mt-1" />
                                                <div>
                                                    <strong className="block text-mubas-dark-blue mb-1">Originality and Plagiarism</strong>
                                                    <p className="text-sm leading-relaxed">Authors should ensure that they have written entirely original works. Any work or words of others must be appropriately cited or quoted.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4">
                                                <ShieldCheck className="h-5 w-5 text-mubas-gold shrink-0 mt-1" />
                                                <div>
                                                    <strong className="block text-mubas-dark-blue mb-1">Multiple Publications</strong>
                                                    <p className="text-sm leading-relaxed">An author should not publish manuscripts describing essentially the same research in more than one journal.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4">
                                                <ShieldCheck className="h-5 w-5 text-mubas-gold shrink-0 mt-1" />
                                                <div>
                                                    <strong className="block text-mubas-dark-blue mb-1">Authorship Qualification</strong>
                                                    <p className="text-sm leading-relaxed">Authorship should be limited to those who have made a significant contribution to the conception, design, or interpretation of the study.</p>
                                                </div>
                                            </li>
                                        </ul>
                                    </section>

                                    {/* Editors */}
                                    <section className="bg-white border border-gray-50 p-10 hover:shadow-xl transition-shadow duration-500">
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center">
                                                <Gavel className="h-8 w-8 text-mubas-dark-blue stroke-1" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter margin-0">Duties of Editors</h3>
                                                <div className="h-1 w-12 bg-mubas-gold mt-2" />
                                            </div>
                                        </div>
                                        <ul className="space-y-6 list-none pl-0">
                                            <li className="flex gap-4">
                                                <ShieldCheck className="h-5 w-5 text-mubas-gold shrink-0 mt-1" />
                                                <div>
                                                    <strong className="block text-mubas-dark-blue mb-1">Fair Play & Objectivity</strong>
                                                    <p className="text-sm leading-relaxed">Editors evaluate manuscripts for intellectual content without regard to race, gender, religious belief, or political philosophy.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4">
                                                <ShieldCheck className="h-5 w-5 text-mubas-gold shrink-0 mt-1" />
                                                <div>
                                                    <strong className="block text-mubas-dark-blue mb-1">Confidentiality Protocol</strong>
                                                    <p className="text-sm leading-relaxed">The editor must not disclose any information about a submitted manuscript to anyone other than the corresponding author and reviewers.</p>
                                                </div>
                                            </li>
                                        </ul>
                                    </section>

                                    {/* Reviewers */}
                                    <section className="bg-white border border-gray-50 p-10 hover:shadow-xl transition-shadow duration-500">
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center">
                                                <FileCheck className="h-8 w-8 text-mubas-dark-blue stroke-1" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter margin-0">Duties of Reviewers</h3>
                                                <div className="h-1 w-12 bg-mubas-gold mt-2" />
                                            </div>
                                        </div>
                                        <ul className="space-y-6 list-none pl-0">
                                            <li className="flex gap-4">
                                                <ShieldCheck className="h-5 w-5 text-mubas-gold shrink-0 mt-1" />
                                                <div>
                                                    <strong className="block text-mubas-dark-blue mb-1">Contribution to Decision</strong>
                                                    <p className="text-sm leading-relaxed">Peer review assists the editor in making decisions and assists authors in improving their research quality.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4">
                                                <ShieldCheck className="h-5 w-5 text-mubas-gold shrink-0 mt-1" />
                                                <div>
                                                    <strong className="block text-mubas-dark-blue mb-1">Confidentiality of Review</strong>
                                                    <p className="text-sm leading-relaxed">Manuscripts received for review must be treated as confidential documents during and after the review process.</p>
                                                </div>
                                            </li>
                                        </ul>
                                    </section>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
