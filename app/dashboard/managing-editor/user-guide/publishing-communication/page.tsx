"use client"

import React from "react"
import { ArrowLeft, ArrowRight, Layout, Link2, Send, CheckSquare, Megaphone, FileCheck } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ManagingEditorPublishingPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">4. PUBLISHING & COMMUNICATIONS</h2>

                <div className="space-y-8">
                    {/* 4.1 Issue Preparation */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.1 PREPARING ISSUE CONTENTS
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { title: "CONFIRM ACCEPTANCE", desc: "Ensure all articles in the issue have a final 'Accept' decision.", icon: CheckSquare },
                                { title: "METADATA AUDIT", desc: "Verify author details, affiliations, and formatting styles.", icon: FileCheck },
                                { title: "ORDERING", desc: "Organize the sequence of articles within the issue container.", icon: Layout }
                            ].map((item, i) => (
                                <div key={i} className="p-6 bg-gradient-to-b from-mubas-process-blue/5 to-white transition-all">
                                    <item.icon className="w-8 h-8 text-mubas-process-blue mb-4 stroke-1" />
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase">{item.title}</h4>
                                    <p className="text-sm font-medium text-gray-500 leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 4.2 Production Coordination */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.2 PRODUCTION COORDINATION
                        </h3>
                        <div className="bg-gradient-to-r from-mubas-gold/10 to-transparent p-8 border-l-4 border-mubas-gold">
                            <p className="text-sm font-medium text-gray-600 leading-relaxed m-0">
                                The Managing Editor manages the handover to production, coordinating copyediting and proofreading stages. This includes ensuring final author approval of galleys before publication.
                            </p>
                        </div>
                    </section>

                    {/* 4.3 Publication Steps */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.3 PUBLISHING AN ISSUE
                        </h3>
                        <div className="bg-mubas-dark-blue p-10 flex flex-col md:flex-row gap-10 items-start">
                            <div className="p-4 bg-mubas-gold text-mubas-dark-blue shrink-0">
                                <Send className="w-6 h-6" />
                            </div>
                            <div className="max-w-xl">
                                <h4 className="text-base font-bold text-white mb-3 uppercase">SYSTEM PROCEDURES</h4>
                                <ul className="space-y-4 m-0 p-0 list-none">
                                    {[
                                        "Navigate to ISSUES and select the target issue",
                                        "Perform a final 'Ready to Publish' audit",
                                        "Click PUBLISH to deploy the issue to the public site",
                                        "Generate and send notification announcements to stakeholders"
                                    ].map((step, i) => (
                                        <li key={i} className="text-sm text-white/70 flex items-center gap-3">
                                            <span className="text-mubas-gold shrink-0">▪</span>
                                            {step}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* 4.4 Announcements */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.4 ANNOUNCING PUBLICATIONS
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-gradient-to-b from-mubas-dark-blue/5 to-white p-8 hover:bg-mubas-neutral/5 transition-colors">
                                <Megaphone className="w-12 h-12 stroke-1 text-mubas-process-blue mb-4" />
                                <h4 className="text-base font-bold text-mubas-dark-blue mb-2 uppercase">NEWS UPDATES</h4>
                                <p className="text-sm font-medium text-gray-400 leading-relaxed">
                                    Use the NEWS module to publish an announcement highlighting the new issue and featured articles.
                                </p>
                            </div>
                            <div className="bg-gradient-to-b from-mubas-dark-blue/5 to-white p-8 hover:bg-mubas-neutral/5 transition-colors">
                                <Link2 className="w-12 h-12 stroke-1 text-mubas-process-blue mb-4" />
                                <h4 className="text-base font-bold text-mubas-dark-blue mb-2 uppercase">STAKEHOLDER LINKS</h4>
                                <p className="text-sm font-medium text-gray-400 leading-relaxed">
                                    Distribute the issue DOI and persistent links to indexing partners and editorial boards.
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
                    <Link href="/dashboard/managing-editor/user-guide/workflows">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Workflows & Tracking
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/managing-editor/user-guide/quality-compliance">
                        Next: Quality & Compliance
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
