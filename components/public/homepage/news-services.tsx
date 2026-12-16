"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "@/components/ui/icons"

import { Button } from "@/components/ui/button"
import { useNews } from "@/hooks/use-api"

export function NewsServiceSection() {
    const { data, isLoading, error } = useNews()
    const news = data?.data?.slice(0, 3) || []

    return (
        <section className="bg-mubas-dark-blue/5 py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <h3 className="text-sm font-semibold tracking-wide text-gray-700 mb-12">
                    NEWS & UPDATES
                </h3>

                {/* News Grid */}
                {error ? (
                    <div className="text-muted-foreground text-sm py-8 text-center">
                        Unable to load news updates.
                    </div>
                ) : isLoading ? (
                    <div className="text-muted-foreground text-sm py-8 text-center">Loading news...</div>
                ) : news.length === 0 ? (
                    <div className="text-muted-foreground text-sm py-8 text-center">
                        No recent news available.
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                        {news.map((item) => (
                            <Link key={item.id} href={`/news/${item.slug}`} className="group">
                                <div className="pb-4 border-b border-gray-300 mb-4">
                                    <p className="text-xs font-semibold text-gray-600">
                                        {item.published_at
                                            ? new Date(item.published_at).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })
                                            : "Unpublished"}
                                    </p>
                                </div>
                                {item.cover_image_url ? (
                                    <div className="relative h-[15em] w-full overflow-hidden bg-mubas-process-blue/10">
                                        <Image
                                            src={item.cover_image_url}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="h-[15em] w-full bg-mubas-process-blue/10" />
                                )}
                                <h4 className="text-xl mt-3 font-semibold text-mubas-dark-blue leading-[120%] group-hover:text-mubas-dark-blue/80 transition-colors mb-2 line-clamp-3">
                                    {item.title}
                                </h4>
                                {item.excerpt && (
                                    <p className="text-sm text-gray-600 line-clamp-3">{item.excerpt}</p>
                                )}
                            </Link>
                        ))}
                    </div>
                )}

                {/* View All Button */}
                <Button asChild variant="outline" className="border-mubas-process-blue text-gray-900 hover:bg-mubas-process-blue hover:text-white">
                    <Link href="/news" className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4" />
                        <p className="font-semibold">All News Articles</p>
                    </Link>
                </Button>
            </div>
        </section>
    )
}
