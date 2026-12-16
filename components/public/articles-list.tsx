"use client"

import type React from "react"
import { useState } from "react"
import { FileText, Search } from "@/components/ui/icons"
import { usePublicArticles, usePublicIssues, useCategories, useDownloadArticle } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { PublicArticleCard } from "./article-card"
import { HeroSection } from "@/components/shared"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const resultsPerPage = 12

export function ArticlesList() {
  const [search, setSearch] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [issueId, setIssueId] = useState("")
  const [category, setCategory] = useState("")
  const [page, setPage] = useState(1)
  const { data: issues } = usePublicIssues({ per_page: 100 })
  const { data: categories } = useCategories()
  const { data, isLoading, error } = usePublicArticles({
    q: searchQuery || undefined,
    issue_id: issueId ? Number(issueId) : undefined,
    category: category || undefined,
    page,
    per_page: resultsPerPage,
  })
  const { trigger: downloadArticle } = useDownloadArticle()
  const { toast } = useToast()

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSearchQuery(search.trim())
    setPage(1)
  }

  const handleDownload = async (articleId: number | string, slug: string) => {
    try {
      await downloadArticle({ articleId, filename: `${slug}.pdf` })
    } catch (err: unknown) {
      toast({ title: "Download failed", description: err instanceof Error ? err.message : "Could not download the article.", variant: "destructive" })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <HeroSection
        title="Browse Articles"
        description="Search and browse peer-reviewed research published in the Malawi Journal of Applied Sciences and Innovation."
        imageSrc="/mjasi-images/hero-2.jpg"
        imageAlt="Researchers and academics gathered in a university lecture hall"
      >
        <form onSubmit={submitSearch} role="search" className="flex w-full max-w-xl">
          <label className="sr-only" htmlFor="articles-search">Search articles</label>
          <input
            id="articles-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search title, author, or keyword"
            className="h-11 min-w-0 flex-1 border border-gray-200 bg-white px-4 text-sm text-mubas-dark-blue outline-none placeholder:text-gray-500 focus:border-mubas-process-blue focus:ring-2 focus:ring-mubas-process-blue/20"
          />
          <button type="submit" aria-label="Search articles" className="flex h-11 w-12 shrink-0 items-center justify-center bg-mubas-process-blue text-white transition-colors hover:bg-mubas-dark-blue">
            <Search className="size-4" aria-hidden="true" />
          </button>
        </form>
      </HeroSection>

      <section aria-label="Article search results" className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mb-6 flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="text-xs font-medium text-[#53627b]">
              <label htmlFor="articles-subject-filter">Subject</label>
              <Select
                value={category || "all"}
                onValueChange={(value) => { setCategory(value === "all" ? "" : value); setPage(1) }}
              >
                <SelectTrigger id="articles-subject-filter" className="mt-1 w-full min-w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All subjects</SelectItem>
                  {categories?.map((item) => <SelectItem key={item.id} value={item.slug}>{item.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="text-xs font-medium text-[#53627b]">
              <label htmlFor="articles-issue-filter">Journal issue</label>
              <Select
                value={issueId || "all"}
                onValueChange={(value) => { setIssueId(value === "all" ? "" : value); setPage(1) }}
              >
                <SelectTrigger id="articles-issue-filter" className="mt-1 w-full min-w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All issues</SelectItem>
                  {issues?.data?.map((issue) => (
                    <SelectItem key={issue.id} value={String(issue.id)}>
                      Volume {issue.volume}, Issue {issue.number} ({issue.year})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <p className="shrink-0 text-sm text-[#53627b]">
            <span className="font-semibold text-mubas-dark-blue">{data?.meta?.total ?? 0}</span> articles
          </p>
        </div>

        {error ? (
          <div role="alert" className="border-y border-[var(--border)] py-12 text-sm text-[#53627b]">
            Unable to load articles. Please try again later.
          </div>
        ) : isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="min-h-72 animate-pulse rounded-md border border-gray-200 bg-mubas-neutral/50 p-5">
                <div className="h-5 w-28 bg-gray-200" />
                <div className="mt-6 h-5 w-full bg-gray-200" />
                <div className="mt-2 h-5 w-3/4 bg-gray-200" />
                <div className="mt-5 h-3 w-1/2 bg-gray-200" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {data?.data?.length ? (
              <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {data.data.map((article) => (
                  <PublicArticleCard
                    key={article.id}
                    article={article}
                    variant="catalog"
                    onDownload={(item) => handleDownload(item.id, item.slug)}
                  />
                ))}
              </div>
            ) : (
              <div className="border-y border-[var(--border)] py-16 text-center">
                <FileText className="mx-auto size-8 text-[#758198]" aria-hidden="true" />
                <p className="mt-3 font-semibold text-mubas-dark-blue">No articles found</p>
                <p className="mt-1 text-sm text-[#53627b]">Try a different search or adjust the subject and issue filters.</p>
              </div>
            )}

            {data?.meta && data.meta.last_page > 1 && (
              <div className="mt-8 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                  disabled={page === 1 || isLoading}
                  className="h-10 border border-[var(--border)] px-4 text-sm text-mubas-dark-blue disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-sm text-[#53627b]">Page {data.meta.current_page} of {data.meta.last_page}</span>
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.min(data.meta!.last_page, value + 1))}
                  disabled={page === data.meta.last_page || isLoading}
                  className="h-10 border border-[var(--border)] px-4 text-sm text-mubas-dark-blue disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}
