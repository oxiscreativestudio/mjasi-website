"use client"

import { useState } from "react"
import { useNews } from "@/hooks/use-api"
import { api } from "@/lib/api"
import type { NewsItem, NewsType } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useToast } from "@/hooks/use-toast"
import {
    Calendar,
    Edit,
    Eye,
    Globe,
    Megaphone,
    Newspaper,
    Plus,
    Trash2,
} from "@/components/ui/icons"
import Link from "next/link"
import { mutate } from "swr"
import Image from "next/image"

type TypeFilter = "all" | NewsType

const TYPE_TABS: { value: TypeFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "news", label: "News" },
    { value: "announcement", label: "Announcements" },
]

const STATUS_COLORS: Record<string, string> = {
    published: "bg-green-100 text-green-700",
    draft: "bg-gray-100 text-gray-600",
}

function TypeBadge({ type }: { type: NewsType }) {
    if (type === "announcement") {
        return (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                <Megaphone className="h-3 w-3" />
                Announcement
            </span>
        )
    }
    return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
            <Newspaper className="h-3 w-3" />
            News
        </span>
    )
}

export function NewsTable({ basePath = "/dashboard/managing-editor" }: { basePath?: string }) {
    const { toast } = useToast()
    const [typeFilter, setTypeFilter] = useState<TypeFilter>("all")
    const [page, setPage] = useState(1)
    const [actionIds, setActionIds] = useState<Set<number>>(new Set())

    const { data, isLoading, error } = useNews({
        page,
        per_page: 10,
        type: typeFilter === "all" ? undefined : typeFilter,
    })

    function setActing(id: number, acting: boolean) {
        setActionIds((prev) => {
            const next = new Set(prev)
            acting ? next.add(id) : next.delete(id)
            return next
        })
    }

    async function handleDelete(item: NewsItem) {
        if (!confirm(`Delete "${item.title}"? This cannot be undone.`)) return
        setActing(item.id, true)
        try {
            await api.delete(`/news/${item.id}`)
            await mutate((key: unknown) => typeof key === "string" && key.startsWith("/news"), undefined, { revalidate: true })
            toast({ title: "Deleted", description: `"${item.title}" was deleted.` })
        } catch (err: any) {
            toast({ title: "Delete failed", description: err?.message ?? "Unknown error.", variant: "destructive" })
        } finally {
            setActing(item.id, false)
        }
    }

    async function handlePublish(item: NewsItem) {
        setActing(item.id, true)
        try {
            await api.post(`/news/${item.id}/publish`, {})
            await mutate((key: unknown) => typeof key === "string" && key.startsWith("/news"), undefined, { revalidate: true })
            toast({ title: "Published", description: `"${item.title}" is now live.` })
        } catch (err: any) {
            toast({ title: "Publish failed", description: err?.message ?? "Unknown error.", variant: "destructive" })
        } finally {
            setActing(item.id, false)
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex gap-1 border border-gray-200 p-0.5 bg-gray-50">
                    {TYPE_TABS.map((tab) => (
                        <button
                            key={tab.value}
                            onClick={() => { setTypeFilter(tab.value); setPage(1) }}
                            className={`px-4 py-1.5 text-sm font-medium transition-colors ${typeFilter === tab.value
                                ? "bg-white shadow-sm text-mubas-dark-blue"
                                : "text-gray-500 hover:text-gray-800"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
                <Button asChild className="rounded-none bg-mubas-dark-blue hover:bg-mubas-process-blue">
                    <Link href={`${basePath}/news/create`}>
                        <Plus className="h-4 w-4 mr-2" />
                        New Item
                    </Link>
                </Button>
            </div>

            {/* Table */}
            <div className="border border-gray-200 bg-white divide-y divide-gray-100">
                {isLoading ? (
                    <div className="flex justify-center py-12"><LoadingSpinner /></div>
                ) : error ? (
                    <div className="text-center py-12 text-red-500">Failed to load news items.</div>
                ) : !data?.data?.length ? (
                    <div className="text-center py-12 text-gray-500">
                        No {typeFilter === "all" ? "" : typeFilter} items found.
                    </div>
                ) : (
                    data.data.map((item) => {
                        const isActing = actionIds.has(item.id)
                        return (
                            <div key={item.id} className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                                {/* Cover thumbnail */}
                                <div className="w-16 h-12 flex-shrink-0 bg-gray-100 border border-gray-200 overflow-hidden">
                                    {item.cover_image_url ? (
                                        <Image
                                            src={item.cover_image_url}
                                            alt={item.title}
                                            width={64}
                                            height={48}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Newspaper className="h-5 w-5 text-gray-300" />
                                        </div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                                        <TypeBadge type={item.type} />
                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[item.status] ?? "bg-gray-100 text-gray-600"}`}>
                                            {item.status}
                                        </span>
                                        {item.is_featured && (
                                            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                    <p className="font-semibold text-gray-900 text-sm line-clamp-1">{item.title}</p>
                                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                                        <Calendar className="h-3 w-3" />
                                        {item.published_at
                                            ? new Date(item.published_at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
                                            : "Not published"}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    {item.status !== "published" && (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="rounded-none text-green-700 border-green-200 hover:bg-green-50 hover:border-green-400"
                                            onClick={() => handlePublish(item)}
                                            disabled={isActing}
                                        >
                                            <Globe className="h-3.5 w-3.5 mr-1" />
                                            Publish
                                        </Button>
                                    )}
                                    <Button size="sm" variant="outline" className="rounded-none px-2" asChild>
                                        <Link href={`/news/${item.slug}`} target="_blank">
                                            <Eye className="h-3.5 w-3.5" />
                                        </Link>
                                    </Button>
                                    <Button size="sm" variant="outline" className="rounded-none px-2" asChild>
                                        <Link href={`${basePath}/news/${item.id}/edit`}>
                                            <Edit className="h-3.5 w-3.5" />
                                        </Link>
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="rounded-none px-2 text-red-500 border-red-200 hover:bg-red-50 hover:border-red-400"
                                        onClick={() => handleDelete(item)}
                                        disabled={isActing}
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </Button>
                                </div>
                            </div>
                        )
                    })
                )}
            </div>

            {/* Pagination */}
            {data?.meta && data.meta.last_page > 1 && (
                <div className="flex items-center justify-center gap-4">
                    <Button variant="outline" className="rounded-none" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
                        Previous
                    </Button>
                    <span className="text-sm text-gray-600">Page {page} of {data.meta.last_page}</span>
                    <Button variant="outline" className="rounded-none" onClick={() => setPage(p => Math.min(data.meta.last_page, p + 1))} disabled={page === data.meta.last_page}>
                        Next
                    </Button>
                </div>
            )}
        </div>
    )
}
