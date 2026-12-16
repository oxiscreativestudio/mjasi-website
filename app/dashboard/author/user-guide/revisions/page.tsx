"use client"

import React from "react"
import { ArrowLeft, ArrowRight, MessageSquare, FileUp, Lightbulb, CheckCircle } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function AuthorRevisionsPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">5. REVISIONS</h2>

                <div className="space-y-12">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.1 RECEIVING A REVISION REQUEST
                        </h3>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-4xl mb-8">
                            When an editor requests revisions, you will receive an automated email notification detailing the next steps. The manuscript status in your dashboard will also update to "Revision Requested."
                        </p>

                        <div className="p-10 bg-gradient-to-r from-[#edd899]/10 to-transparent border border-[#edd899]/20 flex items-start gap-8 group">
                            <div className="p-4 bg-white border border-mubas-gold shrink-0 transition-transform group-hover:scale-105 my-auto">
                                <MessageSquare className="w-6 h-6 text-mubas-dark-blue stroke-1" />
                            </div>
                            <div>
                                <h4 className="text-base font-bold text-mubas-dark-blue uppercase mb-2 tracking-wide">ACCESSING FEEDBACK</h4>
                                <p className="text-sm font-medium text-gray-600 leading-relaxed m-0">
                                    Open your manuscript record and navigate to the <strong>REVISION</strong> section. You will find standardized editor comments and specific reviewer reports outlining the required scientific or formatting changes.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.2 SUBMITTING A REVISED MANUSCRIPT
                        </h3>

                        <div className="space-y-6">
                            {[
                                { title: "REVIEW COMMENTS", desc: "Carefully analyze all editor and reviewer suggestions. Note where changes are mandatory versus optional." },
                                { title: "UPDATE FILES", desc: "Modify your original document. Highlight changes using track changes or a different font color as requested." },
                                { title: "PREPARE RESPONSE", desc: "Create a separate 'Response to Reviewers' document addressing each point clearly and respectfully." },
                                { title: "UPLOAD & SUBMIT", desc: "Select 'Submit Revision' in the system, upload the new files, and provide your detailed response log." }
                            ].map((step, i) => (
                                <div key={i} className="flex gap-8 items-start">
                                    <div className="mt-1 w-5 h-5 rounded-full border border-mubas-process-blue flex items-center justify-center shrink-0">
                                        <div className="w-1.5 h-1.5 bg-mubas-process-blue rounded-full" />
                                    </div>
                                    <div className="flex-1 border-b border-gray-100 pb-6">
                                        <h4 className="text-sm font-bold text-mubas-dark-blue uppercase mb-1 tracking-widest">{step.title}</h4>
                                        <p className="text-sm font-medium text-gray-500 leading-relaxed">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.3 BEST PRACTICES FOR REVISIONS
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="p-6 border border-gray-100 bg-white shadow-[10px_10px_0px_#f3f4f6] relative">
                                <CheckCircle className="w-8 h-8 stroke-1 text-green-600 bg-white mb-3" />
                                <h4 className="text-sm font-bold text-mubas-dark-blue uppercase mb-2 tracking-tighter">POINT-BY-POINT</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Address every single reviewer comment. If you disagree with a suggestion, explain your scientific reasoning clearly.
                                </p>
                            </div>

                            <div className="p-6 border border-gray-100 bg-white shadow-[10px_10px_0px_#f3f4f6] relative">
                                <Lightbulb className="w-8 h-8 stroke-1 text-mubas-gold bg-white mb-3" />
                                <h4 className="text-sm font-bold text-mubas-dark-blue uppercase mb-2 tracking-tighter">VISUAL CLARITY</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Make it easy for editors to see your updates. Use track-changes or highlighting to demarcate new text.
                                </p>
                            </div>

                            <div className="p-6 border border-gray-100 bg-white shadow-[10px_10px_0px_#f3f4f6] relative">
                                <FileUp className="w-8 h-8 stroke-1 text-mubas-process-blue bg-white mb-3" />
                                <h4 className="text-sm font-bold text-mubas-dark-blue uppercase mb-2 tracking-tighter">PROFESSIONALISM</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Maintain a respectful tone in your response document, acknowledging the time and effort invested by the reviewers.
                                </p>
                            </div>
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
                    <Link href="/dashboard/author/user-guide/management">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Managing & Decisions
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/author/user-guide/support">
                        Next: Support & Resources
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
