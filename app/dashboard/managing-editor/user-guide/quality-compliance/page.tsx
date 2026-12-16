"use client"

import React from "react"
import { ArrowLeft, ArrowRight, ShieldCheck, FileCheck, Gavel, AlertTriangle } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ManagingEditorQualityPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">5. QUALITY CONTROL & COMPLIANCE</h2>

                <div className="space-y-12">
                    {/* 5.1 Accuracy & Consistency */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.1 ACCURACY & CONSISTENCY
                        </h3>
                        <div className="p-10 bg-gradient-to-b from-mubas-dark-blue/5 to-white border border-gray-100">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div>
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-4 uppercase flex items-center gap-2">
                                        <FileCheck className="w-4 h-4 text-mubas-process-blue" />
                                        METADATA PURITY
                                    </h4>
                                    <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">
                                        The Managing Editor ensures every article published has precise author names, affiliations, and ORCIDs. One error in metadata affects indexing and searchability for years.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-4 uppercase flex items-center gap-2">
                                        <ShieldCheck className="w-4 h-4 text-mubas-process-blue" />
                                        STRUCTURAL INTEGRITY
                                    </h4>
                                    <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">
                                        Verify issue composition, ensuring correct article sequence, page numbering, and volume/issue correspondence.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 5.2 Policy Adherence */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.2 POLICY ADHERENCE
                        </h3>
                        <div className="bg-mubas-dark-blue p-8 flex items-start gap-8">
                            <div className="w-1.5 h-1.5 bg-mubas-gold mt-1.5 shrink-0" />
                            <p className="text-sm font-bold text-white uppercase leading-relaxed m-0">
                                THE MANAGING EDITOR IS THE GUARDIAN OF THE JOURNAL'S OPERATIONAL POLICIES. ANY DEVIATION FROM STANDARD WORKFLOWS MUST BE DOCUMENTED AND ESCALATED TO THE CHIEF EDITOR.
                            </p>
                        </div>
                    </section>

                    {/* 5.3 Escalation Triggers */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.3 ESCALATION & COMPLIANCE
                        </h3>
                        <div className="overflow-hidden border border-gray-100">
                            <div className="bg-mubas-neutral px-10 py-5 border-b border-gray-100">
                                <h4 className="text-base font-bold text-mubas-dark-blue uppercase flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-red-500" />
                                    <span className="mt-0.5">CRITICAL TRIGGERS</span>
                                </h4>
                            </div>
                            <div className="bg-white">
                                {[
                                    "IDENTIFIED PLAGIARISM OR RESEARCH MISCONDUCT",
                                    "CONCERNS REGARDING THE PEER REVIEW INTEGRITY",
                                    "LEGAL DISPUTES OR WITHDRAWAL REQUESTS",
                                    "SIGNIFICANT PRODUCTION OR DEPLOYMENT BOTTLE-NECKS"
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
                    <Link href="/dashboard/managing-editor/user-guide/publishing-communication">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Publishing & Communications
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/managing-editor/user-guide/best-practices">
                        Next: Best Practices
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
