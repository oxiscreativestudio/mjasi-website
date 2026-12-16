"use client"

import React from "react"
import { ArrowLeft, ArrowRight, Gavel, UserCheck, AlertTriangle } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

const GoldMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3 shrink-0" />
)

export default function ChiefEditorEthicsGovernancePage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-12 uppercase tracking-tight">5. ETHICS, GOVERNANCE & COLLABORATION</h2>

                <div className="space-y-8">
                    {/* 5.1 Ethical Oversight */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            5.1 ETHICAL OVERSIGHT & COI
                        </h3>
                        <div className="p-10 bg-gradient-to-b from-mubas-dark-blue/5 to-white border border-gray-100">
                            <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
                                <div>
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-4 uppercase tracking-widest flex items-center gap-2">
                                        <Gavel className="w-4 h-4 text-mubas-process-blue" />
                                        RIGOROUS STANDARDS
                                    </h4>
                                    <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">
                                        As Chief Editor, you ensure compliance with research integrity standards, publication ethics, and institutional policies. DECLARE and manage all conflicts, reassigning manuscripts where personal or professional bias might exist.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-4 uppercase tracking-widest flex items-center gap-2">
                                        <UserCheck className="w-4 h-4 text-mubas-process-blue" />
                                        TRANSPARENCY
                                    </h4>
                                    <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">
                                        Maintain absolute transparency in decision-making and ensure all editors under your leadership adhere to the same high ethical bars.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 5.2 Collaboration */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            5.2 WORKING WITH MANAGING EDITORS
                        </h3>
                        <div className="bg-mubas-dark-blue p-8 flex items-start gap-8">
                            <div className="w-1.5 h-1.5 bg-mubas-gold mt-1.5 shrink-0" />
                            <p className="text-sm font-bold text-white uppercase leading-relaxed m-0">
                                THE CHIEF EDITOR COORDINATES CLOSELY WITH MANAGING EDITORS TO ALIGN EDITORIAL AND PRODUCTION WORKFLOWS, RESOLVE SCHEDULING ISSUES, AND ENSURE SMOOTH TRANSITIONS FROM ACCEPTANCE TO PUBLICATION.
                            </p>
                        </div>
                    </section>

                    {/* 5.3 Escalation */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            5.3 ESCALATION HANDLING
                        </h3>
                        <div className="overflow-hidden border border-gray-100">
                            <div className="bg-mubas-neutral px-10 py-5 border-b border-gray-100">
                                <h4 className="text-base font-bold text-mubas-dark-blue uppercase flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-red-500" />
                                    <span className="mt-0.5 font-bold">CRITICAL ESCALATION TRIGGERS</span>
                                </h4>
                            </div>
                            <div className="bg-white">
                                {[
                                    "ETHICAL VIOLATIONS OR PLAGIARISM ALLEGATIONS",
                                    "UNRESOLVED CONFLICTS OF INTEREST",
                                    "ALLEGATIONS OF REVIEWER OR AUTHOR MISCONDUCT",
                                    "FORMAL AUTHOR DISPUTES REGARDING FINAL DECISIONS"
                                ].map((item, i) => (
                                    <div key={i} className="px-10 py-5 border-b border-gray-100 last:border-0 flex items-center gap-6 group hover:bg-gray-50 transition-colors">
                                        <span className="w-1.5 h-1.5 bg-mubas-gold group-hover:scale-150 transition-transform" />
                                        <span className="text-sm font-bold text-mubas-dark-blue/70">{item}</span>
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
                    <Link href="/dashboard/chief-editor/user-guide/issue-management">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Issue Management
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/chief-editor/user-guide/best-practices">
                        Next: Best Practices
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
