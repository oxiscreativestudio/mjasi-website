"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { Calendar, FileText, Search } from "@/components/ui/icons"
import { HeroSection } from "@/components/shared"
import { usePublicIssues } from "@/hooks/use-api"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function IssuesList() {
  const [search, setSearch] = useState("")
  const [year, setYear] = useState("")
  const [page, setPage] = useState(1)
  const { data, isLoading, error } = usePublicIssues({
    year: year ? Number(year) : undefined,
    page,
    per_page: 100,
  })

  const filteredIssues = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return data?.data ?? []
    return (data?.data ?? []).filter((issue) => [
      issue.title,
      issue.theme,
      String(issue.year),
      String(issue.volume),
      String(issue.number),
    ].some((value) => value?.toLowerCase().includes(query)))
  }, [data?.data, search])

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 15 }, (_, index) => currentYear - index)

  return (
    <div className="min-h-screen bg-white">
      <HeroSection
        title="Journal Issues"
        description="Browse published volumes and issues from the Malawi Journal of Applied Sciences and Innovation."
        imageSrc="/mjasi-images/hero-3.jpg"
        imageAlt="University graduates and academics gathered at a ceremony"
      >
        <label className="relative block w-full max-w-xl">
          <span className="sr-only">Search journal issues</span>
          <input
            type="search"
            value={search}
            onChange={(event) => { setSearch(event.target.value); setPage(1) }}
            placeholder="Search issues by title, theme, or volume"
            className="h-11 w-full border border-gray-200 bg-white py-2 pl-4 pr-11 text-sm text-mubas-dark-blue outline-none placeholder:text-gray-500 focus:border-mubas-process-blue focus:ring-2 focus:ring-mubas-process-blue/20"
          />
          <Search className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-mubas-process-blue" aria-hidden="true" />
        </label>
      </HeroSection>

      <section aria-label="Journal issue archive" className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mb-6 flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="text-xs font-medium text-[#53627b]">
            <label htmlFor="issues-year-filter">Publication year</label>
            <Select
              value={year || "all"}
              onValueChange={(value) => { setYear(value === "all" ? "" : value); setPage(1) }}
            >
              <SelectTrigger id="issues-year-filter" className="mt-1 w-full min-w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All years</SelectItem>
                {years.map((item) => <SelectItem key={item} value={String(item)}>{item}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <p className="text-sm text-[#53627b]">
            <span className="font-semibold text-mubas-dark-blue">{filteredIssues.length}</span> issues
          </p>
        </div>

        {error ? (
          <div role="alert" className="border-y border-[var(--border)] py-12 text-sm text-[#53627b]">
            Unable to load issues. Please try again later.
          </div>
        ) : isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-72 animate-pulse rounded-md border border-gray-200 bg-mubas-neutral/50" />
            ))}
          </div>
        ) : filteredIssues.length ? (
          <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredIssues.map((issue) => (
              <Link
                key={issue.id}
                href={`/issues/${issue.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-md border border-gray-200 bg-white transition-shadow hover:border-mubas-process-blue/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mubas-process-blue"
              >
                <div className="relative h-40 shrink-0 overflow-hidden bg-mubas-dark-blue">
                  {issue.cover_image_url ? (
                    <Image
                      src={issue.cover_image_url}
                      alt=""
                      width={900}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-between bg-mubas-dark-blue px-6 text-white">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-mubas-gold">MJASI Journal</p>
                        <p className="mt-2 text-sm text-white/80">Volume</p>
                        <p className="text-4xl font-semibold leading-none">{issue.volume}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-white/80">Issue</p>
                        <p className="text-4xl font-semibold leading-none">{issue.number}</p>
                      </div>
                    </div>
                  )}
                  <span className="absolute right-3 top-3 rounded-sm bg-mubas-process-blue px-2.5 py-1 text-xs font-semibold text-white">
                    {issue.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h2 className="line-clamp-2 text-base font-semibold leading-snug text-mubas-dark-blue group-hover:text-mubas-process-blue">
                    {issue.title || `Volume ${issue.volume}, Issue ${issue.number}`}
                  </h2>
                  {issue.theme && <p className="mt-1 line-clamp-2 text-sm text-[#53627b]">{issue.theme}</p>}
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs text-[#53627b]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5 text-mubas-process-blue" aria-hidden="true" />
                      {issue.publication_date
                        ? new Date(issue.publication_date).toLocaleDateString("en-GB", { month: "short", year: "numeric" })
                        : issue.year}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="size-3.5 text-mubas-process-blue" aria-hidden="true" />
                      {issue.article_count ?? 0} articles
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border-y border-[var(--border)] py-16 text-center">
            <FileText className="mx-auto size-8 text-[#758198]" aria-hidden="true" />
            <p className="mt-3 font-semibold text-mubas-dark-blue">No issues found</p>
            <p className="mt-1 text-sm text-[#53627b]">Try another search or publication year.</p>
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
      </section>
    </div>
  )
}
