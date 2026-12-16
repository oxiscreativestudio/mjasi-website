"use client"

import React from "react"
import { ArrowLeft, ArrowRight, ChevronRight, CheckCircle2, FileEdit, ShieldAlert, XCircle } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-[#edd899] mr-3" />
)

const BlueBullet = () => (
    <span className="inline-block w-1.5 h-1.5 bg-[#1782c5] mr-2 shrink-0" />
)

export default function ManuscriptWorkflowPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-12 uppercase tracking-tight">3. MANUSCRIPT LIFECYCLE & WORKFLOW</h2>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.1 OVERVIEW OF LIFE CYCLE
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { phase: "01", title: "SUBMISSION RECEIPT", desc: "Manuscripts are assigned to AEs by the Chief Editor based on subject expertise.", bg: "bg-gradient-to-b from-mubas-process-blue/10 to-white", accent: "text-mubas-process-blue", btn: "bg-[#1782c5]" },
                                { phase: "02", title: "EDITORIAL TRIAGE", desc: "Initial screening for relevance, scope, and basic quality. Flag unsuitable manuscripts early.", bg: "bg-gradient-to-b from-mubas-gold/20 to-white", accent: "text-mubas-process-blue", btn: "bg-[#edd899]" },
                                { phase: "03", title: "PEER REVIEW MANAGEMENT", desc: "Selection of appropriate reviewers and monitoring their progress.", bg: "bg-gradient-to-b from-mubas-dark-blue/10 to-white", accent: "text-mubas-process-blue", btn: "bg-mubas-dark-blue" },
                                { phase: "04", title: "RECOMMENDATION", desc: "Evaluate reports and submit an informed recommendation to the Chief Editor.", bg: "bg-gradient-to-b from-mubas-black/5 to-white", accent: "text-mubas-process-blue", btn: "bg-bold" }
                            ].map((step, i) => (
                                <div key={i} className={`${step.bg} p-8 relative flex flex-col min-h-[160px]`}>
                                    <div className={`text-xs font-bold mb-1 uppercase tracking-[0.2em] ${step.accent}`}>PHASE {step.phase}</div>
                                    <h4 className="text-base font-bold text-mubas-dark-blue mb-2 uppercase tracking-tight">{step.title}</h4>
                                    <p className="text-xs font-medium text-gray-500 leading-relaxed pr-8">{step.desc}</p>

                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.2 MANAGING REVIEWER SELECTION
                        </h3>
                        <div className="space-y-0">
                            <div className="bg-mubas-gold p-5">
                                <h4 className="text-sm font-bold text-mubas-dark-blue uppercase">PROCEDURAL STEPS</h4>
                            </div>
                            <div className="bg-white border-x border-b border-gray-100 px-10 py-6 space-y-6">
                                {[
                                    "OPEN THE MANUSCRIPT DETAILS PAGE",
                                    "CLICK ASSIGN REVIEWERS",
                                    "SELECT SUITABLE REVIEWERS FROM THE DATABASE",
                                    "SET A REALISTIC REVIEW DUE DATE",
                                    "SEND THE FORMAL INVITATION"
                                ].map((step, i) => (
                                    <div key={i} className="flex items-center gap-4 text-xs font-bold text-mubas-dark-blue/70 uppercase">
                                        <ArrowRight className="w-4 h-4 text-[#1782c5]" />
                                        {step}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <p className="mt-8 flex items-center text-sm text-mubas-dark-blue">
                            <BlueBullet />
                            Note: Final publication decisions are usually made by the Chief Editor unless delegated.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.3 MAKING A RECOMMENDATION
                        </h3>
                        <p className="text-sm font-medium text-gray-500 mb-8 leading-relaxed max-w-3xl">
                            Once all reviews are received, you must synthesize the feedback and provide a clear path forward for the Chief Editor.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-12">
                            {[
                                { text: "ACCEPT", icon: CheckCircle2, bg: "bg-gradient-to-r from-[#10b981]/10 to-white", iconCol: "text-[#10b981]", textCol: "text-mubas-dark-blue" },
                                { text: "MINOR REVISION", icon: FileEdit, bg: "bg-gradient-to-r from-[#8b5cf6]/20 to-white", iconCol: "text-[#8b5cf6]", textCol: "text-mubas-dark-blue" },
                                { text: "MAJOR REVISION", icon: ShieldAlert, bg: "bg-gradient-to-r from-[#3b82f6]/10 to-white", iconCol: "text-[#3b82f6]", textCol: "text-mubas-dark-blue" },
                                { text: "REJECT", icon: XCircle, bg: "bg-gradient-to-r from-[#ef4444]/5 to-white", iconCol: "text-[#ef4444]", textCol: "text-mubas-dark-blue" }
                            ].map((rec) => (
                                <div key={rec.text} className={`${rec.bg} py-4 flex items-center justify-center gap-3 transition-opacity hover:opacity-80`}>
                                    <rec.icon className={`w-4 h-4 ${rec.iconCol}`} />
                                    <span className={`text-sm font-bold uppercase ${rec.textCol}`}>{rec.text}</span>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-0">
                            <div className="bg-mubas-dark-blue p-4 flex items-center gap-3">
                                <div className="w-1.5 h-1.5 bg-mubas-gold" />
                                <h4 className="text-sm font-bold text-white uppercase">WRITING EFFECTIVE COMMENTS</h4>
                            </div>
                            <div className="bg-mubas-neutral border-x border-b border-gray-100 px-10 py-6 space-y-8">
                                {[
                                    "SUMMARIZE THE REVIEWER CONSENSUS CLEARLY",
                                    "HIGHLIGHT MAJOR STRENGTHS AND CRITICAL WEAKNESSES",
                                    "PROVIDE CLEAR JUSTIFICATION FOR YOUR SPECIFIC RECOMMENDATION"
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6 text-sm font-bold uppercase text-mubas-dark-blue/80">
                                        <span className="w-6 h-6 flex items-center justify-center bg-mubas-dark-blue text-white text-[9px] shrink-0">
                                            {i + 1}
                                        </span>
                                        <span className="mt-1">{item}</span>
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
                    <Link href="/dashboard/associate-editor/user-guide/roles-responsibilities">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Responsibilities & Access
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/associate-editor/user-guide/ethics-conduct">
                        Next: Ethics & Conduct
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
