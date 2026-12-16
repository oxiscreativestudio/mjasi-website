"use client"

import Image from "next/image"
import Link from "next/link"
import { Unlock } from "lucide-react"
import type { Article } from "@/lib/types"
import { cn } from "@/lib/utils"

interface PublicArticleCardProps {
  article: Article
  variant?: "list" | "grid"
  onDownload?: (article: Article) => void
}

export function PublicArticleCard({ article, variant = "list", onDownload }: PublicArticleCardProps) {
  const authors = Array.isArray(article.authors)
    ? [...article.authors].sort((a, b) => (a.order || 0) - (b.order || 0)).map((author) => author.name).join(", ")
    : typeof article.authors === "string"
      ? article.authors
      : article.author?.name || "MJASI Author"

  const isGrid = variant === "grid"
  const pdfUrl = article.pdf_url || article.pdf_path
  const pageCount = article.page_start != null
    && article.page_end != null
    && article.page_end >= article.page_start
    ? article.page_end - article.page_start + 1
    : null
  const publishedDate = article.published_at || article.created_at

  return (
    <article className={cn(
      "group flex flex-col border-t border-[#cbd0d9] pt-6",
      isGrid ? "min-h-[360px] pb-6" : "pb-7"
    )}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="rounded-sm bg-[#f0f1f3] px-3 py-1.5 text-xs leading-5 text-mubas-dark-blue">
            Article
          </span>
          <Link
            href="/policies/open-access"
            aria-label="Open access publication policy"
            title="Open access"
            className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#f0f1f3] text-mubas-dark-blue transition-colors hover:bg-mubas-process-blue/10"
          >
            <Unlock className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-3 text-mubas-dark-blue">
          {pageCount != null && <span className="text-xs">{pageCount} Pages</span>}
          {onDownload ? (
            <button
              type="button"
              onClick={() => onDownload(article)}
              aria-label={`Download PDF: ${article.title}`}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e6eef9] text-mubas-process-blue transition-colors hover:bg-mubas-process-blue hover:text-white"
            >
              <Image src="/brand-icons/download-pdf-icon.svg" alt="" width={24} height={30} />
            </button>
          ) : pdfUrl ? (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open PDF: ${article.title}`}
              className="flex items-center justify-center text-mubas-process-blue transition-colors hover:bg-mubas-process-blue hover:text-white"
            >
              <Image src="/brand-icons/download-pdf-icon.svg" alt="" width={18} height={27} />
            </a>
          ) : null}
        </div>
      </div>

      <div className={cn("flex flex-1 flex-col", isGrid && "h-full")}>
        <Link href={`/articles/${article.slug}`} className="group/title">
          <h3 className={cn(
            "font-semibold leading-[1.65] text-black transition-colors group-hover/title:text-mubas-process-blue",
            isGrid ? "text-base leading-[1.4]" : "text-base sm:leading-[1.65]"
          )}>
            {article.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm leading-7 text-[#53627b] sm:text-sm">{authors}</p>
        {article.abstract && (
          <p className={cn(
            "mt-2 line-clamp-3 text-sm leading-[125%] text-slate-800",
            isGrid && "line-clamp-3"
          )}>
            {article.abstract}
          </p>
        )}

        <div className={cn("mt-auto pt-5", isGrid && "pt-0")}>
          {article.categories?.[0] && (
            <Link
              href={`/search?category=${encodeURIComponent(article.categories[0].slug)}`}
              className="block w-fit text-sm italic leading-[120%] text-mubas-dark-blue underline underline-offset-2 hover:text-mubas-process-blue"
            >
              {article.categories[0].name}
            </Link>
          )}
          {publishedDate && (
            <p className="mt-1 text-sm leading-7 text-[#53627b]">
              {new Date(publishedDate).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
