"use client"

import React from "react"
import { ArrowLeft, ArrowRight, BellRing, Clock, Mail, LifeBuoy, AlertTriangle } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function ReviewerSupportPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">5. NOTIFICATIONS & SUPPORT</h2>

                <div className="space-y-12">
                    {/* 5.1 Notification Types */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.1 SYSTEM NOTIFICATIONS
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { title: "NEW ASSIGNMENTS", desc: "Email notifications for new review invitations.", icon: Mail },
                                { title: "UPCOMING DEADLINES", desc: "Automated alerts as your review due date approaches.", icon: Clock },
                                { title: "OVERDUE REMINDERS", desc: "Follow-up requests from the editorial office.", icon: BellRing }
                            ].map((item, i) => (
                                <div key={i} className="p-8 bg-gradient-to-b from-mubas-dark-blue/5 to-white border border-gray-100 transition-all hover:bg-white hover:border-mubas-gold/50">
                                    <item.icon className="w-8 h-8 text-mubas-process-blue mb-4 stroke-1" />
                                    <h4 className="text-sm font-bold text-mubas-dark-blue mb-2 uppercase">{item.title}</h4>
                                    <p className="text-sm font-medium text-gray-400 leading-relaxed m-0">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 5.2 Managing Deadlines */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.2 MANAGING DEADLINES
                        </h3>
                        <div className="bg-mubas-dark-blue p-8 flex items-start gap-8">
                            <div className="p-3 bg-mubas-gold text-mubas-dark-blue shrink-0">
                                <AlertTriangle className="w-5 h-5" />
                            </div>
                            <div className="space-y-4">
                                <p className="text-sm font-bold text-white uppercase leading-relaxed m-0 tracking-wide">
                                    IF YOU ANTICIPATE A DELAY, REQUEST AN EXTENSION BEFORE THE DEADLINE EXPIRES. LATE REPORTS SIGNIFICANTLY SLOW DOWN THE PUBLICATION LIFECYCLE.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* 5.3 Contacting Support */}
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            5.3 TECHNICAL & EDITORIAL SUPPORT
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-8 bg-gradient-to-r from-mubas-process-blue/10 to-white flex flex-col justify-center">
                                <div className="flex items-center gap-4 mb-4">
                                    <LifeBuoy className="w-6 h-6 text-mubas-process-blue" />
                                    <h4 className="text-base font-bold text-mubas-dark-blue uppercase">WHEN TO CONTACT US</h4>
                                </div>
                                <div className="space-y-3">
                                    {[
                                        "CANNOT ACCESS MANUSCRIPT FILES",
                                        "TECHNICAL ERRORS DURING SUBMISSION",
                                        "CHANGES IN AVAILABILITY OR EXPERTISE"
                                    ].map((reason, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <span className="w-1.5 h-1.5 bg-mubas-process-blue shrink-0" />
                                            <span className="text-sm font-medium text-gray-500 leading-relaxed capitalize">{reason}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="p-8 bg-gradient-to-r from-mubas-gold/20 to-mubas-gold/5 flex flex-col justify-center">
                                <h4 className="text-base font-bold text-mubas-dark-blue mb-3 uppercase">COMMUNICATION GUIDELINES</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed m-0">
                                    Always include the manuscript reference number in your queries. Provide clear, detailed descriptions of any technical issues for faster resolution.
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
                    <Link href="/dashboard/reviewer/user-guide/review-process">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: The Review Process
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/reviewer/user-guide/best-practices">
                        Next: Best Practices
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
