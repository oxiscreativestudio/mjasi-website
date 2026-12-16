"use client"

import React from "react"
import { ArrowLeft, ArrowRight, Key, Mail, CheckCircle, XCircle, Download } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ReviewerAccessPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">3. ACCESS & ASSIGNMENTS</h2>

                <div className="space-y-12">
                    {/* 3.1 Review Invitation */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.1 REVIEW INVITATIONS
                        </h3>
                        <div className="flex flex-col md:flex-row gap-8 items-start bg-gradient-to-b from-mubas-dark-blue/5 to-white p-8 border border-gray-100">
                            <div className="p-4 bg-mubas-dark-blue text-mubas-gold shrink-0">
                                <Mail className="w-8 h-8 stroke-1" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed mb-4">
                                    Review invitations are sent via email and also appear in your system dashboard. Each invitation contains the manuscript title, abstract, and the required deadline for completion.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-white p-6 border-l-2 border-mubas-gold">
                                        <h4 className="text-xs font-bold text-mubas-dark-blue mb-2 uppercase">EMAIL INVITATION</h4>
                                        <p className="text-[11px] font-medium text-gray-400 m-0 uppercase tracking-wider">DIRECT LINK TO MANUSCRIPT SUMMARY</p>
                                    </div>
                                    <div className="bg-white p-6 border-l-2 border-mubas-process-blue">
                                        <h4 className="text-xs font-bold text-mubas-dark-blue mb-2 uppercase">DASHBOARD ALERT</h4>
                                        <p className="text-[11px] font-medium text-gray-400 m-0 uppercase tracking-wider">VIEW IN 'PENDING INVITATIONS'</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3.2 Accepting or Declining */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.2 ACCEPTING OR DECLINING
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-8 border border-green-100 bg-green-50/50">
                                <div className="flex items-center gap-3 mb-4">
                                    <CheckCircle className="w-6 h-6 text-green-600" />
                                    <h4 className="text-sm font-bold text-mubas-dark-blue uppercase">WHY ACCEPT?</h4>
                                </div>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">
                                    Accept if the topic is within your expertise and you can realistically meet the deadline.
                                </p>
                            </div>
                            <div className="p-8 border border-red-100 bg-red-50/50">
                                <div className="flex items-center gap-3 mb-4">
                                    <XCircle className="w-6 h-6 text-red-600" />
                                    <h4 className="text-sm font-bold text-mubas-dark-blue uppercase">WHY DECLINE?</h4>
                                </div>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">
                                    Decline promptly if you have a conflict of interest or are unavailable. Provide a brief reason for the editor.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* 3.3 Accessing Files */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.3 ACCESSING MANUSCRIPT FILES
                        </h3>
                        <div className="bg-mubas-dark-blue p-10 flex flex-col md:flex-row gap-10 items-start">
                            <div className="p-4 bg-mubas-gold text-mubas-dark-blue shrink-0">
                                <Download className="w-6 h-6" />
                            </div>
                            <div className="max-w-xl">
                                <h4 className="text-base font-bold text-white mb-3 uppercase">SYSTEM PROCEDURES</h4>
                                <ol className="space-y-4 m-0 p-0 list-none font-bold text-sm text-white/70 uppercase">
                                    {[
                                        "LOG IN AND NAVIGATE TO 'MY REVIEWS'",
                                        "SELECT THE ACCEPTED MANUSCRIPT",
                                        "GO TO THE 'FILES' SECTION",
                                        "DOWNLOAD THE MANUSCRIPT (BLINDED) AND SUPPLEMENTARY MATERIALS"
                                    ].map((step, i) => (
                                        <li key={i} className="flex gap-4">
                                            <span className="text-mubas-gold shrink-0">0{i + 1}.</span>
                                            <span className="leading-relaxed tracking-tight">{step}</span>
                                        </li>
                                    ))}
                                </ol>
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
                    <Link href="/dashboard/reviewer/user-guide/responsibilities-ethics">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Responsibilities & Ethics
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/reviewer/user-guide/review-process">
                        Next: The Review Process
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
