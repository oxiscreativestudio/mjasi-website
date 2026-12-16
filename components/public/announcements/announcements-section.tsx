"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Bell, Calendar } from "@/components/ui/icons"
import { AnnouncementCard } from "./announcement-card"
import { useNews } from "@/hooks/use-api"
import { AnnouncementCardSkeleton } from "../skeletons"

export function AnnouncementsSection() {
    const { data, isLoading } = useNews({ per_page: 3, status: 'published' })
    const newsItems = data?.data || []

    return (
        <section className="py-16 bg-gray-50/50 border-b border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">


                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <AnnouncementCardSkeleton key={i} />
                        ))}
                    </div>
                ) : newsItems.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                        {newsItems.map((item) => (
                            <AnnouncementCard
                                key={item.id}
                                type={item.type as any}
                                title={item.title}
                                excerpt={item.excerpt || ""}
                                imageUrl={item.cover_image_url}
                                href={`/news/${item.slug}`}
                                date={item.published_at ? new Date(item.published_at).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                }) : new Date(item.created_at).toLocaleDateString()}
                                readTime="5 min read"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white border border-dashed border-gray-300 mb-10">
                        <p className="text-gray-500 italic">No recent news or updates available.</p>
                    </div>
                )}

                {/* Bottom Actions */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="outline" className="border-mubas-process-blue text-mubas-process-blue hover:bg-mubas-process-blue/10 rounded-none border-2" asChild>
                        <Link href="/announcements" className="flex items-center gap-2">
                            View More News <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>

                    <Button className="bg-mubas-process-blue hover:bg-mubas-process-blue/90 text-white rounded-none flex items-center gap-2" asChild>
                        <Link href="/announcements/subscribe">
                            Subscribe for Updates <Bell className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
