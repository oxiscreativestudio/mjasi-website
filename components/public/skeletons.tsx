"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

export function NewsCardSkeleton() {
    return (
        <Card className="relative border-none overflow-hidden h-[450px] flex p-4 flex-col justify-end rounded-none">
            <Skeleton className="absolute inset-0 w-full h-full" />
            <div className="relative z-10 p-8 flex flex-col h-full justify-between w-full">
                <div className="flex justify-start">
                    <Skeleton className="h-6 w-32" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-8 w-full" />
                    <div className="pt-2">
                        <Skeleton className="h-4 w-32" />
                    </div>
                </div>
            </div>
        </Card>
    )
}

export function ArticleCardSkeleton() {
    return (
        <Card className="flex flex-col border-gray-200">
            <CardContent className="p-6 flex flex-col flex-1">
                <div className="flex-1 space-y-3">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-3/4" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                    </div>
                </div>
                <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-3 w-32" />
                        </div>
                    </div>
                    <Skeleton className="h-6 w-24" />
                </div>
            </CardContent>
        </Card>
    )
}

export function AnnouncementCardSkeleton() {
    return (
        <Card className="overflow-hidden border-gray-200">
            <Skeleton className="h-48 w-full" />
            <CardContent className="p-6 space-y-4">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-16 w-full" />
                <div className="flex items-center justify-between pt-4">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-20" />
                </div>
            </CardContent>
        </Card>
    )
}

export function CurrentIssueSkeleton() {
    return (
        <section className="py-16 lg:py-24 bg-gray-50 border-b border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 items-start">
                    <div className="w-full lg:w-1/3 space-y-6">
                        <Skeleton className="aspect-[3/4] w-full max-w-sm mx-auto lg:mx-0 rounded-sm" />
                        <div className="space-y-3 max-w-sm mx-auto lg:mx-0">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    </div>
                    <div className="w-full lg:w-2/3 space-y-8">
                        <div className="space-y-4">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-6 w-2/3" />
                            <Skeleton className="h-4 w-48" />
                        </div>
                        <div className="space-y-6">
                            <Skeleton className="h-6 w-48 border-b pb-2" />
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="space-y-3">
                                    <Skeleton className="h-6 w-full" />
                                    <Skeleton className="h-4 w-48" />
                                    <div className="flex gap-3">
                                        <Skeleton className="h-4 w-16" />
                                        <Skeleton className="h-4 w-16" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export function NewsDetailSkeleton() {
    return (
        <article className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <Skeleton className="h-4 w-24 mb-8" />
            <header className="mb-8 space-y-4">
                <div className="flex items-center gap-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-4 w-32" />
                </div>
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-8 w-2/3" />
            </header>
            <Skeleton className="aspect-video w-full mb-12 rounded-none" />
            <div className="space-y-6 mb-12">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-5/6" />
            </div>
            <div className="border-t pt-8 flex gap-4">
                <Skeleton className="h-9 w-32" />
                <Skeleton className="h-9 w-32" />
            </div>
        </article>
    )
}

export function ArticleDetailSkeleton() {
    return (
        <div className="max-w-4xl mx-auto">
            <Skeleton className="h-4 w-24 mb-6" />
            <article>
                <header className="mb-8 space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <div className="flex gap-6">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-40" />
                    </div>
                </header>
                <Skeleton className="h-10 w-40 mb-8" />
                <Card>
                    <CardContent className="p-6 space-y-4">
                        <Skeleton className="h-6 w-32" />
                        <div className="space-y-3">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                        </div>
                    </CardContent>
                </Card>
                <div className="mt-8 pt-8 border-t">
                    <Skeleton className="h-4 w-64" />
                </div>
            </article>
        </div>
    )
}

export function IssueListItemSkeleton() {
    return (
        <div className="py-6 border-gray-200">
            <div className="space-y-3">
                <Skeleton className="h-6 w-1/3" />
                <div className="flex gap-4">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-24" />
                </div>
            </div>
        </div>
    )
}
