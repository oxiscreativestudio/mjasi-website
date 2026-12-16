import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { ShieldCheck, Eye, Scale, AlertOctagon, Info, FileText, Lock, Users } from "@/components/ui/icons"

export const metadata: Metadata = {
    title: "Ethics & Confidentiality - Reviewers - MJASI",
    description: "Ethical standards and confidentiality requirements for peer reviewers of the Malawi Journal of Applied Sciences and Innovation.",
    alternates: { canonical: "/reviewers/ethics" },
}

export default function ReviewerEthicsPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="For Reviewers"
                title={<>Ethics & <span className="text-mubas-gold">Confidentiality</span></>}
                description="Our commitment to maintaining the highest ethical standards in the peer review process."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-12 gap-16">

                    {/* Sidebar navigation */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24 space-y-8">
                            <div className="bg-mubas-dark-blue p-8 border-l-4 border-mubas-gold overflow-hidden relative group">
                                <ShieldCheck className="absolute -bottom-4 -right-4 h-24 w-24 text-white/5 group-hover:scale-110 transition-transform duration-500" />
                                <h3 className="text-xs font-bold text-mubas-gold uppercase tracking-[0.3em] mb-4 relative z-10">Ethical Pillar</h3>
                                <p className="text-sm text-gray-300 leading-relaxed font-normal relative z-10">
                                    MJASI follows the COPE (Committee on Publication Ethics) guidelines for peer reviewers.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4 mb-4">On This Page</h3>
                                <SidebarLink href="#confidentiality" label="Data Confidentiality" />
                                <SidebarLink href="#objectivity" label="Objective Merit" />
                                <SidebarLink href="#conflicts" label="Conflicts of Interest" />
                                <SidebarLink href="#integrity" label="Research Integrity" />
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:col-span-8">
                        <div className="prose prose-md max-w-none text-gray-600 font-normal leading-relaxed">
                            <p className="text-lg text-mubas-dark-blue font-medium mb-12">
                                Peer reviewers play a vital role in ensuring the integrity of the scholarly record. The Malawi Journal of Applied Sciences and Innovation expects all reviewers to adhere to these ethical principles to maintain public and academic trust.
                            </p>

                            <section id="confidentiality" className="mb-20 scroll-mt-32">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center">
                                        <Lock className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tight m-0">1. Data Confidentiality</h2>
                                </div>
                                <p>
                                    Reviewers must treat manuscripts and the information they contain as strictly confidential. This includes:
                                </p>
                                <ul className="list-none p-0 space-y-4">
                                    <li className="flex gap-4">
                                        <div className="w-1.5 h-1.5 bg-mubas-gold mt-2 shrink-0" />
                                        <span>Manuscripts should not be shared with anybody else without prior permission from the Editor.</span>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-1.5 h-1.5 bg-mubas-gold mt-2 shrink-0" />
                                        <span>Information or ideas obtained through peer review must not be used for personal advantage.</span>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-1.5 h-1.5 bg-mubas-gold mt-2 shrink-0" />
                                        <span>Unpublished materials disclosed in a manuscript must not be used in a reviewer's own research.</span>
                                    </li>
                                </ul>
                            </section>

                            <section id="objectivity" className="mb-20 scroll-mt-32">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center">
                                        <Eye className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tight m-0">2. Objectivity & Fair Play</h2>
                                </div>
                                <p>
                                    Reviews must be conducted objectively. Personal bias or background should not influence the evaluation:
                                </p>
                                <div className="grid sm:grid-cols-2 gap-8 my-8">
                                    <div className="p-6 bg-gray-50 border border-gray-100">
                                        <h4 className="font-bold text-mubas-dark-blue uppercase tracking-tight mb-3">Professional Tone</h4>
                                        <p className="text-sm m-0">Constructive feedback is mandatory. Hostile, inflammatory, or derogatory comments are strictly prohibited.</p>
                                    </div>
                                    <div className="p-6 bg-gray-50 border border-gray-100">
                                        <h4 className="font-bold text-mubas-dark-blue uppercase tracking-tight mb-3">Evidentiary Basis</h4>
                                        <p className="text-sm m-0">All criticisms and recommendations must be supported by evidence and references to the text.</p>
                                    </div>
                                </div>
                            </section>

                            <section id="conflicts" className="mb-20 scroll-mt-32">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center">
                                        <Users className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tight m-0">3. Conflict of Interest</h2>
                                </div>
                                <p>
                                    Reviewers must disclose any potential conflicts of interest to the Editor. You should recuse yourself from the review if:
                                </p>
                                <ul className="space-y-4">
                                    <li>You have a recent or current collaboration with any of the authors.</li>
                                    <li>You stand to benefit financially from the publication or rejection of the manuscript.</li>
                                    <li>You have a personal or professional relationship that could bias your judgment.</li>
                                </ul>
                            </section>

                            <section id="integrity" className="scroll-mt-32">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center">
                                        <AlertOctagon className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tight m-0">4. Research Integrity</h2>
                                </div>
                                <p>
                                    Reviewers should be alert to potential ethical issues in the manuscript and bring them to the attention of the Editor:
                                </p>
                                <div className="bg-red-50 p-8 border-l-4 border-red-500 my-8">
                                    <h4 className="text-red-800 font-bold uppercase tracking-widest text-xs mb-4">Mandatory Alerts:</h4>
                                    <ul className="text-red-700 space-y-2 m-0 text-sm">
                                        <li>Suspected plagiarism or duplicate publication.</li>
                                        <li>Potential data fabrication or falsification.</li>
                                        <li>Unethical research practices or lack of informed consent.</li>
                                        <li>Overlap with published work without proper attribution.</li>
                                    </ul>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

/* --- Helper Components --- */

function SidebarLink({ href, label }: { href: string; label: string }) {
    return (
        <a
            href={href}
            className="block px-4 py-3 text-sm font-bold text-mubas-dark-blue border border-transparent hover:border-gray-100 hover:bg-gray-50 transition-all uppercase tracking-tight"
        >
            {label}
        </a>
    )
}
