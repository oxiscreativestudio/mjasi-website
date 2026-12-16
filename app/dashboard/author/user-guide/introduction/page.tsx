"use client"

import React from "react"
import { ArrowLeft, ArrowRight, CheckCircle2 } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function AuthorIntroductionPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">1. INTRODUCTION & DUTIES</h2>

                <div className="space-y-12">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            1.1 PURPOSE OF THIS GUIDE
                        </h3>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-4xl">
                            This user guide provides a comprehensive overview of the Author role within the Malawi Journal of Applied Sciences and Innovation in Malawi (MJASI) manuscript submission and editorial system. It explains how authors submit manuscripts, track progress, respond to reviews, and manage revisions throughout the publication process.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            1.2 WHO THIS GUIDE IS FOR
                        </h3>
                        <p className="text-sm font-medium text-gray-500 mb-6">This guide is intended for:</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                { text: "FIRST-TIME AUTHORS", bg: "bg-gradient-to-r from-mubas-dark-blue/5 to-white" },
                                { text: "RETURNING AUTHORS", bg: "bg-gradient-to-r from-mubas-process-blue/5 to-white" },
                                { text: "CORRESPONDING AUTHORS", bg: "bg-gradient-to-r from-mubas-gold/10 to-white" }
                            ].map((item, i) => (
                                <div key={i} className={`${item.bg} px-6 py-4 flex items-center justify-center transition-transform hover:scale-[1.01]`}>
                                    <span className="text-sm font-bold uppercase text-mubas-dark-blue/80 leading-tight text-center tracking-tighter">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            1.3 ROLE OVERVIEW
                        </h3>
                        <div className="p-10 bg-gradient-to-b from-mubas-dark-blue/5 to-white">
                            <p className="text-sm font-medium text-gray-600 leading-relaxed m-0">
                                Authors are responsible for preparing, submitting, and revising manuscripts for consideration in MJASI. Authors interact with the system to upload files, provide accurate metadata, respond to editorial and reviewer feedback, and track editorial decisions.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-8 uppercase flex items-center">
                            <SectionMarker />
                            2. AUTHOR RESPONSIBILITIES
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h4 className="text-sm font-bold text-mubas-dark-blue/40 uppercase mb-4">MANUSCRIPT PREPARATION</h4>
                                <ul className="space-y-4 list-none p-0 m-0">
                                    {[
                                        "Follow journal guidelines strictly",
                                        "Ensure clarity and originality",
                                        "Maintain academic integrity",
                                        "Include all required sections"
                                    ].map((text, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="mt-1 w-1.5 h-1.5 bg-mubas-gold shrink-0" />
                                            <span className="text-xs font-medium text-gray-500">{text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-sm font-bold text-mubas-dark-blue/40 uppercase mb-4">SUBMISSION ACCURACY</h4>
                                <ul className="space-y-4 list-none p-0 m-0">
                                    {[
                                        "Upload complete manuscript files",
                                        "Provide accurate affiliations",
                                        "Obtain co-author approval",
                                        "Verify metadata entries"
                                    ].map((text, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="mt-1 w-1.5 h-1.5 bg-mubas-process-blue shrink-0" />
                                            <span className="text-xs font-medium text-gray-500">{text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-sm font-bold text-mubas-dark-blue/40 uppercase mb-4">RESPONSIVENESS</h4>
                                <ul className="space-y-4 list-none p-0 m-0">
                                    {[
                                        "Monitor status regularly",
                                        "Respond promptly to revisions",
                                        "Address comments thoroughly",
                                        "Meet editorial deadlines"
                                    ].map((text, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="mt-1 w-1.5 h-1.5 bg-mubas-dark-blue shrink-0" />
                                            <span className="text-xs font-medium text-gray-500">{text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>

                    <div className="mt-20 p-12 bg-mubas-process-blue/5 rounded-none flex items-start gap-8">
                        <div className="p-4 bg-[#edd899] text-mubas-dark-blue shrink-0">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div className="max-w-xl">
                            <h3 className="text-base font-bold text-mubas-dark-blue mb-2 uppercase">QUICK START</h3>
                            <p className="text-sm font-medium text-gray-500 mb-4 leading-relaxed">
                                Ready to start your submission? Visit the <strong className="text-[#1782c5]">SUBMITTING A MANUSCRIPT</strong> section to see the step-by-step system procedures.
                            </p>
                            <Button
                                asChild
                                variant="outline"
                                className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                            >
                                <Link href="/dashboard/author/user-guide/account-access">
                                    Next: Account & Access
                                    <ArrowRight className="ml-3 w-4 h-4" />
                                </Link>
                            </Button>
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
                    <Link href="/dashboard/author/user-guide">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Overview
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/author/user-guide/account-access">
                        Next: Account & Access
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
