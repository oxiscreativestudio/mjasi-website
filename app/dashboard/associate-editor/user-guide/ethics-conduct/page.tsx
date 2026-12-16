"use client"

import React from "react"
import { ArrowLeft, ArrowRight } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-[#edd899] mr-3" />
)

const BlueBullet = () => (
    <span className="inline-block w-1.5 h-1.5 bg-[#1782c5] mr-2 shrink-0" />
)

const GoldMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-[#edd899] mr-3 shrink-0" />
)

export default function EthicsConductPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">4. COMMUNICATION & ETHICAL GUIDELINES</h2>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.1 PROFESSIONAL CONDUCT
                        </h3>
                        <div className="overflow-hidden border border-gray-100">
                            <table className="min-w-full divide-x divide-gray-100">
                                <thead className="bg-mubas-dark-blue">
                                    <tr>
                                        <th scope="col" className="px-10 py-5 text-left text-xs font-bold text-white uppercase tracking-[0.3em] w-1/2">WITH REVIEWERS</th>
                                        <th scope="col" className="px-10 py-5 text-left text-xs font-bold text-white uppercase tracking-[0.3em] w-1/2">WITH EDITORS</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {[
                                        { row1: "Maintain professional and respectful tone", row2: "Explain recommendations clearly" },
                                        { row1: "Provide clear, firm deadlines", row2: "Escalate ethical concerns immediately" },
                                        { row1: "Always thank them for their contributions", row2: "Collaborate on complex or borderline cases" }
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-5 py-5 text-xs font-bold text-mubas-dark-blue/70 uppercase tracking-widest leading-relaxed border-r border-gray-100">
                                                <div className="flex items-center">
                                                    <GoldMarker />
                                                    {row.row1}
                                                </div>
                                            </td>
                                            <td className="px-5 py-5 text-xs font-bold text-mubas-dark-blue/70 uppercase tracking-widest leading-relaxed">
                                                <div className="flex items-center">
                                                    <GoldMarker />
                                                    {row.row2}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.2 ETHICAL GUIDELINES & INTEGRITY
                        </h3>
                        <div className="space-y-10">
                            <div className="p-8 bg-gradient-to-b from-mubas-dark-blue/5 to-white">
                                <h4 className={`text-sm font-bold mb-3 uppercase text-mubas-dark-blue flex items-center`}>
                                    <BlueBullet />
                                    CONFLICT OF INTEREST
                                </h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Associate Editors must declare any conflicts of interest immediately. You should decline handling manuscripts where a professional or personal bias may exist (e.g., colleagues, former students, or recent collaborators).
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {["PLAGIARISM", "DATA FABRICATION", "ETHICS APPROVAL"].map((item) => (
                                    <div key={item} className="bg-[#fef2f2] p-8 text-center flex items-center justify-center min-h-[80px] border-b-2 border-transparent hover:border-[#ef4444] transition-all">
                                        <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#ef4444]">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.3 CONFIDENTIALITY
                        </h3>
                        <p className="text-sm font-medium text-gray-500 mb-8 leading-relaxed max-w-4xl">
                            Once all reviews are received, you must synthesize the feedback and provide a clear path forward for the Chief Editor.
                        </p>
                        <div className="bg-mubas-dark-blue text-white p-12 mb-10">
                            <p className="text-sm md:text-md font-bold uppercase tracking-tight leading-none opacity-90 border-l-4 border-[#edd899] pl-6 mb-0">
                                "CONFIDENTIALITY IS THE CORNERSTONE OF THE PEER REVIEW PROCESS."
                            </p>
                        </div>
                        <div className="space-y-6">
                            {[
                                "TREAT ALL MANUSCRIPTS AS STRICTLY CONFIDENTIAL DOCUMENTS.",
                                "DO NOT SHARE CONTENT OUTSIDE THE SYSTEM OR WITH UNAUTHORIZED PARTIES.",
                                "AVOID USING UNPUBLISHED MATERIAL FROM ASSIGNED MANUSCRIPTS FOR PERSONAL WORK."
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4 text-sm font-bold uppercase text-mubas-dark-blue/70">
                                    <BlueBullet />
                                    {item}
                                </div>
                            ))}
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
                    <Link href="/dashboard/associate-editor/user-guide/workflow">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Manuscript Workflow
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/associate-editor/user-guide/best-practices">
                        Next: Best Practices
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
