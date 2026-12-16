"use client"

import type React from "react"
import { Suspense, useMemo, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ChevronDown, Search } from "lucide-react"
import { useCategories, usePublicArticles, usePublicIssues } from "@/hooks/use-api"
import { SearchFilters, type SearchFilterGroup } from "@/components/public/search/search-filters"
import { SearchResults, type SearchResult } from "@/components/public/search/search-results"
import type { Article } from "@/lib/types"

function SearchPageContent() {
  const searchParams = useSearchParams()
  const [queryInput, setQueryInput] = useState(searchParams.get("q") || "")
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
  const [selectedField, setSelectedField] = useState(searchParams.get("field") || "all")
  const [advancedSearch, setAdvancedSearch] = useState(false)
  const [sortBy, setSortBy] = useState("relevance")
  const [resultsPerPage, setResultsPerPage] = useState("10")
  const [page, setPage] = useState(1)
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({
    Subjects: searchParams.get("category") || "",
    Journals: "",
    "Article Types": "",
    Regions: "",
  })
  const [fromYear, setFromYear] = useState("")
  const [toYear, setToYear] = useState("")
  const [quickRange, setQuickRange] = useState("")
  const [appliedDates, setAppliedDates] = useState({ fromYear: "", toYear: "", quickRange: "" })
  const [selectedIds, setSelectedIds] = useState<number[]>([])

  const { data: categories } = useCategories()
  const { data: issues } = usePublicIssues({ per_page: 100 })
  const selectedSubject = selectedFilters.Subjects || undefined
  const selectedIssueId = selectedFilters.Journals ? Number(selectedFilters.Journals) : undefined
  const { data, isLoading, error } = usePublicArticles({
    q: searchQuery || undefined,
    page,
    per_page: Number(resultsPerPage),
    category: selectedSubject,
    issue_id: selectedIssueId,
  })

  const sourceArticles = useMemo(() => data?.data ?? [], [data?.data])
  const filterGroups: SearchFilterGroup[] = [
    {
      name: "Subjects",
      options: (categories ?? []).map((category) => ({ label: category.name, value: category.slug })),
    },
    {
      name: "Journals",
      options: (issues?.data ?? []).map((issue) => ({
        label: `Volume ${issue.volume}, Issue ${issue.number}${issue.year ? ` (${issue.year})` : ""}`,
        value: String(issue.id),
      })),
    },
    {
      name: "Article Types",
      options: Array.from(new Set(sourceArticles.map((article) => article.manuscript?.manuscript_type).filter((value): value is string => Boolean(value))))
        .map((type) => ({ label: type, value: type })),
    },
    {
      name: "Regions",
      options: Array.from(new Set(sourceArticles.flatMap(getArticleAffiliations)))
        .map((region) => ({ label: region, value: region })),
    },
  ]

  const filteredArticles = useMemo(() => {
    const filtered = sourceArticles.filter((article) => {
      if (selectedFilters["Article Types"] && article.manuscript?.manuscript_type !== selectedFilters["Article Types"]) return false
      if (selectedFilters.Regions && !getArticleAffiliations(article).includes(selectedFilters.Regions)) return false
      const date = article.published_at || article.created_at
      if (date && appliedDates.fromYear && new Date(date).getFullYear() < Number(appliedDates.fromYear)) return false
      if (date && appliedDates.toYear && new Date(date).getFullYear() > Number(appliedDates.toYear)) return false
      if (date && appliedDates.quickRange) {
        const from = new Date()
        from.setMonth(from.getMonth() - Number(appliedDates.quickRange))
        if (new Date(date) < from) return false
      }
      if (selectedField !== "all" && searchQuery) {
        const searchableText = getSearchableField(article, selectedField)
        if (!searchableText.toLowerCase().includes(searchQuery.toLowerCase())) return false
      }
      return true
    })

    if (sortBy === "newest" || sortBy === "oldest") {
      filtered.sort((a, b) => {
        const firstDate = new Date(a.published_at || a.created_at).getTime()
        const secondDate = new Date(b.published_at || b.created_at).getTime()
        return sortBy === "newest" ? secondDate - firstDate : firstDate - secondDate
      })
    } else if (sortBy === "title") {
      filtered.sort((a, b) => a.title.localeCompare(b.title))
    }

    return filtered
  }, [sourceArticles, selectedFilters, appliedDates, selectedField, searchQuery, sortBy])

  const results: SearchResult[] = filteredArticles.map((article) => {
    const authors = Array.isArray(article.authors)
      ? [...article.authors].sort((a, b) => (a.order || 0) - (b.order || 0)).map((author) => author.name).join(", ")
      : typeof article.authors === "string"
        ? article.authors
        : article.author?.name || ""
    const pageCount = article.page_start != null && article.page_end != null && article.page_end >= article.page_start
      ? article.page_end - article.page_start + 1
      : undefined
    const publishedDate = article.published_at || article.created_at
    return {
      id: article.id,
      title: article.title,
      authors,
      date: publishedDate
        ? new Date(publishedDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
        : "Date unavailable",
      abstract: article.abstract || undefined,
      volume: article.issue ? `Vol. ${article.issue.volume}` : undefined,
      issue: article.issue ? `Issue ${article.issue.number}` : undefined,
      pages: pageCount,
      doi: article.doi,
      articleType: article.manuscript?.manuscript_type || "Article",
      subjects: article.categories?.map((category) => category.name),
      subjectLinks: article.categories?.map((category) => `/search?category=${encodeURIComponent(category.slug)}`),
      region: getArticleAffiliations(article).join(", "),
      link: `/articles/${article.slug}`,
      pdfUrl: article.pdf_url || article.pdf_path,
    }
  })

  const totalResults = data?.meta?.total ?? 0
  const hasClientFilters = Boolean(
    selectedFilters["Article Types"] || selectedFilters.Regions ||
    appliedDates.fromYear || appliedDates.toYear || appliedDates.quickRange ||
    (selectedField !== "all" && searchQuery),
  )
  const displayedResultCount = hasClientFilters ? results.length : totalResults
  const totalPages = data?.meta?.last_page ?? 1
  const currentPage = data?.meta?.current_page ?? page

  const updateFilter = (group: string, value: string) => {
    setSelectedFilters((previous) => ({ ...previous, [group]: previous[group] === value ? "" : value }))
    setPage(1)
    setSelectedIds([])
  }

  const resetDates = () => {
    setFromYear("")
    setToYear("")
    setQuickRange("")
    setAppliedDates({ fromYear: "", toYear: "", quickRange: "" })
    setPage(1)
  }

  const resetFilters = () => {
    setSelectedFilters({ Subjects: "", Journals: "", "Article Types": "", Regions: "" })
    resetDates()
    setSelectedIds([])
    setPage(1)
  }

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSearchQuery(queryInput.trim())
    setPage(1)
    setSelectedIds([])
  }

  const toggleSelected = (id: number) => {
    setSelectedIds((previous) => previous.includes(id) ? previous.filter((selectedId) => selectedId !== id) : [...previous, id])
  }

  const exportSelected = () => {
    const selected = filteredArticles.filter((article) => selectedIds.includes(article.id))
    const csv = [
      ["Title", "Authors", "Publication date", "DOI", "Article URL"],
      ...selected.map((article) => [
        article.title,
        getAuthors(article),
        article.published_at || article.created_at,
        article.doi || "",
        `${window.location.origin}/articles/${article.slug}`,
      ]),
    ].map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\r\n")
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }))
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = "mjasi-search-results.csv"
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 pb-14 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
          <div className="lg:pt-1">
            <SearchFilters
              groups={filterGroups}
              selected={selectedFilters}
              onSelect={updateFilter}
              fromYear={fromYear}
              toYear={toYear}
              quickRange={quickRange}
              onFromYearChange={setFromYear}
              onToYearChange={setToYear}
              onQuickRangeChange={(range) => {
                setQuickRange(range)
                setFromYear("")
                setToYear("")
              }}
              onApplyDates={() => {
                setAppliedDates({ fromYear, toYear, quickRange })
                setPage(1)
              }}
              onResetDates={resetDates}
              onResetAll={resetFilters}
            />
          </div>

          <section aria-labelledby="search-results-title" className="min-w-0">
            <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-[11px] text-[#53627b]">
              <Link href="/home" className="hover:text-mubas-process-blue">Home</Link>
              <span aria-hidden="true">›</span>
              <span className="text-mubas-process-blue">Search Results</span>
            </nav>

            <h1 id="search-results-title" className="mb-5 text-2xl font-medium tracking-tight text-mubas-dark-blue sm:text-[28px]">
              {isLoading ? "Searching articles..." : `${displayedResultCount.toLocaleString()} Results Found`}
            </h1>

            <form onSubmit={submitSearch} className="grid gap-2 sm:grid-cols-[155px_minmax(0,1fr)_38px]">
              <label className="relative">
                <span className="sr-only">Search field</span>
                <select
                  value={selectedField}
                  onChange={(event) => {
                    setSelectedField(event.target.value)
                    setPage(1)
                  }}
                  className="h-10 w-full appearance-none bg-mubas-neutral px-3 pr-8 text-xs text-mubas-dark-blue outline-none focus:ring-2 focus:ring-mubas-process-blue"
                >
                  <option value="all">All Fields</option>
                  <option value="title">Title</option>
                  <option value="abstract">Abstract</option>
                  <option value="author">Author</option>
                  <option value="subject">Subject</option>
                  <option value="keywords">Keywords</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2" />
              </label>
              <label className="min-w-0">
                <span className="sr-only">Search by title, keyword, or subject</span>
                <input
                  value={queryInput}
                  onChange={(event) => setQueryInput(event.target.value)}
                  placeholder="Search by title, keyword, subject..."
                  className="h-10 w-full bg-mubas-neutral px-4 text-xs text-mubas-dark-blue outline-none placeholder:text-[#667085] focus:ring-2 focus:ring-mubas-process-blue"
                />
              </label>
              <button type="submit" aria-label="Search" className="flex h-10 w-full items-center justify-center bg-[#e6eef9] text-mubas-process-blue hover:bg-mubas-process-blue hover:text-white sm:w-[38px]">
                <Search className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 border-b border-[var(--border)] pb-4">
              <button
                type="button"
                role="switch"
                aria-checked={advancedSearch}
                onClick={() => setAdvancedSearch((value) => !value)}
                className="inline-flex items-center gap-2 text-xs text-mubas-dark-blue"
              >
                <span className={`relative h-5 w-10 rounded-full transition-colors ${advancedSearch ? "bg-mubas-process-blue" : "bg-[#c6ccd5]"}`}>
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${advancedSearch ? "translate-x-5" : "translate-x-0.5"}`} />
                </span>
                Advanced Search
              </button>
              {advancedSearch && (
                <p className="mt-3 text-xs leading-5 text-[#53627b]">
                  Select a field above to narrow your search. Choose a subject, journal, article type, or date range from the filters.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] py-4 text-[11px] text-[#53627b]">
              <div className="flex items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    aria-label="Select all visible search results"
                    checked={results.length > 0 && results.every((result) => selectedIds.includes(result.id))}
                    onChange={() => setSelectedIds((previous) =>
                      results.every((result) => previous.includes(result.id))
                        ? previous.filter((id) => !results.some((result) => result.id === id))
                        : Array.from(new Set([...previous, ...results.map((result) => result.id)]))
                    )}
                    className="h-4 w-4 accent-mubas-process-blue"
                  />
                  Select all
                </label>
                <button
                  type="button"
                  disabled={!selectedIds.length}
                  onClick={exportSelected}
                  className="h-8 rounded-sm bg-mubas-neutral px-3 text-[11px] text-mubas-dark-blue disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Export
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="results-per-page">Results per page</label>
                <select
                  id="results-per-page"
                  value={resultsPerPage}
                  onChange={(event) => {
                    setResultsPerPage(event.target.value)
                    setPage(1)
                  }}
                  className="h-8 bg-mubas-neutral px-2 text-xs outline-none focus:ring-2 focus:ring-mubas-process-blue"
                >
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
                <label htmlFor="sort-results" className="sr-only">Sort results</label>
                <select
                  id="sort-results"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="h-8 bg-mubas-neutral px-2 text-xs outline-none focus:ring-2 focus:ring-mubas-process-blue"
                >
                  <option value="relevance">Relevance</option>
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="title">Title</option>
                </select>
              </div>
            </div>

            {error ? (
              <p role="alert" className="py-12 text-sm text-[#53627b]">
                Unable to load articles. Please try again later.
              </p>
            ) : isLoading && !data ? (
              <div className="space-y-6 py-6" aria-label="Loading search results">
                {Array.from({ length: 5 }, (_, index) => (
                  <div key={index} className="animate-pulse border-b border-[var(--border)] pb-6">
                    <div className="h-4 w-32 bg-mubas-neutral" />
                    <div className="mt-4 h-5 w-3/4 bg-mubas-neutral" />
                    <div className="mt-3 h-4 w-1/3 bg-mubas-neutral" />
                  </div>
                ))}
              </div>
            ) : (
              <SearchResults
                results={results}
                selectedIds={selectedIds}
                onToggleSelected={toggleSelected}
              />
            )}

            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                  disabled={currentPage <= 1 || isLoading}
                  className="h-9 border border-[var(--border)] px-4 text-xs text-mubas-dark-blue disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-xs text-[#53627b]">Page {currentPage} of {totalPages}</span>
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                  disabled={currentPage >= totalPages || isLoading}
                  className="h-9 border border-[var(--border)] px-4 text-xs text-mubas-dark-blue disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}

function getArticleAffiliations(article: Article): string[] {
  const affiliations = Array.isArray(article.authors)
    ? article.authors.flatMap((author) => typeof author === "object" && author.affiliation ? [author.affiliation] : [])
    : []
  if (article.author?.affiliation) affiliations.push(article.author.affiliation)
  return Array.from(new Set(affiliations))
}

function getSearchableField(article: Article, field: string): string {
  switch (field) {
    case "title":
      return article.title
    case "abstract":
      return article.abstract || ""
    case "author":
      return getAuthors(article)
    case "subject":
      return article.categories?.map((category) => category.name).join(" ") || ""
    case "keywords":
      return article.keywords || ""
    default:
      return [article.title, article.abstract, getAuthors(article), article.keywords].filter(Boolean).join(" ")
  }
}

function getAuthors(article: Article): string {
  if (Array.isArray(article.authors)) {
    return [...article.authors]
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((author) => author.name)
      .join(", ")
  }
  return typeof article.authors === "string" ? article.authors : article.author?.name || ""
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <SearchPageContent />
    </Suspense>
  )
}
