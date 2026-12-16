"use client"

import { useState } from "react"
import { useAuthors } from "@/hooks/use-api"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Search, Users } from "@/components/ui/icons"
import { AuthorCard } from "@/components/public/author-card"

export function AuthorsList() {
    const [search, setSearch] = useState("")
    const [searchQuery, setSearchQuery] = useState("")
    const [page, setPage] = useState(1)

    const { data, isLoading, error } = useAuthors({
        q: searchQuery || undefined,
        page,
        per_page: 12,
    })

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        setSearchQuery(search)
        setPage(1)
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 text-sm">Unable to load authors. Please try again later.</p>
            </div>
        )
    }

    return (
        <div>
            {/* Search */}
            <div className="mb-8">
                <form onSubmit={handleSearch} className="flex gap-2 max-w-2xl mx-auto">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            type="text"
                            placeholder="Search authors by name or expertise..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-9 border-gray-300 focus:border-mubas-process-blue focus:ring-mubas-process-blue"
                        />
                    </div>
                    <Button type="submit" className="bg-mubas-dark-blue hover:bg-mubas-dark-blue/90">
                        Search
                    </Button>
                </form>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center py-12">
                    <LoadingSpinner size="lg" />
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {data?.data?.map((author) => (
                            <AuthorCard
                                key={author.id}
                                author={{
                                    id: author.id,
                                    name: author.name,
                                    email: author.email,
                                    affiliation: undefined, // Add when available in API
                                    expertise: undefined, // Add when available in API
                                    avatar: author.avatar,
                                    publication_count: undefined, // Add when available in API
                                }}
                                variant="grid"
                                showLink={true}
                            />
                        ))}
                    </div>

                    {(!data?.data || data.data.length === 0) && (
                        <div className="text-center py-12 text-gray-500">
                            <Users className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                            <p className="text-lg font-medium mb-1">No authors found</p>
                            <p className="text-sm">Try adjusting your search criteria</p>
                        </div>
                    )}

                    {/* Pagination */}
                    {data?.meta && data.meta.last_page > 1 && (
                        <div className="flex items-center justify-center gap-2 mt-8">
                            <Button
                                variant="outline"
                                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                                size="sm"
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                            >
                                Previous
                            </Button>
                            <span className="text-sm text-gray-600 px-4">
                                Page {data.meta.current_page} of {data.meta.last_page}
                            </span>
                            <Button
                                variant="outline"
                                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                                size="sm"
                                onClick={() => setPage((p) => Math.min(data.meta.last_page, p + 1))}
                                disabled={page === data.meta.last_page}
                            >
                                Next
                            </Button>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}
