"use client"

import React from "react"
import { ArrowLeft, ArrowRight, Eye, Edit3, ClipboardList, Award, FileText } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function AuthorManagementPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">4. MANAGING & DECISIONS</h2>

                <div className="space-y-12">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.1 TRACKING SUBMISSION STATUS
                        </h3>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-4xl mb-8">
                            Authors can monitor the journey of their manuscripts from the initial submission to the final publication decision through the "My Submissions" dashboard.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="p-8 border border-gray-100 flex flex-col gap-4">
                                <Eye className="w-8 h-8 text-mubas-process-blue stroke-1" />
                                <h4 className="text-base font-bold text-mubas-dark-blue uppercase tracking-tight">MONITORING PROGRESS</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Click on any manuscript in your history to view its detailed record, current status badge, and assigned editor (if public).
                                </p>
                            </div>
                            <div className="p-8 border border-gray-100 flex flex-col gap-4">
                                <Edit3 className="w-8 h-8 text-mubas-gold stroke-1" />
                                <h4 className="text-base font-bold text-mubas-dark-blue uppercase tracking-tight">EDITING SUBMISSIONS</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Editing is typically allowed immediately after submission. Once peer review begins, the option is disabled unless revisions are requested by an editor.
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 border border-gray-100">
                            <div className="bg-gray-50 p-4 border-b border-gray-100">
                                <h4 className="text-sm font-bold text-mubas-dark-blue uppercase tracking-widest text-center">COMMON STATUS STAGES</h4>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                                {[
                                    { label: "SUBMITTED", desc: "Initial entry into the system; awaiting editorial assignment." },
                                    { label: "UNDER REVIEW", desc: "Manuscript is being evaluated by independent subject experts." },
                                    { label: "REVISION REQUESTED", desc: "Editors have requested specific changes before reconsideration." }
                                ].map((status, i) => (
                                    <div key={i} className="p-6 text-center">
                                        <div className="inline-block px-3 py-1 bg-gray-900 text-white text-[10px] font-bold mb-3 tracking-widest">{status.label}</div>
                                        <p className="text-xs font-medium text-gray-500 leading-relaxed m-0">{status.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.2 EDITORIAL DECISIONS & REPORTS
                        </h3>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-4xl mb-8">
                            Upon completion of the review process, you will receive a formal editorial decision. All reports and comments are stored within the submission history.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                            <div className="space-y-4">
                                <h4 className="text-sm font-bold text-mubas-dark-blue/40 uppercase mb-4 tracking-[0.1em] flex items-center gap-2">
                                    <Award className="w-4 h-4" />
                                    VIEWING OUTCOMES
                                </h4>
                                <ul className="space-y-4 list-none p-0 m-0">
                                    {[
                                        "Automated Email Notifications",
                                        "Decision Badge in 'My Submissions'",
                                        "Detailed Editorial Feedback Section"
                                    ].map((text, i) => (
                                        <li key={i} className="flex items-start gap-4">
                                            <span className="text-mubas-gold font-bold">▪</span>
                                            <span className="text-sm font-medium text-gray-500">{text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="space-y-4">
                                <h4 className="text-sm font-bold text-mubas-dark-blue/40 uppercase mb-4 tracking-[0.1em] flex items-center gap-2">
                                    <FileText className="w-4 h-4" />
                                    ACCESSING REPORTS
                                </h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Reviewer comments are provided as anonymized summaries or PDF attachments. Use these to guide your revisions and improve the scholarly quality of your work.
                                </p>
                            </div>
                        </div>

                        <div className="mt-12 p-10 bg-gradient-to-br from-mubas-dark-blue to-[#2a2665] text-white overflow-hidden relative group">
                            <div className="absolute right-[-20px] top-[-20px] opacity-[0.05] pointer-events-none transition-transform duration-1000 group-hover:scale-110">
                                <Award className="w-48 h-48 stroke-[0.1]" />
                            </div>
                            <h4 className="text-base font-bold text-mubas-gold mb-6 uppercase tracking-wide">DECISION CLASSIFICATIONS</h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {[
                                    { label: "ACCEPT", desc: "Ready for publication as is." },
                                    { label: "MINOR REV", desc: "Small technical changes needed." },
                                    { label: "MAJOR REV", desc: "Substantial scientific rework." },
                                    { label: "REJECT", desc: "Not suitable for the journal." }
                                ].map((type, i) => (
                                    <div key={i} className="h-full">
                                        <p className="text-sm font-bold mb-2">{type.label}</p>
                                        <p className="text-xs text-white/60 leading-tight m-0">{type.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            <div className="mt-8 pt-8 flex justify-between items-center">
                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/author/user-guide/submission">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Submitting a Manuscript
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/author/user-guide/revisions">
                        Next: Responding to Revisions
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
