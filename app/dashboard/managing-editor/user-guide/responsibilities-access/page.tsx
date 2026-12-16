"use client"

import React from "react"
import { ArrowLeft, ArrowRight, Shield, Activity, FileText, Send } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

const BlueBullet = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-process-blue mr-3 shrink-0" />
)

export default function ManagingEditorResponsibilitiesPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">2. CORE RESPONSIBILITIES & ACCESS</h2>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.1 EDITORIAL OPERATIONS MANAGEMENT
                        </h3>
                        <div className="bg-gradient-to-b from-mubas-gold/35 to-white p-8 space-y-4">
                            {[
                                "Monitoring manuscript progress across all editorial stages",
                                "Coordinating communication between editors, reviewers, and authors",
                                "Ensuring all deadlines are met across the peer review cycle"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-sm font-bold text-mubas-dark-blue/70 uppercase">
                                    <Shield className="w-4 h-4 text-mubas-process-blue" />
                                    <p className="mt-0.5 font-semibold leading-relaxed">{item}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.2 KEY OPERATIONAL DOMAINS
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    title: "PEER REVIEW",
                                    desc: "Tracking reviewer acceptance and completion, sending reminders.",
                                    icon: Activity
                                },
                                {
                                    title: "PRODUCTION",
                                    desc: "Preparing issue contents and coordinating copyediting/proofreading.",
                                    icon: FileText
                                },
                                {
                                    title: "COMMUNICATIONS",
                                    desc: "Primary operational contact for queries and announcements.",
                                    icon: Send
                                }
                            ].map((card, i) => (
                                <div key={i} className="p-8 bg-gradient-to-b from-mubas-dark-blue/5 to-white hover:bg-mubas-neutral/10 transition-colors">
                                    <card.icon className="w-8 h-8 stroke-1 text-mubas-process-blue mb-4" />
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase">{card.title}</h4>
                                    <p className="text-sm font-medium text-gray-400 leading-relaxed">{card.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3. SYSTEM PERMISSIONS & ACCESS
                        </h3>
                        <div className="overflow-hidden border border-gray-100">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-mubas-dark-blue">
                                    <tr>
                                        <th scope="col" className="px-10 py-5 text-left text-sm font-bold text-white uppercase tracking-[0.1em]">ACCESS RIGHT</th>
                                        <th scope="col" className="px-10 py-5 text-left text-sm font-bold text-white uppercase tracking-[0.1em]">DESCRIPTION</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {[
                                        { right: "MANUSCRIPT MGMT", desc: "View and manage all manuscripts in the system." },
                                        { right: "ISSUE MANAGEMENT", desc: "Manage and publish journal issues." },
                                        { right: "ADMIN PANEL", desc: "Access administrative settings and records." },
                                        { right: "NOTIFICATIONS", desc: "Manage news and public announcements." }
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-10 py-5 text-sm font-bold text-mubas-dark-blue uppercase leading-tight">{row.right}</td>
                                            <td className="px-10 py-5 text-sm font-medium text-gray-500 leading-relaxed border-l border-gray-100">
                                                <div className="flex items-center">
                                                    <BlueBullet />
                                                    {row.desc}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <div className="p-8 bg-mubas-dark-blue text-white rounded-none border-l-4 border-mubas-gold">
                        <div className="flex items-start gap-6">
                            <div className="p-3 bg-mubas-gold text-mubas-dark-blue shrink-0">
                                <Activity className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold mb-1 uppercase tracking-widest">OPERATIONAL AUTHORITY</h3>
                                <p className="text-[11px] font-medium text-white/70 uppercase leading-relaxed tracking-wider m-0">
                                    The Managing Editor controls workflow progression and enforces timelines. While final editorial decisions rest with the Chief Editor, you ensure every step to reach that decision happens on time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-8 flex justify-between items-center">
                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/managing-editor/user-guide/introduction">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Introduction
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/managing-editor/user-guide/workflows">
                        Next: Workflows & Tracking
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
