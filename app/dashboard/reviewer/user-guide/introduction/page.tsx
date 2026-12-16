"use client"

import React from "react"
import { ArrowLeft, ArrowRight } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ReviewerIntroductionPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">1. INTRODUCTION</h2>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            1.1 PURPOSE OF THIS GUIDE
                        </h3>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-4xl">
                            This user guide provides a comprehensive overview of the Reviewer role within the editorial and peer-review system. It explains reviewer responsibilities, workflows, ethical expectations, and best practices to ensure high-quality, fair, and timely manuscript evaluations.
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
                                { text: "ACADEMIC & PROFESSIONAL REVIEWERS", bg: "bg-gradient-to-r from-mubas-dark-blue/5 to-white" },
                                { text: "SUBJECT-MATTER EXPERTS", bg: "bg-gradient-to-r from-mubas-process-blue/5 to-white" },
                                { text: "RETURNING & FIRST-TIME REVIEWERS", bg: "bg-gradient-to-r from-mubas-gold/10 to-white" }
                            ].map((item, i) => (
                                <div key={i} className={`${item.bg} px-6 py-4 flex items-center justify-center transition-transform hover:scale-[1.01] border border-gray-100`}>
                                    <span className="text-[10px] font-bold uppercase text-mubas-dark-blue/80 leading-tight text-center tracking-tighter">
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
                        <div className="p-10 bg-gradient-to-b from-mubas-dark-blue/5 to-white border border-gray-100">
                            <p className="text-sm font-medium text-gray-600 leading-relaxed m-0">
                                Reviewers are independent experts who evaluate assigned manuscripts and provide confidential, objective feedback to support editorial decision-making. Their assessments help ensure the quality, validity, originality, and relevance of published research.
                            </p>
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
                    <Link href="/dashboard/reviewer/user-guide">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Overview
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/reviewer/user-guide/responsibilities-ethics">
                        Next: Responsibilities & Ethics
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
