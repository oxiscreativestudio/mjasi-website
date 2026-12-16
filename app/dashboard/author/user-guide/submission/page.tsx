"use client"

import React from "react"
import { ArrowLeft, ArrowRight, FileUp, ListChecks, Info } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function AuthorSubmissionPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">3. SUBMITTING A MANUSCRIPT</h2>

                <div className="space-y-12">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.1 CREATING A NEW SUBMISSION
                        </h3>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-4xl mb-8">
                            The submission process is handled through a structured flow that communicates directly with the editorial office. Follow these steps to ensure your manuscript is correctly registered.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            {[
                                { step: "1", title: "START SUBMISSION", desc: "Log in and navigate to your dashboard. Click the 'Submit Manuscript' button to initiate the process." },
                                { step: "2", title: "CORE DETAILS", desc: "Enter your manuscript title, abstract, and relevant keywords as they appear in your final document." },
                                { step: "3", title: "AUTHOR INFO", desc: "Add all authors, their affiliations, and ORCID iDs. Clearly mark the corresponding author." },
                                { step: "4", title: "FILE UPLOAD", desc: "Upload your main manuscript file (anonymized for review) and any supplementary materials." },
                                { step: "5", title: "FINAL REVIEW", desc: "Carefully check all metadata against your uploaded files. Ensure no information is missing." },
                                { step: "6", title: "SUBMIT", desc: "Confirm your submission. You will receive an automated confirmation email once successful." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-6 items-start group">
                                    <div className="w-12 h-12 bg-gradient-to-br from-mubas-process-blue/25 to-white flex items-center justify-center shrink-0 group-hover:bg-mubas-gold/5 transition-colors">
                                        <span className="text-lg font-bold text-mubas-process-blue">{item.step}</span>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-mubas-dark-blue uppercase mb-1">{item.title}</h4>
                                        <p className="text-sm font-medium text-gray-500 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            3.2 REQUIRED METADATA
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="p-8 bg-gradient-to-br from-mubas-process-blue/15 to-white flex flex-col gap-4">
                                <ListChecks className="w-8 h-8 text-mubas-process-blue stroke-1" />
                                <h4 className="text-sm font-bold text-mubas-dark-blue uppercase">AUTHOR DETAILS</h4>
                                <ul className="space-y-2 list-none p-0 m-0">
                                    {["Full Legal Names", "Institutional Affiliations", "Academic Positions"].map((text, i) => (
                                        <li key={i} className="text-sm font-medium text-gray-500">• {text}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-8 bg-gradient-to-br from-mubas-gold/25 to-white flex flex-col gap-4">
                                <Info className="w-8 h-8 text-mubas-gold stroke-1" />
                                <h4 className="text-sm font-bold text-mubas-dark-blue uppercase">IDENTIFIERS</h4>
                                <ul className="space-y-2 list-none p-0 m-0">
                                    {["ORCID iDs", "Researcher IDs", "Primary Contact Email"].map((text, i) => (
                                        <li key={i} className="text-sm font-medium text-gray-500">• {text}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-8 bg-gradient-to-br from-mubas-dark-blue/5 to-white flex flex-col gap-4">
                                <FileUp className="w-8 h-8 text-mubas-dark-blue stroke-1" />
                                <h4 className="text-sm font-bold text-mubas-dark-blue uppercase">CO-AUTHORS</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    All co-authors must be listed during submission. The corresponding author is responsible for obtaining their approval.
                                </p>
                            </div>
                        </div>
                    </section>

                    <div className="mt-12 p-8 bg-gradient-to-r from-mubas-gold/25 to-white flex items-start gap-6">
                        <div className="p-2 bg-[#edd899] shrink-0">
                            <Info className="w-4 h-4 text-mubas-dark-blue" />
                        </div>
                        <p className="text-sm font-medium text-gray-600 leading-relaxed m-0">
                            <strong>NOTE:</strong> Ensure your main manuscript file does not contain author names or affiliations if the journal uses blind peer review. These details should be provided separately in the metadata and title page.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-8 flex justify-between items-center">
                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/author/user-guide/account-access">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Account & Access
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/author/user-guide/management">
                        Next: Managing & Decisions
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
