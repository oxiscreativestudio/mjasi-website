"use client"

import React from "react"
import { ArrowLeft, Lightbulb, Zap, Rocket } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ManagingEditorBestPracticesPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-4 uppercase tracking-tight">6. BEST PRACTICES & RESOLUTIONS</h2>

                <div className="space-y-8">
                    {/* 6.1 Leadership Best Practices */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            6.1 OPERATIONAL BEST PRACTICES
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { title: "PROACTIVE TRACKING", desc: "Review manuscript status daily and flag delays before they become hurdles." },
                                { title: "CLARITY", desc: "Ensure all operational communications are brief, polite, and unambiguous." },
                                { title: "ANTICIPATION", desc: "Maintain a buffer in publication schedules to handle unexpected production issues." },
                                { title: "DOCUMENTATION", desc: "Log every editorial anomaly and production fix for future reference." }
                            ].map((item, i) => (
                                <div key={i} className="bg-gray-50 p-6 border border-transparent hover:border-mubas-process-blue hover:bg-white transition-all">
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase tracking-widest">{item.title}</h4>
                                    <p className="text-sm font-medium text-gray-400 leading-relaxed m-0">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 6.2 Common Challenges */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            6.2 CHALLENGES & RESOLUTIONS
                        </h3>
                        <div className="space-y-2">
                            {[
                                {
                                    title: "REVIEW STAGNATION",
                                    desc: "Send tiered reminders. If no response after 3 reminders, coordinate with the handling editor for reassignment."
                                },
                                {
                                    title: "PRODUCTION DELAYS",
                                    desc: "Identify the specific bottleneck (e.g., author galley approval) and contact them directly with a firm deadline."
                                }
                            ].map((challenge, i) => (
                                <div key={i} className="p-8 bg-gradient-to-r from-mubas-gold/5 to-mubas-process-blue/5 flex gap-8 items-start">
                                    <Zap className="w-12 h-12 stroke-1 text-mubas-gold shrink-0 mt-1" />
                                    <div>
                                        <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase tracking-widest">{challenge.title}</h4>
                                        <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">{challenge.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Conclusion & Completion Banner */}
                    <div className="relative bg-[#1782c5] text-white p-16 mt-8 overflow-hidden text-center flex flex-col items-center justify-center font-sans">
                        <div className="absolute bottom-0 left-0 w-full h-24 opacity-20 pointer-events-none flex justify-center items-end gap-1">
                            {[...Array(12)].map((_, i) => (
                                <div key={i} className="w-16 h-16 rounded-full bg-white -mb-8" />
                            ))}
                        </div>

                        <div className="relative z-10">
                            <Rocket className="w-10 h-10 text-mubas-gold mb-4 mx-auto" />
                            <h3 className="text-3xl font-bold mb-3 uppercase tracking-tight">OPERATIONS GUIDE COMPLETE</h3>
                            <p className="text-sm font-medium text-white/80 w-full max-w-2xl mx-auto leading-relaxed mb-8">
                                As the Managing Editor, you are the operational foundation of the Malawi Journal of Applied Sciences and Innovation. Your precision and efficiency drive the journal's success and reputation.
                            </p>

                            <Button
                                asChild
                                variant="outline"
                                className="rounded-full border-mubas-gold text-white hover:bg-mubas-gold hover:text-mubas-dark-blue px-10 h-12 text-xs font-bold uppercase tracking-widest bg-transparent transition-all"
                            >
                                <Link href="/dashboard/managing-editor/user-guide">
                                    Return to Overview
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
                    <Link href="/dashboard/managing-editor/user-guide/quality-compliance">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Quality & Compliance
                    </Link>
                </Button>
            </div>
        </div>
    )
}
