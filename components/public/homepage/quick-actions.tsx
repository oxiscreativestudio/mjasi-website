'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileText, ArrowRight, BookOpen, AlertCircle } from "@/components/ui/icons"

export function QuickActionsSection() {
    return (
        <section className="bg-mubas-dark-blue py-12 border-b border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Action 1: Submit Manuscript */}
                    <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors group">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-mubas-process-blue/20 rounded-lg">
                                <FileText className="h-6 w-6 text-mubas-process-blue" />
                            </div>
                            <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Submit Manuscript</h3>
                        <p className="text-gray-400 text-sm mb-6">
                            Ready to publish? Submit your research through our online submission system.
                        </p>
                        <Button variant="secondary" className="w-full bg-mubas-process-blue text-white hover:bg-blue-600 border-none" asChild>
                            <Link href="/auth/register">Submit Now</Link>
                        </Button>
                    </div>

                    {/* Action 2: View Current Issue */}
                    <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors group">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-mubas-gold/20 rounded-lg">
                                <BookOpen className="h-6 w-6 text-mubas-gold" />
                            </div>
                            <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Current Issue</h3>
                        <p className="text-gray-400 text-sm mb-6">
                            Explore the latest articles, case studies, and reviews in Volume 1, Issue 2.
                        </p>
                        <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white hover:text-mubas-dark-blue" asChild>
                            <Link href="/issues/current">Read Issue</Link>
                        </Button>
                    </div>

                    {/* Action 3: Author Guidelines */}
                    <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors group">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-white/10 rounded-lg">
                                <AlertCircle className="h-6 w-6 text-white" />
                            </div>
                            <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Author Guidelines</h3>
                        <p className="text-gray-400 text-sm mb-6">
                            Prepare your manuscript according to our standards before submission.
                        </p>
                        <Button variant="ghost" className="w-full text-white hover:bg-white/10 hover:text-white justify-start pl-0 group-hover:pl-2 transition-all" asChild>
                            <Link href="/authors/guidelines" className="flex items-center gap-2">
                                View Guidelines <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                </div>
            </div>
        </section>
    )
}
