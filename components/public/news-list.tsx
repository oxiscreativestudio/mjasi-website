"use client"

import { useMemo, useState } from "react"
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react"
import { useNews } from "@/hooks/use-api"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { NewsCardSkeleton } from "./skeletons"
import { AnnouncementCard } from "./announcements/announcement-card"

const SORT_OPTIONS = [
    { value: "newest", label: "Newest first" },
    { value: "oldest", label: "Oldest first" },
    { value: "title-asc", label: "Title A–Z" },
    { value: "title-desc", label: "Title Z–A" },
] as const

export function NewsList() {
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState("")
    const [typeFilter, setTypeFilter] = useState<"all" | "news" | "announcement">("all")
    const [sortBy, setSortBy] = useState<(typeof SORT_OPTIONS)[number]["value"]>("newest")

    const { data, isLoading, error } = useNews({ page, per_page: 12, status: "published" })

    const filteredItems = useMemo(() => {
        const items = data?.data ?? []

        const q = search.trim().toLowerCase()
        const filtered = items.filter((item) => {
            const matchesSearch =
                !q ||
                item.title.toLowerCase().includes(q) ||
                (item.excerpt ?? "").toLowerCase().includes(q) ||
                (item.content ?? "").toLowerCase().includes(q)

            const matchesType = typeFilter === "all" || item.type === typeFilter
            return matchesSearch && matchesType
        })

        const sorted = [...filtered].sort((a, b) => {
            const dateA = new Date(a.published_at ?? a.created_at).getTime()
            const dateB = new Date(b.published_at ?? b.created_at).getTime()

            switch (sortBy) {
                case "oldest":
                    return dateA - dateB
                case "title-asc":
                    return (a.title ?? "").localeCompare(b.title ?? "")
                case "title-desc":
                    return (b.title ?? "").localeCompare(a.title ?? "")
                case "newest":
                default:
                    return dateB - dateA
            }
        })

        return sorted
    }, [data?.data, search, sortBy, typeFilter])

    const handleReset = () => {
        setSearch("")
        setTypeFilter("all")
        setSortBy("newest")
        setPage(1)
    }

    if (error) {
        return (
            <div className="text-center py-20">
                <p className="text-red-500 mb-4">Failed to load news items.</p>
                <Button onClick={() => window.location.reload()}>Try Again</Button>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4 rounded-none border border-gray-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
                <div className="flex flex-1 items-center gap-3 rounded-none border border-gray-200 bg-gray-50 px-3 py-2">
                    <Search className="h-4 w-4 text-gray-500" />
                    <input
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value)
                            setPage(1)
                        }}
                        placeholder="Search news and announcements..."
                        className="w-full border-0 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
                        aria-label="Search news items"
                    />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2 rounded-none border border-gray-200 bg-gray-50 px-3 py-2">
                        <SlidersHorizontal className="h-4 w-4 text-gray-500" />
                        <Select
                            value={typeFilter}
                            onValueChange={(value) => {
                                setTypeFilter(value as "all" | "news" | "announcement")
                                setPage(1)
                            }}
                        >
                            <SelectTrigger className="h-auto border-0 bg-transparent p-0 text-sm text-gray-700 shadow-none focus:ring-0">
                                <SelectValue placeholder="All types" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All types</SelectItem>
                                <SelectItem value="news">News</SelectItem>
                                <SelectItem value="announcement">Announcements</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center gap-2 rounded-none border border-gray-200 bg-gray-50 px-3 py-2">
                        <ArrowUpDown className="h-4 w-4 text-gray-500" />
                        <Select
                            value={sortBy}
                            onValueChange={(value) => setSortBy(value as (typeof SORT_OPTIONS)[number]["value"])}
                        >
                            <SelectTrigger className="h-auto border-0 bg-transparent p-0 text-sm text-gray-700 shadow-none focus:ring-0">
                                <SelectValue placeholder="Sort" />
                            </SelectTrigger>
                            <SelectContent>
                                {SORT_OPTIONS.map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {(search || typeFilter !== "all" || sortBy !== "newest") && (
                        <Button variant="outline" onClick={handleReset} className="border-gray-200">
                            Reset
                        </Button>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm text-gray-600">
                <p>
                    Showing <span className="font-semibold text-gray-900">{filteredItems.length}</span> result{filteredItems.length === 1 ? "" : "s"}
                </p>
                {data?.meta && (
                    <p>
                        Page <span className="font-semibold text-gray-900">{page}</span> of {data.meta.last_page}
                    </p>
                )}
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <NewsCardSkeleton key={i} />
                    ))}
                </div>
            ) : filteredItems.length > 0 ? (
                <>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filteredItems.map((item) => (
                            <AnnouncementCard
                                key={item.id}
                                title={item.title}
                                excerpt={item.excerpt || ""}
                                href={`/news/${item.slug}`}
                                imageUrl={item.cover_image_url}
                                type={item.type === "announcement" ? "announcement" : "news"}
                                date={
                                    item.published_at
                                        ? new Date(item.published_at).toLocaleDateString("en-US", {
                                            year: "numeric",
                                            month: "short",
                                            day: "numeric",
                                        })
                                        : "Recently Published"
                                }
                                readTime="5 min read"
                            />
                        ))}
                    </div>

                    {data?.meta && data.meta.last_page > 1 && (
                        <div className="flex items-center justify-center gap-4 pt-8">
                            <Button
                                variant="outline"
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="border-gray-200"
                            >
                                Previous
                            </Button>
                            <span className="text-sm font-medium text-gray-600">
                                Page {page} of {data.meta.last_page}
                            </span>
                            <Button
                                variant="outline"
                                onClick={() => setPage((p) => Math.min(data.meta.last_page, p + 1))}
                                disabled={page === data.meta.last_page}
                                className="border-gray-200"
                            >
                                Next
                            </Button>
                        </div>
                    )}
                </>
            ) : (
                <div className="border border-dashed border-gray-300 bg-gray-50 px-6 py-20 text-center">
                    <p className="text-lg font-semibold text-gray-700">No matching news found</p>
                    <p className="mt-2 text-sm text-gray-500">
                        Try adjusting the search or changing the filter to see more updates.
                    </p>
                    <Button variant="outline" onClick={handleReset} className="mt-6 border-gray-200">
                        Clear filters
                    </Button>
                </div>
            )}
        </div>
    )
}
