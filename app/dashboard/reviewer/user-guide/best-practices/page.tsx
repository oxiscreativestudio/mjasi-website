"use client"

import React from "react"
import { ArrowLeft, Lightbulb, Zap, Rocket, HelpCircle } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ReviewerBestPracticesPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-4 uppercase tracking-tight">6. BEST PRACTICES & SOLUTIONS</h2>

                <div className="space-y-12">
                    {/* 6.1 Reviewer Best Practices */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            6.1 REVIEWER BEST PRACTICES
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                { title: "SELECTIVITY", desc: "Only accept reviews for which you have deep expertise." },
                                { title: "OBJECTIVITY", desc: "Maintain a fair, evidence-based perspective throughout." },
                                { title: "CONFIDENTIALITY", desc: "Respect the privacy of unpublished research at all times." },
                                { title: "CONSTRUCTIVE", desc: "Focus feedback on helping authors improve their work." },
                                { title: "TIMELINESS", desc: "Submit on time to support the journal's reputation." }
                            ].map((item, i) => (
                                <div key={i} className="bg-gray-50 p-6 border border-transparent hover:border-mubas-process-blue group transition-all">
                                    <h4 className="text-sm tracking-wider font-bold text-mubas-dark-blue mb-2 uppercase">{item.title}</h4>
                                    <p className="text-sm font-medium text-gray-500 leading-relaxed m-0 group-hover:text-mubas-dark-blue/80">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 6.2 Common Issues */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            6.2 COMMON ISSUES & SOLUTIONS
                        </h3>
                        <div className="space-y-2">
                            {[
                                {
                                    title: "INABILITY TO MEET DEADLINES",
                                    desc: "Request an extension early. If a delay is significant, notify the editor so they can coordinate.",
                                    icon: zap
                                },
                                {
                                    title: "TECHNICAL BROWSER ERRORS",
                                    desc: "Try an alternative browser or device. If issues persist, clear your cache or contact support.",
                                    icon: HelpCircle
                                }
                            ].map((issue, i) => (
                                <div key={i} className="p-10 bg-gradient-to-r from-mubas-dark-blue/5 to-white flex gap-10 items-start border border-gray-100/50">
                                    <Zap className="w-10 h-10 stroke-1 text-mubas-gold shrink-0" />
                                    <div>
                                        <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase tracking-widest">{issue.title}</h4>
                                        <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">{issue.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Completion Banner */}
                    <div className="relative bg-[#25215d] text-white p-12 mt-12 overflow-hidden text-center flex flex-col items-center justify-center font-sans">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-mubas-gold opacity-[0.03] rounded-full -mr-32 -mt-32 pointer-events-none" />

                        <div className="relative z-10 w-full max-w-3xl">
                            <Rocket className="w-12 h-12 text-mubas-gold mb-6 mx-auto stroke-1" />
                            <h3 className="text-4xl font-bold mb-4 uppercase tracking-tighter">REVIEWER GUIDE COMPLETE</h3>
                            <p className="text-sm font-medium text-white/70 w-full max-w-2xl mx-auto leading-relaxed mb-5 px-4 capitalize">
                                review is the bedrock of academic excellence. thankyou for your commitment to quality and for your valuable contribution to the journal of applied sciences.
                            </p>

                            <Button
                                asChild
                                variant="outline"
                                className="rounded-full border-mubas-gold text-mubas-gold hover:bg-mubas-gold hover:text-[#25215d] px-12 h-14 text-xs font-bold uppercase tracking-widest bg-transparent transition-all border-2"
                            >
                                <Link href="/dashboard/reviewer/user-guide">
                                    REMAIN ON OVERVIEW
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
                    <Link href="/dashboard/reviewer/user-guide/notifications-support">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Notifications & Support
                    </Link>
                </Button>
            </div>
        </div>
    )
}

const zap = Zap
