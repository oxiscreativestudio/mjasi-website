"use client"

import Link from "next/link"
import { ArrowLeft, Calendar, Download, Tag, BookOpen } from "@/components/ui/icons"
import { useDownloadArticle, usePublicArticle } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ArticleDetailSkeleton } from "./skeletons"
import { canonicalUrl, SITE_NAME } from "@/lib/seo"
import { SITE_CONFIG } from "@/lib/constants"

export function ArticleDetails({ articleSlug }: { articleSlug: string }) {
  const { data: article, isLoading, error } = usePublicArticle(articleSlug)
  const { trigger: downloadArticle, isMutating: isDownloading } = useDownloadArticle()
  const { toast } = useToast()

  const handleDownload = async () => {
    if (!article) return
    try {
      await downloadArticle({ articleId: article.id, filename: `${article.slug}.pdf` })
    } catch (err: unknown) {
      toast({ title: "Download failed", description: err instanceof Error ? err.message : "Could not download the article.", variant: "destructive" })
    }
  }

  if (isLoading) return <ArticleDetailSkeleton />
  if (error || !article) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-[#666666]">Article not found or unable to load.</p>
        <Link href="/articles" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-mubas-process-blue">
          <ArrowLeft className="h-4 w-4" /> Back to articles
        </Link>
      </div>
    )
  }

  const authors = Array.isArray(article.authors)
    ? [...article.authors].sort((a, b) => (a.order || 0) - (b.order || 0)).map((author) => author.name).join(", ")
    : typeof article.authors === "string"
      ? article.authors
      : article.author?.name || "MJASI Author"

  return (
    <article className="mx-auto max-w-6xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.abstract || `Research article published by ${SITE_NAME}.`,
            url: canonicalUrl(`/articles/${article.slug}`),
            datePublished: article.published_at,
            author: authors,
            publisher: { "@type": "Organization", name: SITE_CONFIG.PUBLISHER },
            isPartOf: {
              "@type": "Periodical",
              name: SITE_NAME,
              issn: [SITE_CONFIG.ISSN_ONLINE, SITE_CONFIG.ISSN_PRINT],
            },
          }),
        }}
      />

      <Link href="/articles" className="inline-flex items-center gap-2 text-sm font-bold text-[#666666] hover:text-mubas-process-blue">
        <ArrowLeft className="h-4 w-4" /> Back to articles
      </Link>

      <header className="mt-8 border-b border-mubas-dark-blue pb-8">
        {article.categories?.length ? (
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-mubas-process-blue">
            {article.categories.map((category) => category.name).join(" / ")}
          </p>
        ) : null}
        <h1 className="max-w-5xl text-balance text-3xl font-bold leading-[1.12] tracking-tight text-mubas-dark-blue sm:text-4xl lg:text-[46px]">
          {article.title}
        </h1>
        <p className="mt-5 max-w-4xl text-base font-semibold leading-7 text-[#666666]">{authors}</p>

        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 border-t border-[var(--border)] pt-5 text-xs text-[#666666]">
          {article.published_at && (
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-mubas-process-blue" />
              Published {new Date(article.published_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </span>
          )}
          {article.issue && (
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-mubas-process-blue" />
              Volume {article.issue.volume}, Issue {article.issue.number}
            </span>
          )}
          {article.doi && <span>DOI: {article.doi}</span>}
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          {article.abstract && (
            <section>
              <h2 className="text-xl font-bold text-mubas-dark-blue">Abstract</h2>
              <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-[#666666]">{article.abstract}</p>
            </section>
          )}
          {article.keywords && (
            <section className="mt-10 border-t border-[var(--border)] pt-7">
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-mubas-dark-blue">
                <Tag className="h-4 w-4 text-mubas-process-blue" /> Keywords
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#666666]">{article.keywords}</p>
            </section>
          )}
        </div>

        <aside className="lg:border-l lg:border-[var(--border)] lg:pl-7">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-mubas-dark-blue">Article information</h2>
          <dl className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {article.issue && (
              <div className="py-3">
                <dt className="text-xs text-[#666666]">Publication</dt>
                <dd className="mt-1 text-sm font-bold text-mubas-dark-blue">Volume {article.issue.volume}, Issue {article.issue.number}</dd>
              </div>
            )}
            {article.doi && (
              <div className="py-3">
                <dt className="text-xs text-[#666666]">DOI</dt>
                <dd className="mt-1 break-all text-sm font-bold text-mubas-dark-blue">{article.doi}</dd>
              </div>
            )}
            <div className="py-3">
              <dt className="text-xs text-[#666666]">ISSN (Online)</dt>
              <dd className="mt-1 text-sm font-bold text-mubas-dark-blue tabular-nums">{SITE_CONFIG.ISSN_ONLINE}</dd>
            </div>
            <div className="py-3">
              <dt className="text-xs text-[#666666]">ISSN (Print)</dt>
              <dd className="mt-1 text-sm font-bold text-mubas-dark-blue tabular-nums">{SITE_CONFIG.ISSN_PRINT}</dd>
            </div>
            <div className="py-3">
              <dt className="text-xs text-[#666666]">Publisher</dt>
              <dd className="mt-1 text-sm font-bold text-mubas-dark-blue">{SITE_CONFIG.PUBLISHER}</dd>
            </div>
            <div className="py-3">
              <dt className="text-xs text-[#666666]">Access</dt>
              <dd className="mt-1 text-sm font-bold text-mubas-dark-blue">Open access</dd>
            </div>
          </dl>
          {article.id && (
            <button type="button" onClick={handleDownload} disabled={isDownloading} className="mt-5 flex h-11 w-full items-center justify-center gap-2 bg-mubas-process-blue text-sm font-bold text-white hover:bg-mubas-dark-blue disabled:opacity-60">
              {isDownloading ? <LoadingSpinner size="sm" /> : <Download className="h-4 w-4" />} Download PDF
            </button>
          )}
          {article.issue && (
            <Link href={`/issues/${article.issue.slug}`} className="mt-4 block text-sm font-bold text-mubas-dark-blue hover:text-mubas-process-blue">
              View issue →
            </Link>
          )}
        </aside>
      </div>
    </article>
  )
}
