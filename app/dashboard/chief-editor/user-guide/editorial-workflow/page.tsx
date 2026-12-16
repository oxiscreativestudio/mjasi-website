"use client"

import React from "react"
import { ArrowLeft, ArrowRight, ArrowRightCircle, CheckCircle2, FileEdit, ShieldAlert, XCircle, Search, UserPlus, ClipboardCheck } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

const BlueBullet = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-process-blue mr-3 shrink-0" />
)

export default function ChiefEditorWorkflowPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">3. EDITORIAL WORKFLOW & DECISION MAKING</h2>

                <div className="space-y-8">
                    {/* 3.1 Screening Submissions */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            3.1 SCREENING NEW SUBMISSIONS
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { title: "SCOPE CHECK", desc: "Review abstract and keywords for alignment with journal scope.", icon: Search },
                                { title: "ETHICAL AUDIT", desc: "Check for ethical compliance and potential red flags.", icon: ShieldAlert },
                                { title: "EARLY DECISION", desc: "Decide whether to proceed, assign, or desk reject.", icon: CheckCircle2 }
                            ].map((item, i) => (
                                <div key={i} className="p-6 bg-gradient-to-b from-mubas-process-blue/5 to-white hover:border-mubas-gold transition-all">
                                    <item.icon className="w-8 h-8 text-mubas-process-blue mb-4 stroke-1" />
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase">{item.title}</h4>
                                    <p className="text-sm font-medium text-gray-500 leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 3.2 Assignment of Editors */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            3.2 ASSIGNING HANDLING EDITORS
                        </h3>
                        <div className="bg-white rounded-none overflow-hidden">
                            <div className="bg-gradient-to-b from-mubas-dark-blue/5 to-white p-8 space-y-8">
                                <div className="space-y-4">
                                    {[
                                        "Open the manuscript record",
                                        "Select ASSIGN EDITOR and choose an Associate or Managing Editor",
                                        "Match expertise to manuscript topic and balance workload",
                                        "Confirm assignment and notify the editor"
                                    ].map((step, i) => (
                                        <div key={i} className="flex gap-6 text-xs font-bold uppercase text-mubas-dark-blue/80">
                                            <span className="w-8 h-8 flex items-center justify-center bg-mubas-dark-blue text-white text-[10px] shrink-0">
                                                {i + 1}
                                            </span>
                                            <span className="mt-2 tracking-wider">{step}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3.3 Evaluation & Final Decisions */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            3.3 MAKING FINAL DECISIONS
                        </h3>
                        <p className="text-sm font-medium text-gray-500 mb-8 leading-relaxed max-w-3xl">
                            The Chief Editor reviews recommendations and reports to issue the final decision types used in the system:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-12">
                            {[
                                { text: "ACCEPT", icon: CheckCircle2, bg: "bg-gradient-to-r from-[#10b981]/10 to-white", iconCol: "text-[#10b981]" },
                                { text: "MINOR REVISION", icon: FileEdit, bg: "bg-gradient-to-r from-[#8b5cf6]/20 to-white", iconCol: "text-[#8b5cf6]" },
                                { text: "MAJOR REVISION", icon: ShieldAlert, bg: "bg-gradient-to-r from-[#3b82f6]/10 to-white", iconCol: "text-[#3b82f6]" },
                                { text: "REJECT", icon: XCircle, bg: "bg-gradient-to-r from-[#ef4444]/5 to-white", iconCol: "text-[#ef4444]" }
                            ].map((rec) => (
                                <div key={rec.text} className={`${rec.bg} py-4 flex flex-row items-center justify-center gap-3 transition-opacity hover:opacity-80`}>
                                    <rec.icon className={`w-5 h-5 ${rec.iconCol}`} />
                                    <span className="text-sm font-bold uppercase text-mubas-dark-blue">{rec.text}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-mubas-gold/10 border border-mubas-gold/20 p-8 space-y-4">
                            <div className="flex flex-row my-auto gap-3 mb-3">
                                <ClipboardCheck className="w-4 h-4 text-mubas-process-blue my-auto" />
                                <h4 className="text-base my-auto font-bold text-mubas-dark-blue uppercase flex items-center gap-2">
                                    FINAL APPROVAL STEPS
                                </h4>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                                {[
                                    "Navigate to REVIEWS -> EVALUATE",
                                    "Synthesize reviewer reports and editorial recommendations",
                                    "Record the final decision and add justification comments",
                                    "Notify the author via the system transmission panel"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 text-sm font-bold text-mubas-dark-blue/70 uppercase">
                                        <div className="w-4 h-4"><ArrowRightCircle className="w-4 h-4 text-mubas-process-blue" /></div>
                                        <span>{item}</span>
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
                    <Link href="/dashboard/chief-editor/user-guide/responsibilities-authority">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Responsibilities & Authority
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/chief-editor/user-guide/issue-management">
                        Next: Issue Management
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
