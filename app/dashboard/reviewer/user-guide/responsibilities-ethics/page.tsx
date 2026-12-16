"use client"

import React from "react"
import { ArrowLeft, ArrowRight, ShieldCheck, Clock, Scale, AlertCircle } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

const BlueBullet = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-process-blue mr-3 shrink-0" />
)

export default function ReviewerResponsibilitiesPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">2. RESPONSIBILITIES & ETHICS</h2>

                <div className="space-y-12">
                    {/* 2.1 Manuscript Evaluation */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.1 MANUSCRIPT EVALUATION
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { title: "SCHOLARLY QUALITY", desc: "Assessing methodology, clarity, and theoretical framework.", icon: ShieldCheck },
                                { title: "ORIGINALITY", desc: "Evaluating the manuscript's contribution to existing literature.", icon: Scale },
                                { title: "ACTIONABLE FEEDBACK", desc: "Providing constructive, evidence-based recommendations.", icon: AlertCircle }
                            ].map((item, i) => (
                                <div key={i} className="p-8 bg-gradient-to-b from-mubas-dark-blue/5 to-white transition-all border border-transparent hover:border-mubas-gold/30">
                                    <item.icon className="w-8 h-8 text-mubas-process-blue mb-4 stroke-1" />
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase">{item.title}</h4>
                                    <p className="text-sm font-medium text-gray-400 leading-relaxed m-0">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 2.2 Timely Submission */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.2 TIMELY REVIEW SUBMISSION
                        </h3>
                        <div className="bg-gradient-to-r from-mubas-gold/10 to-transparent p-8 border-l-4 border-mubas-gold">
                            <ul className="space-y-3 list-none p-0 m-0">
                                {[
                                    "Accept or decline review invitations promptly upon receipt",
                                    "Submit reviews within the agreed timeframe to ensure publication speed",
                                    "Request extensions early if unforeseen delays occur"
                                ].map((step, i) => (
                                    <li key={i} className="flex items-center text-sm font-bold text-mubas-dark-blue/80 uppercase">
                                        <Clock className="w-4 h-4 mr-4 text-mubas-process-blue" />
                                        {step}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* 2.3 Ethical Conduct */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.3 ETHICAL CONDUCT & CONFLICTS
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-8 bg-mubas-dark-blue text-white group overflow-hidden relative">
                                <div className="absolute right-[-20px] bottom-[-20px] opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-0">
                                    <ShieldCheck className="w-32 h-32" />
                                </div>
                                <h4 className="text-xs font-bold text-mubas-gold mb-4 uppercase tracking-[0.2em]">CORE PRINCIPLES</h4>
                                <div className="space-y-4 relative z-10">
                                    {[
                                        "Declare any financial or institutional conflicts",
                                        "Maintain strict confidentiality of unpublished work",
                                        "Provide impartial, objective assessments"
                                    ].map((principle, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <span className="w-1.5 h-1.5 bg-mubas-gold shrink-0" />
                                            <span className="text-[11px] font-bold uppercase tracking-wider">{principle}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="p-8 border border-gray-100 bg-gray-50 flex flex-col justify-center">
                                <h4 className="text-xs font-bold text-mubas-dark-blue mb-4 uppercase tracking-[0.2em]">IDENTIFYING CONFLICTS</h4>
                                <p className="text-[11px] font-medium text-gray-500 uppercase leading-relaxed tracking-wider m-0">
                                    Conflicts include personal relationships with authors, financial interests in the research, or collaborative overlap. If impartially cannot be guaranteed, the review must be declined immediately.
                                </p>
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
                    <Link href="/dashboard/reviewer/user-guide/introduction">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Introduction
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/reviewer/user-guide/access-assignments">
                        Next: Access & Assignments
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
