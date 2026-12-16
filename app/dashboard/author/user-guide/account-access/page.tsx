"use client"

import React from "react"
import { ArrowLeft, ArrowRight, UserPlus, LogIn, ShieldCheck } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const SectionMarker = () => (
    <span className="inline-block w-1.5 h-1.5 bg-mubas-gold mr-3" />
)

export default function AuthorAccountAccessPage() {
    return (
        <div className="p-10 lg:p-16 max-w-5xl">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-6 uppercase tracking-tight">2. ACCOUNT & ACCESS</h2>

                <div className="space-y-12">
                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.1 REGISTERING AN ACCOUNT
                        </h3>
                        <p className="text-sm font-medium text-gray-500 leading-relaxed max-w-4xl mb-6">
                            To submit a manuscript, authors must first register for an account. We recommend using an institutional or professional email address to ensure reliable communication.
                        </p>

                        <div className="p-10 bg-gradient-to-b from-mubas-process-blue/10 to-white">
                            <h4 className="text-sm font-bold text-mubas-dark-blue uppercase mb-6 tracking-widest">REGISTRATION STEPS</h4>
                            <div className="space-y-6">
                                {[
                                    { step: "01", title: "VALID EMAIL", desc: "Use a primary email address that you check regularly for editorial notifications." },
                                    { step: "02", title: "SECURE PASSWORD", desc: "Create a unique, strong password to protect your submissions and personal data." },
                                    { step: "03", title: "VERIFICATION", desc: "Complete any required email verification steps to activate your author profile." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6">
                                        <span className="text-2xl font-bold text-mubas-process-blue tabular-nums">{item.step}</span>
                                        <div>
                                            <p className="text-sm font-bold text-mubas-dark-blue mb-1">{item.title}</p>
                                            <p className="text-sm font-medium text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase flex items-center">
                            <SectionMarker />
                            2.2 LOGGING IN
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="p-8 bg-gradient-to-b from-mubas-process-blue/10 to-white flex flex-col gap-4">
                                <LogIn className="w-12 h-12 text-mubas-process-blue stroke-1" />
                                <h4 className="text-base font-bold text-mubas-dark-blue">SYSTEM ACCESS</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Access the system using your registered components. Ensure you are using the correct portal for Authors to see your relevant dashboard items.
                                </p>
                            </div>
                            <div className="p-8 bg-gradient-to-b from-mubas-gold/20 to-white flex flex-col gap-4">
                                <ShieldCheck className="w-12 h-12 text-mubas-gold stroke-1" />
                                <h4 className="text-base font-bold text-mubas-dark-blue">CREDENTIAL SAFETY</h4>
                                <p className="text-sm font-medium text-gray-500 leading-relaxed">
                                    Keep your login credentials confidential. Do not share your account access with others, even co-authors. Each author should maintain their own profile.
                                </p>
                            </div>
                        </div>
                    </section>

                    <div className="p-10 bg-mubas-dark-blue text-white flex items-center justify-between gap-8 group">
                        <div className="max-w-lg">
                            <h3 className="text-2xl font-bold mb-2 uppercase tracking-tight">NEED AN ACCOUNT?</h3>
                            <p className="text-sm font-medium text-white/60 leading-relaxed">
                                If you don't have an account yet, you can register through the main portal. Registration only takes a few minutes.
                            </p>
                        </div>
                        <Button
                            asChild
                            variant="outline"
                            className="rounded-full border-white/20 text-white hover:bg-mubas-process-blue hover:text-white px-8 py-4 text-sm font-semibold uppercase tracking-wide transition-all bg-transparent h-auto border-2 shrink-0 group-hover:border-mubas-process-blue"
                        >
                            <Link href="/auth/register">
                                REGISTER NOW
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-8 flex justify-between items-center">
                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/author/user-guide/introduction">
                        <ArrowLeft className="mr-3 w-4 h-4" />
                        Previous: Introduction
                    </Link>
                </Button>

                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-mubas-process-blue text-mubas-dark-blue hover:bg-mubas-process-blue hover:text-white px-8 py-3 text-sm font-medium transition-all bg-transparent h-auto"
                >
                    <Link href="/dashboard/author/user-guide/submission">
                        Next: Submitting a Manuscript
                        <ArrowRight className="ml-3 w-4 h-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
