'use client'

import Link from "next/link"
import { TrendingUp, BookOpen } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"

export function CTASection() {
    return (
        <section className="py-20 bg-mubas-process-blue">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl">
                    <div className="w-16 h-1 bg-mubas-gold mb-8"></div>

                    <h2 className="text-3xl max-w-xl capitalize lg:text-5xl font-semibold mb-3 tracking-tight text-mubas-white">
                        Be a part of Our Academic Community
                    </h2>

                    <p className="text-lg text-gray-100 mb-6 max-w-xl leading-relaxed">
                        Contribute to advancing applied sciences and innovation through scholarly research
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="/auth/register">
                            <Button className="px-10 py-4 font-bold tracking-wide border group">
                                Submit Your Research
                                <TrendingUp className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>

                        <Link href="/articles">
                            <Button
                                variant="outline"
                                className="px-10 py-4 font-bold tracking-wide border-2 group"
                                style={{ borderColor: "#25215d", color: "#25215d" }}
                            >
                                Browse Articles
                                <BookOpen className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}