"use client"

import React from "react"
import { ArrowLeft, ArrowRight } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ChiefEditorIntroductionPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-12 uppercase tracking-tight">1. INTRODUCTION</h2>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-3 uppercase flex items-center">
                            <SectionMarker />
                            1.1 PURPOSE OF THIS GUIDE
                        </h3>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-4xl">
                            This user guide provides a comprehensive overview of the Chief Editor role within the editorial and publication management system. It outlines responsibilities, permissions, workflows, and best practices required to lead the editorial process and uphold publication quality.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-3 uppercase flex items-center">
                            <SectionMarker />
                            1.2 WHO THIS GUIDE IS FOR
                        </h3>
                        <p className="text-sm font-medium text-gray-500 mb-8">This guide is intended for:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                            {[
                                { text: "CHIEF EDITORS", bg: "bg-gradient-to-r from-mubas-dark-blue/10 to-white" },
                                { text: "EDITORS-IN-CHIEF", bg: "bg-gradient-to-r from-mubas-process-blue/10 to-white" },
                                { text: "SENIOR EDITORIAL LEADERSHIP", bg: "bg-gradient-to-r from-mubas-gold/10 to-white" },
                                { text: "EDITORIAL ADMINISTRATORS", bg: "bg-gradient-to-r from-gray-200/50 to-white" }
                            ].map((item, i) => (
                                <div key={i} className={`${item.bg} px-8 py-4 flex items-center justify-center transition-transform hover:scale-[1.02]`}>
                                    <span className="text-xs font-bold uppercase text-mubas-dark-blue leading-tight text-center">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-6 uppercase flex items-center">
                            <SectionMarker />
                            1.3 ROLE OVERVIEW
                        </h3>
                        <div className="p-10 bg-gradient-to-b from-mubas-dark-blue/10 to-white">
                            <p className="text-sm font-medium text-gray-600 leading-relaxed">
                                The Chief Editor is the highest editorial authority within the system. This role leads editorial policy, oversees all major editorial decisions, ensures ethical standards are upheld, and guarantees the overall quality, consistency, and credibility of published content.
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
                    <Link href="/dashboard/chief-editor/user-guide">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Overview
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/chief-editor/user-guide/responsibilities-authority">
                        Next: Responsibilities & Authority
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
