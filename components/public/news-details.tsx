"use client"

import { useNewsItem, useDownloadNewsCover } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User, Download, Share2 } from "@/components/ui/icons"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

import { NewsDetailSkeleton } from "./skeletons"
import Image from "next/image"

export function NewsDetails() {
    const params = useParams()
    const slug = params.slug as string
    const { data: news, isLoading, error } = useNewsItem(slug)
    const { trigger: downloadCover, isMutating: isDownloading } = useDownloadNewsCover()
    const { toast } = useToast()

    const handleDownloadCover = async () => {
        if (!news) return
        try {
            await downloadCover({
                newsId: news.id,
                filename: `${news.slug}-cover.jpg`
            })
        } catch (err: any) {
            toast({
                title: "Download Failed",
                description: err.message || "Could not download the cover image.",
                variant: "destructive"
            })
        }
    }

    if (isLoading) {
        return <NewsDetailSkeleton />
    }

    if (error || !news) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold mb-4">News Not Found</h2>
                <p className="text-muted-foreground mb-8">The news article you are looking for does not exist or has been moved.</p>
                <Button asChild variant="outline">
                    <Link href="/news">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to News
                    </Link>
                </Button>
            </div>
        )
    }

    return (
        <article className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            {/* Back Link */}
            <Link
                href="/news"
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to News
            </Link>

            {/* Header */}
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold tracking-wider text-mubas-process-blue uppercase">
                        {news.type === "announcement" ? "📢 Announcement" : "📰 News"}
                    </span>
                    <span className="text-gray-300">•</span>
                    {news.published_at && (
                        <span className="text-sm text-gray-500">
                            {new Date(news.published_at).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </span>
                    )}
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                    {news.title}
                </h1>
                {news.excerpt && (
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed italic">
                        {news.excerpt}
                    </p>
                )}
            </header>

            {/* Featured Image */}
            {news.cover_image_url && (
                <div className="mb-12 relative group">
                    <div className="aspect-video overflow-hidden bg-gray-100 rounded-none border border-gray-200">
                        <Image
                            src={news.cover_image_url}
                            alt={news.title}
                            width={1200}
                            height={675}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                            size="sm"
                            variant="secondary"
                            className="bg-white/90 backdrop-blur-sm shadow-lg"
                            onClick={handleDownloadCover}
                            disabled={isDownloading}
                        >
                            <Download className="h-4 w-4 mr-2" />
                            Download Image
                        </Button>
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed mb-12">
                {news.content?.split('\n').map((paragraph, idx) => (
                    <p key={idx} className="mb-6">{paragraph}</p>
                )) || <p>No content available.</p>}
            </div>

            <div className="border-t border-gray-200 pt-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="sm" className="gap-2" onClick={() => window.print()}>
                        <Download className="h-4 w-4" />
                        Save as PDF
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                        <Share2 className="h-4 w-4" />
                        Share
                    </Button>
                </div>
            </div>
        </article>
    )
}
