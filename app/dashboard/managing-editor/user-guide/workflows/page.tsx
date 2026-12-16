"use client"

import React from "react"
import { ArrowLeft, ArrowRight, Activity, Search, Bell, AlertCircle, CheckCircle2 } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

const BlueBullet = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-process-blue mr-3 shrink-0" />
)

export default function ManagingEditorWorkflowsPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">3. MANUSCRIPT WORKFLOWS & TRACKING</h2>

                <div className="space-y-8">
                    {/* 3.1 Lifecycle */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.1 MANUSCRIPT LIFECYCLE MONITORING
                        </h3>
                        <p className="text-sm font-medium text-gray-500 mb-6 leading-relaxed">
                            The Managing Editor tracks manuscripts through every stage of the editorial funnel to prevent stagnation.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                            {[
                                { stage: "SUBMITTED", icon: Search, color: "text-mubas-process-blue" },
                                { stage: "UNDER REVIEW", icon: Activity, color: "text-mubas-gold" },
                                { stage: "REVISION", icon: Bell, color: "text-purple-500" },
                                { stage: "ACCEPTED", icon: CheckCircle2, color: "text-green-500" },
                                { stage: "IN PRODUCTION", icon: AlertCircle, color: "text-red-500" }
                            ].map((item, i) => (
                                <div key={i} className="bg-gradient-to-b from-mubas-dark-blue/5 to-white p-6 flex flex-col items-center text-center group">
                                    <item.icon className={cn("w-8 h-8 stroke-1 mb-4 group-hover:scale-110 transition-transform", item.color)} />
                                    <span className="text-[10px] font-bold text-mubas-dark-blue/70 uppercase tracking-tighter">{item.stage}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 3.2 Peer Review Coordination */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.2 MONITORING PEER REVIEW PROGRESS
                        </h3>
                        <div className="bg-white rounded-none overflow-hidden">
                            <div className="bg-gradient-to-b from-mubas-dark-blue/5 to-white p-8 space-y-8">
                                <div className="space-y-4">
                                    {[
                                        "Access the primary DASHBOARD",
                                        "Navigate to REVIEWS to identify pending or overdue tasks",
                                        "Identify reviewers who have not responded to invitations",
                                        "Click SEND REMINDER for reviewers with overdue reports"
                                    ].map((step, i) => (
                                        <div key={i} className="flex gap-6 text-sm font-bold uppercase text-mubas-dark-blue/80">
                                            <span className="w-8 h-8 flex items-center justify-center bg-mubas-dark-blue text-white text-[12px] shrink-0">
                                                {i + 1}
                                            </span>
                                            <span className="mt-1 tracking-tight leading-relaxed">{step}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3.3 Best Practices for Reminders */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.3 REMINDER GUIDELINES
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-8 border-l-2 border-mubas-process-blue bg-mubas-process-blue/5">
                                <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase">TIMING</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">
                                    Review reminders should be sent 3 days before the deadline and then every 2 days once overdue.
                                </p>
                            </div>
                            <div className="p-8 border-l-2 border-mubas-gold bg-mubas-gold/5">
                                <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase">COMMUNICATION</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">
                                    Use professional language and maintain the "Reminder" subject line for consistency.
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
                    <Link href="/dashboard/managing-editor/user-guide/responsibilities-access">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Responsibilities & Access
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/managing-editor/user-guide/publishing-communication">
                        Next: Publishing & Communications
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}

import { cn } from "@/lib/utils"
