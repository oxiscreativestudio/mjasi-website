'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, User, BookOpen, MapPin, ArchiveRestore, UserPen } from "@/components/ui/icons"

export function HomepageAboutSection() {
    

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                

                {/* Header Content */}
                <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-10 pt-10">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-mubas-dark-blue mb-2 uppercase">
                            A Peer-Reviewed Academic Publication Dedicated To Advancing Knowledge.
                        </h2>
                    </div>
                    <div className="max-w-lg mt-auto">
                        <p className="text-gray-600 text-sm leading-relaxed">
                            We are committed to keeping our services accessible, with a focus on rigorous peer review and transparent editorial processes. Our journal maintains the highest standards of academic integrity and scholarly excellence.
                        </p>
                    </div>
                </div>

                {/* 3 Columns / Quick Actions */}
                <div className="grid md:grid-cols-3 gap-8">

                    {/* Submit Manuscript */}
                    <div className="group">
                        <div className="w-12 h-12 rounded-full border border-mubas-process-blue flex items-center justify-center mb-6 text-mubas-process-blue group-hover:bg-mubas-process-blue group-hover:text-white transition-colors">
                            <ArchiveRestore className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Submit Manuscript</h3>
                        <p className="text-gray-600 text-sm mb-6 min-h-[40px]">
                            Ready to publish? Submit your research through our online submission system.
                        </p>
                        <Button className="w-full bg-mubas-process-blue hover:bg-blue-600 text-white rounded-none h-12" asChild>
                            <Link href="/auth/register">
                                Submit Manuscript <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    {/* Current Issue */}
                    <div className="group">
                        <div className="w-12 h-12 rounded-full border border-mubas-process-blue flex items-center justify-center mb-6 text-mubas-process-blue group-hover:bg-mubas-process-blue group-hover:text-white transition-colors">
                            <BookOpen className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Current Volumes</h3>
                        <p className="text-gray-600 text-sm mb-6 min-h-[40px]">
                            Explore the latest articles, case studies, and reviews in Volume 1, Issue 2.
                        </p>
                        <Button className="w-full bg-mubas-process-blue hover:bg-blue-600 text-white rounded-none h-12" asChild>
                            <Link href="/issues">
                                View Current Issue <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    {/* Author Guidelines */}
                    <div className="group">
                        <div className="w-12 h-12 rounded-full border border-mubas-process-blue flex items-center justify-center mb-6 text-mubas-process-blue group-hover:bg-mubas-process-blue group-hover:text-white transition-colors">
                            <UserPen className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Author Guidelines</h3>
                        <p className="text-gray-600 text-sm mb-6 min-h-[40px]">
                            Prepare your manuscript according to our standards before submission.
                        </p>
                        <Button className="w-full bg-mubas-process-blue hover:bg-blue-600 text-white rounded-none h-12" asChild>
                            <Link href="/authors/guidelines">
                                View Guidelines <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                </div>

            </div>
        </section>
    )
}
