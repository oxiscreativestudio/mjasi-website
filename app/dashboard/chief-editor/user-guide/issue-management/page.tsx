"use client"

import React from "react"
import { ArrowLeft, ArrowRight, Layout, Plus, Link2, Send } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ChiefEditorIssueManagementPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">4. ISSUE MANAGEMENT & PUBLICATION</h2>

                <div className="space-y-8">
                    {/* 4.1 Creating an Issue */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            4.1 CREATING AN ISSUE
                        </h3>
                        <div className="bg-mubas-neutral/10 p-10 flex flex-col md:flex-row gap-10 items-start">
                            <div className="p-4 bg-mubas-gold text-mubas-dark-blue shrink-0">
                                <Plus className="w-6 h-6" />
                            </div>
                            <div className="max-w-xl">
                                <h4 className="text-base font-bold text-mubas-dark-blue mb-3 uppercase">PROCEDURAL STEPS</h4>
                                <ul className="space-y-4 m-0 p-0 list-none">
                                    {[
                                        "Navigate to the ISSUES panel in your dashboard",
                                        "Select CREATE ISSUE to initialize a new publication container",
                                        "Define the issue TITLE, VOLUME, and target PUBLICATION DATE"
                                    ].map((step, i) => (
                                        <li key={i} className="text-sm text-gray-500 flex items-center gap-3">
                                            <span className="text-mubas-process-blue shrink-0">▪</span>
                                            {step}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* 4.2 Issue Assembly */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            4.2 ISSUE ASSEMBLY
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-gradient-to-b from-mubas-dark-blue/5 to-white p-8 hover:bg-mubas-neutral/5 transition-colors">
                                <Link2 className="w-12 h-12 stroke-1 text-mubas-process-blue mb-4" />
                                <h4 className="text-base font-bold text-mubas-dark-blue mb-2 uppercase">CONTENT SELECTION</h4>
                                <p className="text-sm font-medium text-gray-400 leading-relaxed">
                                    Only manuscripts that have received final approval and passed through the production queue are available for assembly.
                                </p>
                            </div>
                            <div className="bg-gradient-to-b from-mubas-dark-blue/5 to-white p-8 hover:bg-mubas-neutral/5 transition-colors">
                                <Layout className="w-12 h-12 stroke-1 text-mubas-process-blue mb-4" />
                                <h4 className="text-base font-bold text-mubas-dark-blue mb-2 uppercase">METADATA VERIFICATION</h4>
                                <p className="text-sm font-medium text-gray-400 leading-relaxed">
                                    Verify the order of articles, author metadata, and abstracts before finalizing the issue structure.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* 4.3 Publishing */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            4.3 PUBLISHING AN ISSUE
                        </h3>
                        <div className="bg-mubas-dark-blue p-12 text-white relative overflow-hidden">
                            <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-white/10 rounded-full blur-3xl" />
                            <div className="relative z-10 flex flex-col items-center text-center">
                                <Send className="w-8 h-8 text-mubas-gold mb-6" />
                                <h4 className="text-2xl font-bold uppercase mb-4">FINAL RELEASE</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-3xl">
                                    {[
                                        { label: "REVIEW", desc: "FINAL CONTENT AUDIT" },
                                        { label: "CONFIRM", desc: "READY TO DEPLOY" },
                                        { label: "PUBLISH", desc: "SYSTEM BROADCAST" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex flex-col items-center">
                                            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-sm font-bold mb-2">{i + 1}</div>
                                            <span className="text-base font-bold uppercase tracking-widest mb-1">{item.label}</span>
                                            <span className="text-sm font-medium text-white/60 uppercase">{item.desc}</span>
                                        </div>
                                    ))}
                                </div>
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
                    <Link href="/dashboard/chief-editor/user-guide/editorial-workflow">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Editorial Workflow
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/chief-editor/user-guide/ethics-governance">
                        Next: Ethics & Governance
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
