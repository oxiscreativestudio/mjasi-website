"use client"

import Link from "next/link"
import Image from "next/image"
import { useNews } from "@/hooks/use-api"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ArrowRight, Calendar, User } from "@/components/ui/icons"

export function FeaturedNewsSection() {
    const { data, isLoading } = useNews({ status: 'published', per_page: 5 })

    // Filter featured items locally if API doesn't support is_featured filter yet
    const featuredItems = data?.data?.filter(item => item.is_featured) || []

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <LoadingSpinner size="lg" />
            </div>
        )
    }

    if (featuredItems.length === 0) return null

    const mainFeatured = featuredItems[0]
    const secondaryFeatured = featuredItems.slice(1, 4)

    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-8">
                    <div className="max-w-xl">
                        <Badge className="bg-mubas-gold text-mubas-dark-blue mb-4 rounded-none hover:bg-mubas-gold/90">
                            Featured Highlights
                        </Badge>
                        <h2 className="text-4xl font-bold uppercase tracking-tighter text-mubas-dark-blue leading-tight">
                            Stay Updated with MJASI News
                        </h2>
                    </div>
                    <Button asChild variant="link" className="text-mubas-process-blue p-0 h-auto font-semibold text-lg hover:no-underline group">
                        <Link href="/news" className="flex items-center gap-2">
                            Explore All News <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Featured Item */}
                    <div className="lg:col-span-8 group">
                        <Link href={`/news/${mainFeatured.slug}`} className="block relative h-full overflow-hidden">
                            <Image
                                src={mainFeatured.cover_image_url || "/mjasi-images/hero-background.jpg"}
                                alt={mainFeatured.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-mubas-dark-blue/90 via-mubas-dark-blue/20 to-transparent" />
                            <div className="absolute bottom-0 left-0 p-8 text-white">
                                <span className="inline-block px-3 py-1 bg-mubas-process-blue text-xs font-bold uppercase tracking-wider mb-4">
                                    {mainFeatured.type}
                                </span>
                                <h3 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 line-clamp-2 group-hover:text-mubas-gold transition-colors">
                                    {mainFeatured.title}
                                </h3>
                                <div className="flex items-center gap-6 text-sm text-gray-300">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-mubas-gold" />
                                        {new Date(mainFeatured.published_at || mainFeatured.created_at).toLocaleDateString('en-US', {
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <User className="h-4 w-4 text-mubas-gold" />
                                        Editorial Team
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Secondary Featured Items */}
                    <div className="lg:col-span-4 space-y-8">
                        {secondaryFeatured.length > 0 ? (
                            secondaryFeatured.map((item) => (
                                <div key={item.id} className="group border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                                    <Link href={`/news/${item.slug}`} className="block">
                                        <span className="text-xs font-bold text-mubas-process-blue uppercase tracking-widest mb-2 block">
                                            {item.type}
                                        </span>
                                        <h4 className="text-xl font-bold leading-tight text-mubas-dark-blue mb-3 group-hover:text-mubas-process-blue transition-colors line-clamp-2">
                                            {item.title}
                                        </h4>
                                        <div className="flex items-center text-sm text-gray-500 gap-4">
                                            <span className="flex items-center gap-1.5">
                                                <Calendar className="h-3.5 w-3.5" />
                                                {new Date(item.published_at || item.created_at).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric'
                                                })}
                                            </span>
                                            <span className="w-1 h-1 bg-gray-300 rounded-full" />
                                            <span>5 min read</span>
                                        </div>
                                    </Link>
                                </div>
                            ))
                        ) : (
                            // Placeholder if not enough featured items
                            <div className="bg-gray-50 p-8 border border-gray-100 h-full flex flex-col justify-center">
                                <h4 className="font-bold text-lg mb-4 text-mubas-dark-blue">Join Our Community</h4>
                                <p className="text-gray-600 text-sm mb-6">
                                    Subscribe to our newsletter to receive the latest news, call for papers, and editorial updates directly in your inbox.
                                </p>
                                <Button className="bg-mubas-dark-blue rounded-none hover:bg-black">
                                    Subscribe Now
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
