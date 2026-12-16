"use client"

import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useIssue, useRemoveArticleFromIssue, useManuscripts, useAddArticleToIssue } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { mutate } from "swr"
import { ArrowLeft, BookOpen, Trash2, Plus, Loader2 } from "@/components/ui/icons"
import { formatAuthors } from "@/lib/helpers"
import { useState } from "react"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

type PageProps = {
    params: Promise<{
        id: string
    }>
}

export default function EditorIssueArticlesPage({ params }: PageProps) {
    return (
        <RequireRole roles={["editor", "super-admin"]}>
            <ArticleManagerWrapper params={params} />
        </RequireRole>
    )
}

import { use } from "react"

function ArticleManagerWrapper({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    return <IssueArticles issueSlug={id} />
}

type IssueArticlesProps = {
    issueSlug: string
}

function IssueArticles({ issueSlug }: IssueArticlesProps) {
    const { issue, isLoading, error } = useIssue(issueSlug)
    const { data: manuscripts } = useManuscripts({ status: "accepted" })
    const { toast } = useToast()

    // Hooks for adding/removing
    const { trigger: removeArticle, isMutating: removing } = useRemoveArticleFromIssue()
    const { trigger: addArticle, isMutating: adding } = useAddArticleToIssue()

    const [selectedManuscript, setSelectedManuscript] = useState("")

    const handleRemove = async (articleId: number | string) => {
        if (!confirm("Remove this article from the issue? The article itself will be deleted/unassigned.")) {
            return
        }
        try {
            await removeArticle({ articleId })
            toast({
                title: "Article removed",
                description: "The article has been removed from this issue.",
            })
            mutate((key) => typeof key === "string" && key.includes("/issues"))
        } catch {
            toast({
                title: "Failed to remove article",
                description: "Please try again.",
                variant: "destructive",
            })
        }
    }

    const handleAdd = async () => {
        if (!selectedManuscript || !issue?.id) return

        try {
            await addArticle({
                manuscript_id: Number.parseInt(selectedManuscript),
                issue_id: issue.id,
            })
            toast({
                title: "Article added",
                description: "Manuscript added to issue successfully.",
            })
            setSelectedManuscript("")
            mutate((key) => typeof key === "string" && key.includes("/issues"))
        } catch {
            toast({
                title: "Failed to add article",
                description: "Please try again.",
                variant: "destructive",
            })
        }
    }

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <LoadingSpinner size="lg" />
            </div>
        )
    }

    if (error || !issue) {
        return (
            <div className="space-y-4 py-12 text-center">
                <p className="text-muted-foreground">Unable to load issue articles.</p>
                <Button variant="outline" asChild className="rounded-none">
                    <Link href="/dashboard/editor/issues">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to issues
                    </Link>
                </Button>
            </div>
        )
    }

    const articles = issue.articles ?? []

    // Filter manuscripts to exclude ones already in the issue
    const existingIds = articles.map((article) => article.id)
    const availableManuscripts = manuscripts?.data?.filter((m) => !existingIds.includes(m.id)) || []

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            <Link
                href={`/dashboard/editor/issues/${issue.slug ?? issue.id}`}
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                style={{ color: '#1782c5' }}
            >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to issue
            </Link>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main List */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="rounded-none shadow-none" style={{ borderColor: '#edd899' }}>
                        <CardHeader className="flex flex-row items-center gap-3 bg-gray-50/50 border-b border-gray-100">
                            <div className="w-10 h-10 flex items-center justify-center bg-mubas-dark-blue">
                                <BookOpen className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <CardTitle className="text-mubas-dark-blue">Articles in this issue</CardTitle>
                                <CardDescription>
                                    Manage the line-up of articles assigned to this issue.
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-6">
                            <div>
                                <p className="text-sm font-medium text-mubas-dark-blue">
                                    {issue.title || `Volume ${issue.volume}, Issue ${issue.number}`}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Volume {issue.volume}, Number {issue.number}
                                    {issue.year && <> &middot; {issue.year}</>}
                                </p>
                                <Badge className="mt-2 capitalize text-xs rounded-none bg-mubas-process-blue text-white">{issue.status}</Badge>
                            </div>

                            {articles.length === 0 && (
                                <Alert className="bg-gray-50 rounded-none border-gray-200">
                                    <AlertDescription>
                                        No articles have been attached to this issue yet.
                                    </AlertDescription>
                                </Alert>
                            )}

                            {articles.length > 0 && (
                                <div className="space-y-3">
                                    {articles.map((article) => (
                                        <div
                                            key={article.id}
                                            className="border rounded-none p-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between hover:bg-gray-50 transition-colors"
                                            style={{ borderColor: '#edd899' }}
                                        >
                                            <div className="space-y-1">
                                                <p className="font-semibold text-mubas-dark-blue">{article.title}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {formatAuthors(article.authors) || article.author?.name || "Unknown Author"}
                                                </p>
                                                {article.doi && (
                                                    <p className="text-xs text-muted-foreground">DOI: {article.doi}</p>
                                                )}
                                            </div>
                                            <div className="flex gap-2">
                                                {article.slug && (
                                                    <Button variant="outline" size="sm" asChild className="rounded-none border-mubas-process-blue text-mubas-process-blue hover:bg-mubas-process-blue hover:text-white">
                                                        <Link href={`/articles/${article.slug}`} target="_blank">View</Link>
                                                    </Button>
                                                )}
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="text-destructive border-destructive hover:bg-red-50 rounded-none"
                                                    onClick={() => handleRemove(article.id)}
                                                    disabled={removing}
                                                >
                                                    <Trash2 className="h-4 w-4 mr-1" />
                                                    Remove
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar: Add Article */}
                <div>
                    <Card className="rounded-none shadow-none sticky top-6">
                        <CardHeader className="bg-gray-50/50 border-b border-gray-100">
                            <CardTitle className="text-lg text-mubas-dark-blue flex items-center gap-2">
                                <Plus className="h-5 w-5" />
                                Add Article
                            </CardTitle>
                            <CardDescription>Assign an accepted manuscript</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Select Manuscript</label>
                                <Select value={selectedManuscript} onValueChange={setSelectedManuscript}>
                                    <SelectTrigger className="rounded-none">
                                        <SelectValue placeholder="Select manuscript..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {availableManuscripts.length === 0 ? (
                                            <SelectItem value="none" disabled>No accepted manuscripts</SelectItem>
                                        ) : (
                                            availableManuscripts.map((m) => (
                                                <SelectItem key={m.id} value={m.id.toString()}>
                                                    {m.title}
                                                </SelectItem>
                                            ))
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button
                                className="w-full rounded-none bg-mubas-process-blue hover:bg-mubas-dark-blue"
                                disabled={adding || !selectedManuscript}
                                onClick={handleAdd}
                            >
                                {adding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Add to Issue
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
