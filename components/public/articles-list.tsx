"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Search, FileText, SlidersHorizontal } from "lucide-react"
import { usePublicArticles, usePublicIssues, useDownloadArticle } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { PublicArticleCard } from "./article-card"

export function ArticlesList() {
  const [search, setSearch] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [issueId, setIssueId] = useState<number | undefined>()
  const [page, setPage] = useState(1)
  const { data: issues } = usePublicIssues({ per_page: 100 })
  const { data, isLoading, error } = usePublicArticles({ q: searchQuery || undefined, issue_id: issueId, page, per_page: 10 })
  const { trigger: downloadArticle } = useDownloadArticle()
  const { toast } = useToast()

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault()
    setSearchQuery(search)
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
    <div>
      <div className="mb-8 border-y border-[var(--border)] py-5">
        <form onSubmit={submitSearch} className="grid gap-3 md:grid-cols-[1fr_220px_auto]">
          <label className="relative">
            <span className="sr-only">Search articles</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Title, author or keyword" className="h-11 w-full border border-[var(--border)] pl-10 pr-3 text-sm outline-none focus:border-mubas-process-blue" />
          </label>
          <label>
            <span className="sr-only">Filter by issue</span>
            <select value={issueId?.toString() || "all"} onChange={(event) => { setIssueId(event.target.value === "all" ? undefined : Number(event.target.value)); setPage(1) }} className="h-11 w-full border border-[var(--border)] bg-white px-3 text-sm outline-none focus:border-mubas-process-blue">
              <option value="all">All issues</option>
              {issues?.data?.map((issue) => <option key={issue.id} value={issue.id}>Vol. {issue.volume}, Issue {issue.number} ({issue.year})</option>)}
            </select>
          </label>
          <button type="submit" className="h-11 bg-mubas-dark-blue px-6 text-sm font-bold text-white hover:bg-mubas-process-blue">Search</button>
        </form>
      </div>

      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-[#666666]">
          <span className="font-bold text-mubas-dark-blue">{data?.meta?.total ?? 0}</span> publications
        </p>
        <span className="hidden items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#666666] sm:flex"><SlidersHorizontal className="h-3.5 w-3.5" /> Most recent</span>
      </div>

      {error ? (
        <div className="border-y border-[var(--border)] py-12 text-sm text-[#666666]">Unable to load articles. Please try again later.</div>
      ) : isLoading ? (
        <div className="space-y-0">{Array.from({ length: 5 }).map((_, index) => <div key={index} className="border-b border-[var(--border)] py-8"><div className="h-5 w-3/4 animate-pulse bg-mubas-neutral" /></div>)}</div>
      ) : (
        <>
          {data?.data?.length ? data.data.map((article) => (
            <PublicArticleCard key={article.id} article={article} onDownload={(item) => handleDownload(item.id, item.slug)} />
          )) : (
            <div className="border-y border-[var(--border)] py-16 text-center">
              <FileText className="mx-auto h-8 w-8 text-[#666666]" />
              <p className="mt-3 font-bold text-mubas-dark-blue">No articles found</p>
              <Link href="/articles" className="mt-2 inline-block text-sm text-mubas-process-blue">Clear search and filters</Link>
            </div>
          )}

          {data?.meta && data.meta.last_page > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page === 1} className="h-10 border border-[var(--border)] px-4 text-sm disabled:opacity-40">Previous</button>
              <span className="text-sm text-[#666666]">Page {data.meta.current_page} of {data.meta.last_page}</span>
              <button type="button" onClick={() => setPage((value) => Math.min(data.meta.last_page, value + 1))} disabled={page === data.meta.last_page} className="h-10 border border-[var(--border)] px-4 text-sm disabled:opacity-40">Next</button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
