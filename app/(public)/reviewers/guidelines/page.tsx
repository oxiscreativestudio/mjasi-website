import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { BookOpen, ShieldCheck, Clock, FileCheck, CheckCircle2, AlertTriangle, Scale, Info } from "@/components/ui/icons"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Reviewer Guidelines", "Follow rigorous, constructive, and fair peer-review practices for the Malawi Journal of Applied Sciences and Innovation.", "/reviewers/guidelines")

export default function ReviewerGuidelinesPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="For Reviewers"
                title={<>Reviewer <span className="text-mubas-gold">Guidelines</span></>}
                description="Conducting a rigorous, constructive, and fair peer review process for the Malawi Journal of Applied Sciences and Innovation."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-12 gap-16">

                    {/* Sidebar navigation */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24 space-y-8">
                            <div className="bg-mubas-neutral p-8 border-l-4 border-mubas-gold">
                                <h3 className="text-xs font-bold text-mubas-dark-blue uppercase tracking-[0.3em] mb-6">At a Glance</h3>
                                <div className="space-y-6">
                                    <GlanceItem icon={<ShieldCheck className="h-4 w-4" />} label="Process" value="Peer Review" />
                                    <GlanceItem icon={<Clock className="h-4 w-4" />} label="Timeline" value="As agreed" />
                                    <GlanceItem icon={<FileCheck className="h-4 w-4" />} label="System" value="MJASI Portal" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4 mb-4">Quick Links</h3>
                                <SidebarLink href="#responsibilities" label="Core Responsibilities" />
                                <SidebarLink href="#criteria" label="Assessment Criteria" />
                                <SidebarLink href="#submission" label="Submitting Feedback" />
                                <SidebarLink href="/reviewers/ethics" label="Ethics & Confidentiality" isExternal />
                            </div>

                            <div className="p-8 bg-mubas-dark-blue text-white">
                                <p className="text-xs font-bold uppercase tracking-widest text-mubas-gold mb-3">Questions?</p>
                                <p className="text-sm text-gray-300 leading-tight mb-6">Contact the Editorial Office for technical support or procedural queries.</p>
                                <a href="mailto:mjasi@mubas.ac.mw" className="text-xs font-bold uppercase tracking-widest border-b border-mubas-gold pb-1 hover:text-mubas-gold transition-colors">Contact Editor</a>
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:col-span-8">
                        <div className="prose prose-md max-w-none text-gray-600 font-normal leading-relaxed">
                            <p className="text-lg text-mubas-dark-blue font-medium mb-12">
                                Peer review is the cornerstone of academic integrity. At MJASI, we rely on our reviewers&apos; expertise to ensure that every published article meets the highest standards of scholarship and practical relevance.
                            </p>

                            <section id="responsibilities" className="mb-20 scroll-mt-32">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center">
                                        <Scale className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tight m-0">Reviewer Responsibilities</h2>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-8">
                                    <ResponsibilityCard
                                        icon={<ShieldCheck className="h-8 w-8" />}
                                        title="Confidentiality"
                                        text="Treat all manuscripts as privileged documents. Do not share or discuss them outside the review portal."
                                    />
                                    <ResponsibilityCard
                                        icon={<CheckCircle2 className="h-8 w-8" />}
                                        title="Objectivity"
                                        text="Reviews must be objective. Personal criticism of the author is inappropriate; support your judgment with evidence."
                                    />
                                    <ResponsibilityCard
                                        icon={<Clock className="h-8 w-8" />}
                                        title="Timeliness"
                                        text="Agree on a realistic review deadline with the handling editor and notify them promptly if a delay arises."
                                    />
                                    <ResponsibilityCard
                                        icon={<AlertTriangle className="h-8 w-8" />}
                                        title="Conflicts of Interest"
                                        text="Declare any financial or professional conflicts that could bias your evaluation of the research."
                                    />
                                </div>
                            </section>

                            <section id="criteria" className="mb-20 scroll-mt-32">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center">
                                        <BookOpen className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tight m-0">Assessment Criteria</h2>
                                </div>
                                <div className="space-y-6">
                                    <CriteriaItem
                                        title="Originality & Significance"
                                        desc="Does the research contribute novel insights or significant value to an applied-science discipline within the journal's scope?"
                                    />
                                    <CriteriaItem
                                        title="Methodology & Rigor"
                                        desc="Is the research design appropriate? Are the methods robust, clearly explained, and correctly applied?"
                                    />
                                    <CriteriaItem
                                        title="Clarity & Logic"
                                        desc="Is the manuscript well-structured? Are the arguments logical and supported by the presented data?"
                                    />
                                    <CriteriaItem
                                        title="Literature & References"
                                        desc="Is the literature review comprehensive and up-to-date? Are all citations accurate and relevant?"
                                    />
                                </div>
                            </section>

                            <section id="submission" className="scroll-mt-32">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center">
                                        <FileCheck className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tight m-0">Submitting Feedback</h2>
                                </div>
                                <p>All reviews are submitted through our online portal. Your report should be structured as follows:</p>
                                <div className="bg-mubas-process-blue/10 p-8 border border-gray-100 my-8">
                                    <ul className="space-y-4 m-0 list-none p-0">
                                        <li className="flex gap-4">
                                            <div className="w-1.5 h-1.5 bg-mubas-gold mt-2 shrink-0" />
                                            <div>
                                                <span className="font-bold text-mubas-dark-blue uppercase tracking-widest text-xs block mb-1">Recommendation</span>
                                                <p className="m-0 text-sm">Select one: Accept, Minor Revision, Major Revision, or Reject.</p>
                                            </div>
                                        </li>
                                        <li className="flex gap-4">
                                            <div className="w-1.5 h-1.5 bg-mubas-gold mt-2 shrink-0" />
                                            <div>
                                                <span className="font-bold text-mubas-dark-blue uppercase tracking-widest text-xs block mb-1">Comments to Authors</span>
                                                <p className="m-0 text-sm">Provide constructive, detailed feedback that will help authors improve their work. Maintain anonymity.</p>
                                            </div>
                                        </li>
                                        <li className="flex gap-4">
                                            <div className="w-1.5 h-1.5 bg-mubas-gold mt-2 shrink-0" />
                                            <div>
                                                <span className="font-bold text-mubas-dark-blue uppercase tracking-widest text-xs block mb-1">Confidential Comments</span>
                                                <p className="m-0 text-sm">Private notes specifically for the Editorial Board, including any ethical concerns.</p>
                                            </div>
                                        </li>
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

function GlanceItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <div className="flex items-center gap-4">
            <div className="text-mubas-process-blue">{icon}</div>
            <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">{label}</span>
                <span className="text-sm font-bold text-mubas-dark-blue leading-none">{value}</span>
            </div>
        </div>
    )
}

function SidebarLink({ href, label, isExternal = false }: { href: string; label: string; isExternal?: boolean }) {
    const Component = isExternal ? 'a' : 'a'; // Simplified for this implementation
    return (
        <a
            href={href}
            className="block px-4 py-3 text-sm font-bold text-mubas-dark-blue border border-transparent hover:border-gray-100 hover:bg-gray-50 transition-all uppercase tracking-tight"
        >
            {label}
        </a>
    )
}

function ResponsibilityCard({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) {
    return (
        <div className="p-6 border border-gray-100 hover:shadow-xl transition-all group">
            <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center text-mubas-process-blue mb-4 group-hover:bg-mubas-dark-blue group-hover:text-white transition-colors">
                {icon}
            </div>
            <h4 className="font-bold text-mubas-dark-blue uppercase tracking-tight mb-2 m-0">{title}</h4>
            <p className="text-sm text-gray-500 m-0 leading-relaxed">{text}</p>
        </div>
    )
}

function CriteriaItem({ title, desc }: { title: string, desc: string }) {
    return (
        <div className="group border-b border-gray-100 pb-6 transition-all">
            <h4 className="text-lg font-bold text-mubas-dark-blue m-0 mb-2 group-hover:text-mubas-process-blue transition-colors">{title}</h4>
            <p className="text-sm text-gray-500 m-0 leading-relaxed">{desc}</p>
        </div>
    )
}
