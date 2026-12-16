"use client"

import React from "react"
import { ArrowLeft, ArrowRight, Shield, Check } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

const BlueBullet = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-process-blue mr-3 shrink-0" />
)

export default function ChiefEditorResponsibilitiesPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">2. CORE RESPONSIBILITIES & AUTHORITY</h2>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.1 EDITORIAL LEADERSHIP
                        </h3>
                        <div className="bg-gradient-to-b from-mubas-gold/35 to-white p-8 space-y-4">
                            {[
                                "Defining and enforcing editorial policies",
                                "Ensuring alignment with the journal’s scope and mission",
                                "Maintaining high scholarly and ethical standards"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-sm font-bold text-mubas-dark-blue/70 uppercase">
                                    <Shield className="w-4 h-4 text-mubas-process-blue" />
                                    <p className="mt-0.5 font-semibold">{item}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.2 DECISION AUTHORITY & OVERSIGHT
                        </h3>
                        <p className="text-sm font-medium text-gray-500 mb-6 leading-relaxed">
                            The Chief Editor is the final arbiter for all manuscript outcomes and issue assembly.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { title: "DECISION MAKING", desc: "Making final decisions and validating recommendations from handling editors." },
                                { title: "ISSUE COMPOSITION", desc: "Managing content selection and approving final articles for publication." },
                                { title: "SCHEDULES", desc: "Overseeing publication schedules and release timelines." },
                                { title: "SPECIAL ASSIGNMENTS", desc: "Assigning senior editors for high-impact or complex submissions." }
                            ].map((card, i) => (
                                <div key={i} className="border border-gray-100 p-8 flex flex-col min-h-[140px] transition-colors hover:bg-mubas-neutral/10">
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase ">{card.title}</h4>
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
                                        { right: "GLOBAL VIEW", desc: "View all manuscripts across all categories in the system." },
                                        { right: "ADMIN ACCESS", desc: "Access to administrative and reporting panels." },
                                        { right: "ISSUE MANAGEMENT", desc: "Permission to create, manage, and publish journal issues." },
                                        { right: "USER MANAGEMENT", desc: "Assign and manage Associate Editors and Reviewers." }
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
                                <Shield className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold mb-1 uppercase tracking-widest">AUTHORITY SCOPE</h3>
                                <p className="text-[11px] font-medium text-white/70 uppercase leading-relaxed tracking-wider">
                                    The Chief Editor's decisions are final within the system. Your actions directly impact publication outcomes and the journal's long-term reputation.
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
                    <Link href="/dashboard/chief-editor/user-guide/introduction">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Introduction
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/chief-editor/user-guide/editorial-workflow">
                        Next: Editorial Workflow
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
