"use client"

import React from "react"
import { ArrowLeft, ArrowRight, FileEdit, CheckSquare, MessageSquare, Send, Paperclip } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ReviewerProcessPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">4. THE REVIEW PROCESS</h2>

                <div className="space-y-12">
                    {/* 4.1 Form Structure */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.1 REVIEW FORM STRUCTURE
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {[
                                { title: "QUANTITATIVE SCORES", desc: "Originality, Methodology, Clarity, and Relevance metrics.", icon: CheckSquare },
                                { title: "EDITOR COMMENTS", desc: "Confidential feedback intended only for the editorial board.", icon: MessageSquare },
                                { title: "AUTHOR COMMENTS", desc: "Constructive feedback and specific revision requests.", icon: FileEdit }
                            ].map((item, i) => (
                                <div key={i} className="p-8 bg-gradient-to-b from-mubas-dark-blue/5 to-white border border-transparent hover:border-mubas-process-blue/20">
                                    <item.icon className="w-8 h-8 text-mubas-process-blue mb-4 stroke-1" />
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase">{item.title}</h4>
                                    <p className="text-sm font-medium text-gray-400 leading-relaxed m-0">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 4.2 Effective Feedback */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.2 WRITING EFFECTIVE FEEDBACK
                        </h3>
                        <div className="bg-mubas-neutral px-10 py-8 flex items-start gap-8">
                            <div className="p-3 bg-white text-mubas-dark-blue shrink-0">
                                <MessageSquare className="w-5 h-5" />
                            </div>
                            <div className="space-y-4">
                                <p className="text-base font-semibold text-mubas-dark-blue leading-tight m-0">
                                    Effective reviews focus on content quality, not the author. Be clear, constructive, and respectful.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    <div className="flex items-center gap-3 text-sm font-bold text-mubas-dark-blue/60 uppercase">
                                        <span className="w-1.5 h-1.5 bg-mubas-process-blue shrink-0" />
                                        DISTINGUISH MAJOR VS MINOR ISSUES
                                    </div>
                                    <div className="flex items-center gap-3 text-sm font-bold text-mubas-dark-blue/60 uppercase">
                                        <span className="w-1.5 h-1.5 bg-mubas-process-blue shrink-0" />
                                        PROVIDE ACTIONABLE SUGGESTIONS
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 4.3 Attaching Files & Submitting */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            4.3 ATTACHMENTS & SUBMISSION
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="p-8 bg-mubas-process-blue/5 space-y-4 flex flex-col justify-center">
                                <div className="flex items-center gap-4">
                                    <Paperclip className="w-6 h-6 text-mubas-process-blue" />
                                    <h4 className="text-base font-bold text-mubas-dark-blue uppercase">FILE ATTACHMENTS</h4>
                                </div>
                                <p className="text-sm font-medium text-gray-500  leading-relaxed m-0">
                                    You may upload annotated manuscripts or supplementary reports. Ensure all attachments are anonymized (remove author names from file properties).
                                </p>
                            </div>
                            <div className="p-8 bg-mubas-dark-blue text-white flex flex-col justify-center gap-4">
                                <div className="flex items-center gap-4">
                                    <Send className="w-6 h-6 text-mubas-gold" />
                                    <h4 className="text-base font-bold uppercase text-mubas-gold">FINAL SUBMISSION</h4>
                                </div>
                                <p className="text-sm font-medium text-white/70 leading-relaxed m-0">
                                    Once you click SUBMIT, the review is sent to the editors. Reports cannot usually be edited after submission.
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
                    <Link href="/dashboard/reviewer/user-guide/access-assignments">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Access & Assignments
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/reviewer/user-guide/notifications-support">
                        Next: Notifications & Support
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
