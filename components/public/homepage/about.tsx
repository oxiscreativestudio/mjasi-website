"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function AboutAndFundingSection() {
    return (
        <section className="bg-mubas-dark-blue text-white py-16 border-b border-gray-800">
            <div className="container mx-auto">
                <div className="gap-12 max-w-3xl">

                    {/* Funding Section */}
                    <div className="pl-8">
                        <h3 className="text-5xl font-bold tracking-tighter mb-6" style={{ color: 'var(--mubas-process-blue)' }}>
                            Funding and Support
                        </h3>
                        <p className="text-gray-300 mb-8">
                            MJASI is a journal of the Malawi University of Business and Applied Sciences (MUBAS).
                            We are committed to maintaining accessibility and quality.
                        </p>

                        {/* Funding Stats */}
                        <div className="space-y-6 mb-8">
                            <div className="flex items-baseline gap-6">
                                <div className="flex-1">
                                    <div className="text-4xl font-bold text-white mb-1">100%</div>
                                    <div className="text-sm text-gray-400">PEER REVIEWED</div>
                                </div>
                                <div className="flex-1">
                                    <div className="text-4xl font-bold text-white mb-1">100%</div>
                                    <div className="text-sm text-gray-400">OPEN ACCESS</div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 space-y-3">
                            <Button asChild variant="outline" className="w-full rounded-full sm:w-auto">
                                <Link href="/about" className="flex items-center gap-2">
                                    <ArrowRight className="h-4 w-4" />
                                    Become a Reviewer
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="w-full rounded-full sm:w-auto">
                                <Link href="/submission-guide" className="flex items-center gap-2">
                                    <ArrowRight className="h-4 w-4" />
                                    Submission Guide
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="w-full rounded-full sm:w-auto">
                                <Link href="/auth/register" className="flex items-center gap-2">
                                    <ArrowRight className="h-4 w-4" />
                                    Submit Now
                                </Link>
                            </Button>
                        </div>

                        <p className="text-sm text-gray-400 mt-4">
                            Researchers don&apos;t need to pay to have their work published in our journal.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
