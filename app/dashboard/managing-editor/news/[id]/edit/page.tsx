"use client"

import { RequireRole } from "@/components/require-role"
import { NewsForm } from "@/components/dashboard/news/news-form"
import { useNewsItem } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ArrowLeft, Edit } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useParams } from "next/navigation"

export default function EditNewsPage() {
    const params = useParams()
    const id = params.id as string
    const { data: newsItem, isLoading, error } = useNewsItem(id)

    return (
        <RequireRole roles={["managing_editor", "managing_director", "super-admin"]}>
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6">
                    <Button asChild variant="link" className="mb-4 pl-0 text-gray-500">
                        <Link href="/dashboard/managing-editor/news">
                            <ArrowLeft className="h-4 w-4 mr-1" />
                            Back to News
                        </Link>
                    </Button>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 flex items-center justify-center bg-mubas-process-blue">
                            <Edit className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-mubas-dark-blue">Edit News Item</h1>
                            <p className="text-gray-600">Update the content and settings for this item</p>
                        </div>
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>
                ) : error || !newsItem ? (
                    <div className="text-center py-20 text-red-500">
                        Could not load this news item. It may have been deleted.
                    </div>
                ) : (
                    <NewsForm newsItem={newsItem} />
                )}
            </div>
        </RequireRole>
    )
}
