"use client"

import Link from "next/link"
import { ArrowRight } from "@/components/ui/icons"
import { usePublicArticles } from "@/hooks/use-api"
import { PublicArticleCard } from "./article-card"

export function LatestArticles() {
  const { data, isLoading } = usePublicArticles({ per_page: 8 })

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 border-b border-mubas-process-blue/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-mubas-process-blue">New publications</p>
              <h2 className="text-3xl font-bold tracking-tight text-mubas-dark-blue">Most recent articles</h2>
          </div>
          <Link href="/articles" className="inline-flex items-center gap-2 text-sm font-bold text-mubas-dark-blue hover:text-mubas-process-blue">
            View all articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="min-h-[330px] border border-[var(--border)] p-6">
                <div className="h-4 w-24 animate-pulse bg-mubas-neutral" />
                <div className="mt-5 h-7 w-3/4 animate-pulse bg-mubas-neutral" />
                <div className="mt-3 h-4 w-1/2 animate-pulse bg-mubas-neutral" />
              </div>
            ))}
          </div>
        ) : data?.data?.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.data.slice(0, 8).map((article) => (
              <PublicArticleCard key={article.id} article={article} variant="grid" />
            ))}
          </div>
        ) : (
          <div className="border-y border-[var(--border)] py-12 text-sm text-[#666666]">
            No published articles are currently available.
          </div>
        )}
      </div>
    </section>
  )
}
