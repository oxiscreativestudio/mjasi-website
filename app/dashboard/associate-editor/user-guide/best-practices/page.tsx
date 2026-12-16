"use client"

import React from "react"
import { ArrowLeft } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-[#edd899] mr-3" />
)

const BlueBullet = () => (
    <span className="inline-block w-1.5 h-1.5 bg-[#1782c5] mr-3 shrink-0" />
)

export default function BestPracticesPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">5. BEST PRACTICES & TROUBLESHOOTING</h2>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.1 EFFICIENT EDITORIAL WORK
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-100 border border-gray-100">
                            {[
                                "ACT PROMPTLY ON NEW ASSIGNMENTS",
                                "SET REALISTIC BUT FIRM REVIEW DEADLINES",
                                "FOLLOW UP CONSISTENTLY WITH REVIEWERS",
                                "MAINTAIN NEUTRALITY AND PROFESSIONALISM",
                                "DOCUMENT ALL DECISIONS CLEARLY"
                            ].map((item, i) => (
                                <div key={i} className="bg-[#f8f9fa] p-6 flex items-center transition-colors hover:bg-white">
                                    <BlueBullet />
                                    <span className="text-sm font-bold uppercase text-[#25215d]/80 leading-relaxed">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.2 COMMON ISSUES & SOLUTIONS
                        </h3>
                        <div className="space-y-3">
                            {[
                                {
                                    title: "DELAYED REVIEWS",
                                    desc: "Send friendly reminders. If unresponsive after 7 days past deadline, invite alternate reviewers immediately to avoid author frustration."
                                },
                                {
                                    title: "CONFLICTING REVIEWS",
                                    desc: "Do not simply count 'votes'. Weigh the arguments based on scholarly merit. Provide a balanced synthesis in your recommendation."
                                },
                                {
                                    title: "LOW-QUALITY REVIEWS",
                                    desc: "If a review is unhelpful or lacks detail, you should rely more heavily on your own editorial judgment and clearly explain why."
                                }
                            ].map((issue, i) => (
                                <div key={i} className="bg-gradient-to-b from-mubas-gold/20 to-white p-10 transition-all">
                                    <h4 className="flex items-center text-sm font-bold text-[#25215d] mb-4 uppercase">
                                        <BlueBullet />
                                        {issue.title}
                                    </h4>
                                    <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                        {issue.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Completion Banner */}
                    <div className="relative bg-[#1782c5] text-white p-16 mt-20 overflow-hidden text-center flex flex-col items-center justify-center">
                        {/* Blueprint decorative pattern mockup */}
                        <div className="absolute bottom-0 left-0 w-full h-24 opacity-20 pointer-events-none flex justify-center items-end gap-1">
                            {[...Array(12)].map((_, i) => (
                                <div key={i} className="w-16 h-16 rounded-full bg-white -mb-8" />
                            ))}
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-3 uppercase">USER GUIDE COMPLETE</h3>
                            <p className="text-base font-medium text-white/80 w-full mx-auto leading-relaxed mb-4">
                                By following these workflows and standards, you contribute meaningfully to a rigorous and respected peer-review process at the Malawi Journal of Applied Sciences and Innovation.
                            </p>

                            <Button
                                asChild
                                variant="outline"
                                className="rounded-full border-mubas-gold text-white hover:bg-mubas-gold hover:text-mubas-dark-blue px-6 text-sm font-semibold bg-transparent"
                            >
                                <Link href="/dashboard/associate-editor/user-guide">
                                    Back to Overview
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
                    <Link href="/dashboard/associate-editor/user-guide/ethics-conduct">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Ethics & Conduct
                    </Link>
                </Button>
            </div>
        </div>
    )
}
