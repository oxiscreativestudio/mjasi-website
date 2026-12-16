'use client'

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "@/components/ui/icons"

interface SearchHeaderProps {
    searchQuery: string
    onSearchChange: (query: string) => void
    selectedField: string
    onFieldChange: (field: string) => void
    sortBy: string
    onSortChange: (sort: string) => void
    resultsPerPage: string
    onResultsPerPageChange: (count: string) => void
}

export function SearchHeader({
    searchQuery,
    onSearchChange,
    selectedField,
    onFieldChange,
    sortBy,
    onSortChange,
    resultsPerPage,
    onResultsPerPageChange
}: SearchHeaderProps) {
    return (
        <section className="bg-white border-b border-gray-200 py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                        Search Articles
                    </label>
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <Input
                                type="text"
                                placeholder="Enter keywords..."
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Search In
                        </label>
                        <Select value={selectedField} onValueChange={onFieldChange}>
                            <SelectTrigger className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Fields</SelectItem>
                                <SelectItem value="title">Title</SelectItem>
                                <SelectItem value="abstract">Abstract</SelectItem>
                                <SelectItem value="author">Author</SelectItem>
                                <SelectItem value="keywords">Keywords</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Sort By
                        </label>
                        <Select value={sortBy} onValueChange={onSortChange}>
                            <SelectTrigger className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="newest">Newest First</SelectItem>
                                <SelectItem value="oldest">Oldest First</SelectItem>
                                <SelectItem value="relevance">Relevance</SelectItem>
                                <SelectItem value="title">Title (A-Z)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Results Per Page
                        </label>
                        <Select value={resultsPerPage} onValueChange={onResultsPerPageChange}>
                            <SelectTrigger className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="10">10</SelectItem>
                                <SelectItem value="25">25</SelectItem>
                                <SelectItem value="50">50</SelectItem>
                                <SelectItem value="100">100</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
        </section>
    )
}
