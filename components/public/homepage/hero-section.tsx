"use client"

import Image from "next/image"
import Link from "next/link"
import { SlidersHorizontal } from "@/components/ui/icons"
import { useAuthors, usePublicArticles, usePublicIssues } from "@/hooks/use-api"

export function HomepageHeroSection() {
  const { data: articles } = usePublicArticles({ per_page: 1 })
  const { data: authors } = useAuthors({ per_page: 1 })
  const { data: issues } = usePublicIssues({ per_page: 1 })

  const stats = [
    { value: articles?.meta?.total, label: "Published articles" },
    { value: authors?.meta?.total, label: "Authors" },
    { value: issues?.meta?.total, label: "Published issues" },
  ]

  return (
    <section aria-labelledby="homepage-hero-title" className="grid min-h-[430px] grid-cols-1 lg:grid-cols-2">
      <div className="flex min-h-[390px] items-center border-l-2 border-mubas-gold bg-mubas-process-blue px-6 py-12 text-white sm:px-10 lg:min-h-[430px] lg:px-12 xl:px-16">
        <div className="w-full max-w-[620px]">
          <h1 id="homepage-hero-title" className="text-balance text-4xl font-medium leading-[1.1] tracking-tight sm:text-[42px] lg:text-[40px] xl:text-[44px]">
            Applied sciences research for Malawi and the world.
          </h1>
          <p className="mt-5 max-w-[540px] text-base leading-6 text-white/90 sm:text-[17px]">
            Explore peer-reviewed research and innovation published by the Malawi Journal of Applied Sciences and Innovation.
          </p>

          <form action="/search" className="mt-6 flex h-11 max-w-[610px] items-center gap-1 rounded-sm bg-white p-1">
            <label htmlFor="journal-search" className="sr-only">Search for articles</label>
            <input
              id="journal-search"
              name="q"
              type="search"
              placeholder="Search for articles..."
              className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-mubas-dark-blue outline-none placeholder:text-gray-500"
            />
            <button type="submit" className="h-full rounded-sm bg-mubas-dark-blue px-5 text-sm font-semibold text-white transition-colors hover:bg-mubas-process-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mubas-dark-blue">
              Search
            </button>
          </form>

          <Link href="/search" className="mt-5 inline-flex items-center gap-2 text-sm text-white/90 transition-colors hover:text-mubas-gold">
            <SlidersHorizontal className="h-4 w-4" />
            Advanced Search
          </Link>
        </div>
      </div>

      <div className="grid min-h-[390px] grid-rows-[minmax(230px,1fr)_116px] lg:min-h-[430px]">
        <div className="relative min-h-[230px] overflow-hidden bg-mubas-neutral">
          <Image
            src="/mjasi-images/main-hero.jpg"
            alt="Library shelves and study spaces at MUBAS"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <dl className="grid grid-cols-3 items-center bg-mubas-dark-blue px-2 text-white sm:px-6 lg:bg-mubas-process-blue lg:px-4 xl:px-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className={`px-6 sm:px-8 ${index > 0 ? "border-l border-white/60" : ""}`}>
              <dd className="text-3xl font-medium leading-none sm:text-4xl lg:text-[42px]">
                {stat.value?.toLocaleString() ?? "—"}
              </dd>
              <dt className="mt-2 text-[10px] leading-tight text-white/90 sm:text-xs lg:text-sm">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
