"use client"

import { useState } from "react"
import Link from "next/link"
import { useArticles } from "@/hooks/use-api"
import { RequireRole } from "@/components/require-role"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import {
    Search,
    MoreHorizontal,
    FileText,
    Calendar,
    ExternalLink,
    Eye,
} from "@/components/ui/icons"
import { formatAuthors } from "@/lib/helpers"
import { CategoryBadge } from "@/components/ui/category-badge"

export default function ManagingEditorArticlesPage() {
    const [page, setPage] = useState(1)
    const [searchQuery, setSearchQuery] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState("")

    // Debounce search
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value)
        const timeoutId = setTimeout(() => {
            setDebouncedSearch(e.target.value)
            setPage(1)
        }, 500)
        return () => clearTimeout(timeoutId)
    }

    const { data: articlesData, isLoading } = useArticles({
        page,
        q: debouncedSearch,
        per_page: 20,
    })

    return (
        <RequireRole roles={["managing_editor", "super-admin"]}>
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 flex items-center justify-center border border-mubas-process-blue bg-mubas-process-blue">
                                <FileText className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold" style={{ color: "#25215d" }}>
                                    Published Articles
                                </h1>
                                <p className="text-gray-600">
                                    Manage published content and metadata.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <Card className="border bg-white border-gray-100 rounded-none">
                    <CardHeader className="border-b border-gray-100 pb-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>
                                    All Articles
                                </CardTitle>
                                <p className="text-sm text-gray-600 mt-1">
                                    {articlesData?.meta
                                        ? `${articlesData.meta.total} articles found • Page ${articlesData.meta.current_page} of ${articlesData.meta.last_page}`
                                        : "Loading articles..."}
                                </p>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="pt-6">
                        {/* Search & Filters */}
                        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 mb-8">
                            <div className="lg:col-span-3">
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                    <Input
                                        placeholder="Search by title, author, or keyword..."
                                        value={searchQuery}
                                        onChange={handleSearch}
                                        className="pl-12 py-3 border border-gray-300 focus:border-gray-400 rounded-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {isLoading ? (
                            <div className="flex justify-center py-20">
                                <LoadingSpinner size="lg" />
                            </div>
                        ) : !articlesData?.data?.length ? (
                            <div className="bg-white border p-12 text-center rounded-none border-gray-200 border-dashed">
                                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900">No Articles Found</h3>
                                <p className="text-gray-500 mt-1">
                                    {debouncedSearch ? "Try adjusting your search terms." : "Articles published from manuscripts will appear here."}
                                </p>
                            </div>
                        ) : (
                            <div className="border border-gray-200 rounded-none overflow-hidden">
                                <Table>
                                    <TableHeader className="bg-gray-50">
                                        <TableRow>
                                            <TableHead className="w-[400px] text-mubas-dark-blue font-bold">Article Details</TableHead>
                                            <TableHead className="text-mubas-dark-blue font-bold">Issue</TableHead>
                                            <TableHead className="text-mubas-dark-blue font-bold">Publication Date</TableHead>
                                            <TableHead className="text-mubas-dark-blue font-bold">Status</TableHead>
                                            <TableHead className="text-right text-mubas-dark-blue font-bold">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {articlesData.data.map((article) => (
                                            <TableRow key={article.id} className="group hover:bg-gray-50/50">
                                                <TableCell className="align-top py-4">
                                                    <div className="space-y-2">
                                                        <Link href={`/dashboard/managing-editor/articles/${article.slug}`} className="font-bold text-mubas-dark-blue hover:underline line-clamp-2 leading-snug">
                                                            {article.title}
                                                        </Link>
                                                        <div className="text-sm text-gray-600 flex items-center gap-2">
                                                            <span className="font-medium text-gray-500">{formatAuthors(article.authors) || article.author?.name || "Unknown Author"}</span>
                                                        </div>
                                                        {article.doi && (
                                                            <div className="text-xs text-gray-400 font-mono">DOI: {article.doi}</div>
                                                        )}
                                                        <div className="flex flex-wrap gap-1 mt-1">
                                                            {article.categories?.map(cat => (
                                                                <CategoryBadge key={cat.id} category={cat} className="text-[10px] px-1.5 py-0" />
                                                            ))}
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="align-top py-4">
                                                    {article.issue ? (
                                                        <div className="flex items-center gap-2">
                                                            <Badge variant="outline" className="rounded-full font-normal bg-mubas-process-blue text-white py-2 px-4 border-blue-200/0 hover:bg-mubas-process-blue/90">
                                                                Vol {article.issue.volume}, No {article.issue.number}
                                                            </Badge>
                                                        </div>
                                                    ) : (
                                                        <span className="text-gray-400 text-sm italic">Unassigned</span>
                                                    )}
                                                </TableCell>
                                                <TableCell className="align-top py-4">
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Calendar className="h-3.5 w-3.5" />
                                                        <span>{article.published_at ? new Date(article.published_at).toLocaleDateString() : 'N/A'}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="align-top py-4">
                                                    <Badge className={`rounded-none font-normal ${article.published_at && new Date(article.published_at) > new Date()
                                                        ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                                                        : "bg-green-100 text-green-800 hover:bg-green-200"
                                                        }`}>
                                                        {article.published_at && new Date(article.published_at) > new Date() ? 'Scheduled' : 'Published'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="align-top py-4 text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0 rounded-none hover:bg-gray-100">
                                                                <span className="sr-only">Open menu</span>
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end" className="rounded-none border-gray-200 bg-gray-50">
                                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                            <DropdownMenuItem asChild>
                                                                <Link href={`/dashboard/editor/articles/${article.slug}`}>
                                                                    <Eye className="mr-2 h-4 w-4" />
                                                                    View Details
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem asChild>
                                                                <a href={article.pdf_url} target="_blank" rel="noopener noreferrer">
                                                                    <ExternalLink className="mr-2 h-4 w-4" />
                                                                    Open PDF
                                                                </a>
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>

                                {/* Pagination */}
                                <div className="flex items-center justify-between px-4 py-4 border-t border-gray-100 bg-gray-50">
                                    <div className="text-sm text-gray-500">
                                        Page {articlesData.meta?.current_page || 1} of {articlesData.meta?.last_page || 1}
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setPage((p: number) => Math.max(1, p - 1))}
                                            disabled={page === 1}
                                            className="rounded-none bg-white border-gray-300"
                                        >
                                            Previous
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setPage((p: number) => p + 1)}
                                            disabled={page >= (articlesData.meta?.last_page || 1)}
                                            className="rounded-none bg-white border-gray-300"
                                        >
                                            Next
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </RequireRole>
    )
}
