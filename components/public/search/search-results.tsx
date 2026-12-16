"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, Unlock } from "@/components/ui/icons"

export interface SearchResult {
  id: number
  title: string
  authors?: string
  date: string
  abstract?: string
  volume?: string
  issue?: string
  pages?: number
  doi?: string
  articleType?: string
  subjects?: string[]
  subjectLinks?: string[]
  region?: string
  link?: string
  pdfUrl?: string
}

interface SearchResultsProps {
  results: SearchResult[]
  selectedIds: number[]
  onToggleSelected: (id: number) => void
}

export function SearchResults({ results, selectedIds, onToggleSelected }: SearchResultsProps) {
  return (
    <div>
      {results.length ? (
        <div>
          {results.map((result) => (
            <SearchResultRow
              key={result.id}
              result={result}
              selected={selectedIds.includes(result.id)}
              onToggleSelected={() => onToggleSelected(result.id)}
            />
          ))}
        </div>
      ) : (
        <div className="border-y border-[var(--border)] py-16 text-center">
          <p className="font-semibold text-mubas-dark-blue">No articles found</p>
          <p className="mt-2 text-sm text-[#53627b]">Try another search or adjust your filters.</p>
        </div>
      )}
    </div>
  )
}

function SearchResultRow({
  result,
  selected,
  onToggleSelected,
}: {
  result: SearchResult
  selected: boolean
  onToggleSelected: () => void
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="border-b border-[var(--border)] py-5 sm:py-6">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={selected}
            onChange={onToggleSelected}
            aria-label={`Select ${result.title}`}
            className="h-4 w-4 accent-mubas-process-blue"
          />
          <span className="rounded-sm bg-mubas-neutral px-2.5 py-1 text-[11px] text-mubas-dark-blue">
            {result.articleType || "Article"}
          </span>
          <Link
            href="/policies/open-access"
            aria-label="Open access publication policy"
            title="Open access"
            className="flex h-6 w-6 items-center justify-center rounded-sm bg-mubas-neutral text-mubas-dark-blue hover:text-mubas-process-blue"
          >
            <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-2 text-[11px] text-[#53627b]">
          {result.pages != null && <span>{result.pages} Pages</span>}
          {result.pdfUrl && (
            <a
              href={result.pdfUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open PDF: ${result.title}`}
              className="flex h-6 w-6 items-center justify-center rounded-sm bg-[#e6eef9]"
            >
              <Image src="/brand-icons/download-pdf-icon.svg" alt="" width={15} height={19} className="h-[19px] w-auto" />
            </a>
          )}
        </div>
      </div>

      <Link href={result.link || "/articles"} className="text-[15px] font-medium leading-[1.4] text-mubas-dark-blue hover:text-mubas-process-blue sm:text-base">
        <h2>{result.title}</h2>
      </Link>

      {result.authors && <p className="mt-1 text-xs text-[#53627b]">{result.authors}</p>}

      <p className="mt-2 text-[11px] leading-5 text-[#53627b]">
        {result.subjects?.[0] && (
          <>
            <Link href={result.subjectLinks?.[0] || "/search"} className="italic underline hover:text-mubas-process-blue">
              {result.subjects[0]}
            </Link>
            {", "}
          </>
        )}
        {result.volume}{result.volume && result.issue ? ", " : ""}{result.issue}
        {result.doi && <>; https://doi.org/{result.doi}</>}
        {" · "}{result.date}
      </p>

      {result.abstract && (
        <div className="mt-1 text-xs leading-[1.5] text-mubas-dark-blue">
          <p className={expanded ? "" : "line-clamp-2"}>{result.abstract}</p>
          {result.abstract.length > 220 && (
            <button type="button" onClick={() => setExpanded((value) => !value)} className="ml-1 inline-flex items-center gap-1 text-mubas-process-blue hover:underline">
              {expanded ? "Show less" : "Show more"} <ArrowRight className="h-3 w-3" />
            </button>
          )}
        </div>
      )}

      <Link href={result.link || "/articles"} className="mt-2 inline-flex items-center gap-1 text-[11px] text-mubas-process-blue hover:underline">
        Full Article <ArrowRight className="h-3 w-3" />
      </Link>
    </article>
  )
}
