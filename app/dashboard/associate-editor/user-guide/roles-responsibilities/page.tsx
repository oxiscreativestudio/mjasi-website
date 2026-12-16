"use client"

import React from "react"
import { ArrowLeft, ArrowRight } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

const BlueBullet = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-process-blue mr-2 shrink-0" />
)

export default function RolesResponsibilitiesPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">2. RESPONSIBILITIES & ACCESS</h2>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.1 CORE RESPONSIBILITIES
                        </h3>
                        <div className="bg-mubas-dark-blue/5 p-10">
                            <p className="text-base font-bold text-mubas-dark-blue mb-4 uppercase inline-block">ASSOCIATE EDITORS ARE RESPONSIBLE FOR:</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {[
                                    "Managing manuscripts assigned to their subject area",
                                    "Ensuring timely and rigorous peer review",
                                    "Making editorial recommendations based on quality",
                                    "Assessing reviewer feedback objectively"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center text-sm font-semibold text-mubas-dark-blue/70 leading-relaxed">
                                        <BlueBullet />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.2 EDITORIAL ACCOUNTABILITY
                        </h3>
                        <p className="text-sm font-medium text-gray-500 mb-4 leading-relaxed max-w-3xl">
                            Associate Editors act as custodians of quality and integrity. Decisions and recommendations should always be:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
                            {[
                                { text: "NEWLY APPOINTED ASSOCIATE EDITORS", bg: "bg-gradient-to-r from-mubas-dark-blue/5 to-mubas-dark-blue/0" },
                                { text: "BASED ON SCHOLARLY MERIT", bg: "bg-gradient-to-r from-mubas-dark-blue/5 to-mubas-dark-blue/0" },
                                { text: "ALIGNED WITH OUR POLICIES", bg: "bg-gradient-to-r from-mubas-dark-blue/5 to-mubas-dark-blue/0" }
                            ].map((item, i) => (
                                <div key={i} className={`${item.bg} p-6 flex`}>
                                    <span className="text-sm my-auto font-bold uppercase text-mubas-dark-blue leading-tight">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.3 SYSTEM PERMISSIONS & ACCESS
                        </h3>
                        <div className="overflow-hidden border border-gray-200">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-mubas-process-blue">
                                    <tr>
                                        <th scope="col" className="px-10 py-5 text-left text-xs font-bold text-white uppercase tracking-[0.3em]">PERMISSION</th>
                                        <th scope="col" className="px-10 py-5 text-left text-xs font-bold text-white uppercase tracking-[0.3em]">SCOPE</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {[
                                        { p: "VIEW MANUSCRIPTS", s: "All manuscripts within assigned categories" },
                                        { p: "REVIEWER MANAGEMENT", s: "Assign and manage reviewers for assignments" },
                                        { p: "AUTHOR COMMUNICATION", s: "Request revisions from authors" }
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-10 py-6 whitespace-nowrap text-sm font-bold text-mubas-dark-blue border-r border-gray-100 uppercase tracking-wide">{row.p}</td>
                                            <td className="px-10 py-6 whitespace-nowrap text-sm font-medium text-gray-500">{row.s}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-8 flex items-center text-sm font-medium text-mubas-dark-blue">
                            <BlueBullet />
                            Note: Final publication decisions are usually made by the Chief Editor unless delegated.
                        </p>
                    </section>
                </div>
            </div>

            <div className="mt-8 pt-8 flex justify-between items-center">
                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/associate-editor/user-guide/introduction">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Introduction
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/associate-editor/user-guide/workflow">
                        Next: Manuscript Workflow
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
