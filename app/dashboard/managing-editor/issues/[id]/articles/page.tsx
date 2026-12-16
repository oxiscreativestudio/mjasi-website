"use client"

import { use } from "react"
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
import { useIssue, useRemoveArticleFromIssue } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { mutate } from "swr"
import { ArrowLeft, BookOpen, Trash2 } from "@/components/ui/icons"
import { formatAuthors } from "@/lib/helpers"

type PageProps = {
  params: Promise<{
    id: string
  }>
}

export default function IssueArticlesPage({ params }: PageProps) {
  const { id } = use(params)

  return (
    <RequireRole roles={["super-admin", "chief_editor", "managing_editor"]}>
      <IssueArticles issueSlug={id} />
    </RequireRole>
  )
}

type IssueArticlesProps = {
  issueSlug: string
}

function IssueArticles({ issueSlug }: IssueArticlesProps) {
  const { issue, isLoading, error } = useIssue(issueSlug)
  const { toast } = useToast()
  const { trigger: removeArticle, isMutating } = useRemoveArticleFromIssue()

  const handleRemove = async (articleId: number | string) => {
    if (!confirm("Remove this article from the issue? The article itself will be deleted.")) {
      return
    }
    try {
      await removeArticle({ articleId })
      toast({
        title: "Article removed",
        description: "The article has been removed from this issue.",
      })
      mutate((key) => typeof key === "string" && key.startsWith("/issues"))
      mutate((key) => typeof key === "string" && key.startsWith("/articles"))
    } catch {
      toast({
        title: "Failed to remove article",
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
        <Button variant="outline" asChild>
          <Link href="/dashboard/managing-editor/issues">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to issues
          </Link>
        </Button>
      </div>
    )
  }

  const articles = issue.articles ?? []

  return (
    <div className="space-y-6">
      <Link
        href={`/dashboard/managing-editor/issues/${issue.id}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        style={{ color: '#1782c5' }}
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to issue
      </Link>

      <Card style={{ borderColor: '#edd899' }}>
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center rounded" style={{ backgroundColor: '#25215d' }}>
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div>
            <CardTitle style={{ color: '#25215d' }}>Articles in this issue</CardTitle>
            <CardDescription>
              Manage the line-up of articles assigned to this issue.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium" style={{ color: '#25215d' }}>
              {issue.title || `Volume ${issue.volume}, Issue ${issue.number}`}
            </p>
            <p className="text-xs text-muted-foreground">
              Volume {issue.volume}, Number {issue.number}
              {issue.year && <> &middot; {issue.year}</>}
            </p>
            <Badge className="mt-2 capitalize text-xs" style={{ backgroundColor: '#1782c5', color: '#ffffff' }}>{issue.status}</Badge>
          </div>

          {articles.length === 0 && (
            <Alert style={{ backgroundColor: '#f4f2f2' }}>
              <AlertDescription>
                No articles have been attached to this issue yet.
              </AlertDescription>
            </Alert>
          )}

          {articles.length > 0 && (
            <div className="space-y-3">
              {articles.map((article: any) => (
                <div
                  key={article.id}
                  className="border border-border rounded p-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between"
                  style={{ borderColor: '#edd899' }}
                >
                  <div className="space-y-1">
                    <p className="font-semibold" style={{ color: '#25215d' }}>{article.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatAuthors(article.authors) || article.author?.name || "Unknown Author"}
                    </p>
                    {article.doi && (
                      <p className="text-xs text-muted-foreground">DOI: {article.doi}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {article.slug && (
                      <Button variant="outline" size="sm" asChild style={{ borderColor: '#1782c5' }}>
                        <Link href={`/articles/${article.slug}`}>View</Link>
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive border-destructive"
                      onClick={() => handleRemove(article.id)}
                      disabled={isMutating}
                      style={{ borderColor: '#ef4444' }}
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
  )
}