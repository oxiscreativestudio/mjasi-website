"use client"

import { use } from "react"
import Link from "next/link"
import { useState } from "react"
import { useArticleById, useDeleteArticle, useDownloadArticle } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { RequireRole } from "@/components/require-role"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import {
    ArrowLeft,
    FileText,
    Calendar,
    Download,
    ExternalLink,
    BookOpen,
    Trash2,
    AlertCircle
} from "@/components/ui/icons"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"
import { formatAuthors } from "@/lib/helpers"
import { DeleteConfirmationDialog } from "@/components/ui/delete-confirmation-dialog"

export default function AdminArticleDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const router = useRouter()
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

    const { data: article, isLoading } = useArticleById(id)
    const { trigger: deleteArticle, isMutating: isDeleting } = useDeleteArticle()
    const { trigger: downloadArticle, isMutating: isDownloading } = useDownloadArticle()
    const { toast } = useToast()

    const handleDelete = async () => {
        await deleteArticle({ articleId: article!.id })
        router.push("/dashboard/super-admin/articles")
    }

    const handleDownload = async () => {
        if (!article) return
        try {
            await downloadArticle({
                articleId: article.id,
                filename: `${article.slug}.pdf`
            })
        } catch (err: any) {
            toast({
                title: "Download Failed",
                description: err.message || "Could not download the article.",
                variant: "destructive"
            })
        }
    }

    if (isLoading) {
        return (
            <RequireRole roles={["super-admin"]}>
                <div className="flex justify-center py-20">
                    <LoadingSpinner size="lg" />
                </div>
            </RequireRole>
        )
    }

    if (!article) {
        return (
            <RequireRole roles={["super-admin"]}>
                <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                    <AlertCircle className="h-10 w-10 mb-4 text-gray-300" />
                    <h2 className="text-xl font-bold text-gray-700">Article not found</h2>
                    <Button asChild className="mt-4 rounded-none" variant="outline">
                        <Link href="/dashboard/super-admin/articles">Back to Articles</Link>
                    </Button>
                </div>
            </RequireRole>
        )
    }

    return (
        <RequireRole roles={["super-admin"]}>
            <div className="max-w-5xl mx-auto space-y-6">
                <Link
                    href="/dashboard/super-admin/articles"
                    className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-mubas-dark-blue transition-colors font-medium group"
                >
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Articles
                </Link>

                {/* Header Section */}
                <div className="flex items-start justify-between border-b pb-6 border-gray-200">
                    <div className="max-w-3xl">
                        <h1 className="text-3xl font-bold text-mubas-dark-blue leading-tight mb-3">
                            {article.title}
                        </h1>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                            <span className="font-medium text-gray-900">{formatAuthors(article.authors) || article.author?.name || "Unknown Author"}</span>
                            <span className="h-1 w-1 rounded-full bg-gray-300" />
                            <div className="flex items-center gap-1.5">
                                <Calendar className="h-4 w-4 text-gray-400" />
                                <span>{article.published_at ? new Date(article.published_at).toLocaleDateString(undefined, {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                }) : 'N/A'}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {article.id && (
                            <Button
                                onClick={handleDownload}
                                disabled={isDownloading}
                                className="rounded-none bg-mubas-dark-blue hover:bg-mubas-process-blue"
                            >
                                {isDownloading ? (
                                    <LoadingSpinner size="sm" className="mr-2" />
                                ) : (
                                    <Download className="mr-2 h-4 w-4" />
                                )}
                                Download PDF
                            </Button>
                        )}

                        <Button
                            variant="destructive"
                            className="rounded-none"
                            onClick={() => setDeleteDialogOpen(true)}
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </Button>

                        <DeleteConfirmationDialog
                            open={deleteDialogOpen}
                            onOpenChange={setDeleteDialogOpen}
                            onConfirm={handleDelete}
                            itemName={article.title}
                            isDeleting={isDeleting}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="rounded-none border-gray-200 shadow-none">
                            <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-3">
                                <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <FileText className="h-4 w-4 text-gray-500" />
                                    Abstract
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <p className="leading-relaxed text-gray-700 whitespace-pre-wrap">
                                    {article.abstract || "No abstract available."}
                                </p>
                            </CardContent>
                        </Card>

                        {/* PDF Previewer could go here if we want an iframe */}
                        <Card className="rounded-none border-gray-200 shadow-none">
                            <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-3">
                                <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <ExternalLink className="h-4 w-4 text-gray-500" />
                                    Preview
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 bg-gray-100 h-[600px] flex items-center justify-center">
                                <iframe
                                    src={`${article.pdf_url}#toolbar=0`}
                                    className="w-full h-full"
                                    title="PDF Preview"
                                />
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="rounded-none border-gray-200 shadow-none">
                            <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-3">
                                <CardTitle className="text-base font-bold text-gray-900">Metadata</CardTitle>
                            </CardHeader>
                            <CardContent className="pt-4 space-y-4">
                                <div>
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">DOI</span>
                                    <p className="font-mono text-sm text-mubas-process-blue mt-1">
                                        {article.doi || "N/A"}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Pages</span>
                                        <p className="text-sm font-medium mt-1">
                                            {article.page_start} - {article.page_end}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Views</span>
                                        <p className="text-sm font-medium mt-1">
                                            {article.views ?? 0}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Issue</span>
                                    {article.issue ? (
                                        <div className="mt-2 p-3 bg-blue-50 border border-blue-100 rounded-none">
                                            <Link href={`/dashboard/super-admin/issues/${article.issue.id}`} className="font-bold text-blue-800 hover:underline block">
                                                Vol {article.issue.volume}, No {article.issue.number}
                                            </Link>
                                            <span className="text-xs text-blue-600 block mt-1">{article.issue.year}</span>
                                        </div>
                                    ) : (
                                        <p className="text-sm text-gray-500 mt-1 italic">Unassigned</p>
                                    )}
                                </div>

                                <div>
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Keywords</span>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {article.keywords ? (
                                            article.keywords.split(',').map((kw, i) => (
                                                <Badge key={i} variant="secondary" className="rounded-none font-normal text-xs bg-gray-100 text-gray-600">
                                                    {kw.trim()}
                                                </Badge>
                                            ))
                                        ) : (
                                            <span className="text-sm text-gray-400 italic">None</span>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </RequireRole>
    )
}
