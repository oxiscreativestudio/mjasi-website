"use client"

import React from "react"
import { ArrowLeft, Bell, Shield, LifeBuoy, Book, Lightbulb, AlertCircle, CheckCircle2 } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function AuthorSupportPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">6. SUPPORT & RESOURCES</h2>

                <div className="space-y-16">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            6.1 COMMUNICATION & SECURITY
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="p-8 border border-gray-100 flex flex-col gap-4">
                                <Bell className="w-8 h-8 text-mubas-process-blue stroke-1" />
                                <h4 className="text-base font-bold text-mubas-dark-blue uppercase">NOTIFICATIONS</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    You will receive system alerts for submission confirmations, revision requests, and final decisions. Ensure editorial emails are not marked as spam.
                                </p>
                            </div>
                            <div className="p-8 border border-gray-100 flex flex-col gap-4">
                                <Shield className="w-8 h-8 text-mubas-dark-blue stroke-1" />
                                <h4 className="text-base font-bold text-mubas-dark-blue uppercase">DATA PROTECTION</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Maintain account security by using unique passwords and logging out of shared devices. Do not share credentials with co-authors.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            6.2 ASSISTANCE & TOOLS
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-6 my-auto">
                                <div className="flex gap-4 items-start">
                                    <LifeBuoy className="w-5 h-5 text-mubas-gold shrink-0 mt-1" />
                                    <div>
                                        <h4 className="text-sm font-bold text-mubas-dark-blue uppercase mb-1 tracking-widest">TECHNICAL SUPPORT</h4>
                                        <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                            Contact the editorial office if you encounter upload errors, account access issues, or broken links within the dashboard.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <Book className="w-5 h-5 text-mubas-process-blue shrink-0 mt-1" />
                                    <div>
                                        <h4 className="text-sm font-bold text-mubas-dark-blue uppercase mb-1 tracking-widest">USEFUL RESOURCES</h4>
                                        <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                            Visit the journal website for submission templates, detailed formatting instructions, and the latest Aims & Scope documentation.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-8 bg-gradient-to-br from-white to-gray-100">
                                <h4 className="text-sm font-bold text-mubas-dark-blue uppercase mb-4 tracking-widest flex items-center gap-2">
                                    <AlertCircle className="w-5 h-5" />
                                    COMMON ISSUES
                                </h4>
                                <ul className="space-y-3 list-none p-0 m-0">
                                    {[
                                        { q: "Upload Failed?", a: "Check file format (.docx/PDF) and size." },
                                        { q: "No Emails?", a: "Check junk folders and profile settings." },
                                        { q: "Status Stuck?", a: "Contact your assigned Associate Editor." }
                                    ].map((issue, i) => (
                                        <li key={i} className="text-sm font-medium leading-relaxed">
                                            <span className="text-mubas-process-blue font-bold">{issue.q}</span>
                                            <span className="text-gray-400 mx-2">→</span>
                                            <span className="text-gray-500">{issue.a}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            6.3 BEST PRACTICES SUMMARY
                        </h3>
                        <div className="p-10 bg-gradient-to-t from-green-500/0 to-green-500/10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                                {[
                                    "Review submission guidelines carefully",
                                    "Ensure all co-authors approve the submission",
                                    "Respond promptly and thoroughly to reviews",
                                    "Keep contact information up to date",
                                    "Maintain professionalism in all communications",
                                    "Double-check all metadata before final submission"
                                ].map((text, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                                        <span className="text-sm font-medium text-gray-600">{text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <div className="text-center py-16 border-t border-gray-100">
                        <div className="inline-block p-4 bg-mubas-gold/10 mb-2">
                            <Lightbulb className="w-10 h-10 text-mubas-gold stroke-1" />
                        </div>
                        <h3 className="text-2xl font-bold text-mubas-dark-blue mb-3 uppercase tracking-tight">CONCLUSION</h3>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-2xl mx-auto m-0">
                            Authors are central to the success of the journal. By following the processes, responsibilities, and best practices outlined in this guide, you contribute effectively to the scholarly publishing process at MJASI.
                        </p>
                        <div className="mt-5">
                            <Button
                                asChild
                                className="bg-mubas-dark-blue text-white hover:bg-bold rounded-full px-8 py-4 text-xs font-bold tracking-widest h-auto"
                            >
                                <Link href="/dashboard/author">
                                    RETURN TO DASHBOARD
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-8 flex justify-between items-center border-t border-gray-100">
                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/author/user-guide/revisions">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Revisions
                    </Link>
                </Button>

                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    END OF GUIDE
                </div>
            </div>
        </div>
    )
}
