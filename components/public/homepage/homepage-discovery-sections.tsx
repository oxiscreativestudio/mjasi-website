"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  FileSearch,
  FlaskConical,
  GitBranch,
  Hexagon,
  Search,
} from "@/components/ui/icons"
import { MjasiLogo } from "@/components/shared/mjasi-logo"
import { useCategories, useNews, usePublicIssues } from "@/hooks/use-api"
import { JOURNAL_CATEGORIES } from "@/lib/constants"

const quickLinks = [
  { label: "Browse Journals", href: "/issues", icon: FileSearch },
  { label: "Editorial Process", href: "/policies/peer-review", icon: GitBranch },
  { label: "Journal Finder", href: "/search", icon: Search },
  { label: "About Us", href: "/about", icon: Hexagon },
]

const partnerships = [
  {
    label: "Societies",
    title: "Affiliations & Journal Publishing",
    href: "/apply",
    image: "/mjasi-images/partnerships/mjasi-image-1.jpg",
    imageAlt: "Researchers and academics taking part in a research and innovation panel",
    background: "bg-mubas-process-blue/10",
    backgroundButton: "bg-mubas-process-blue",
  },
  {
    label: "Institutional Open Access Program",
    title: "Library & Institutional Partnerships",
    href: "/contact",
    image: "/mjasi-images/partnerships/mjasi-image-3.jpg",
    imageAlt: "Students working together at computers in a campus learning space",
    background: "bg-mubas-gold/10",
    backgroundButton: "bg-mubas-gold",
  },
  {
    label: "Conferences",
    title: "Publication Opportunities",
    href: "/contact",
    image: "/mjasi-images/partnerships/mjasi-image-4.jpg",
    imageAlt: "Speaker presenting at a MUBAS research event",
    background: "bg-mubas-dark-blue/10",
    backgroundButton: "bg-mubas-dark-blue",
  },
]

export function HomepageQuickLinks() {
  return (
    <nav aria-label="Explore MJASI" className="bg-white py-8 sm:py-10">
      <div className="container mx-auto grid gap-2 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {quickLinks.map(({ label, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="group flex py-5 items-center gap-3 bg-mubas-gold/30 px-4 text-sm font-semibold text-mubas-dark-blue transition-colors hover:bg-mubas-gold/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-mubas-process-blue"
          >
            <Icon className="h-5 w-5 shrink-0 text-mubas-dark-blue" />
            <span>{label}</span>
            <ArrowRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </nav>
  )
}

export function HomepageNewsSection() {
  const { data, isLoading, error } = useNews({ status: "published", per_page: 4 })
  const news = data?.data ?? []

  return (
    <section className="bg-white pt-6 pb-12 lg:pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading title="News & announcements" href="/news" linkLabel="All news" />

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading news">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[1.55] bg-mubas-neutral" />
                <div className="mt-4 h-4 w-5/6 bg-mubas-neutral" />
                <div className="mt-3 h-3 w-1/3 bg-mubas-neutral" />
              </div>
            ))}
          </div>
        ) : error ? (
          <p role="status" className="border-y border-[var(--border)] py-8 text-sm text-[#666666]">
            News and announcements could not be loaded. Please try again later.
          </p>
        ) : news.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {news.map((item) => (
              <Link key={item.id} href={`/news/${item.slug}`} className="group">
                {item.cover_image_url ? (
                  <div className="relative aspect-[1.55] overflow-hidden bg-mubas-neutral">
                    <Image
                      src={item.cover_image_url}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[1.55] items-center justify-center bg-mubas-neutral">
                    <MjasiLogo type="brandmark" color="primary" width={42} alt="" className="opacity-60" />
                  </div>
                )}
                <h3 className="mt-4 line-clamp-3 text-base font-semibold leading-6 text-mubas-dark-blue group-hover:text-mubas-process-blue">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs text-[#666666]">
                  {item.published_at
                    ? new Date(item.published_at).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "Recently published"}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="border-y border-[var(--border)] py-8 text-sm text-[#666666]">
            There are no recent announcements yet.
          </p>
        )}
      </div>
    </section>
  )
}

export function HomepageJournalSection() {
  const { data } = usePublicIssues({ per_page: 1 })

  return (
    <section className="bg-mubas-process-blue/10 py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading title="Journals" href="/issues" linkLabel="Browse issues" />
        <div className="grid gap-6 bg-white p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8">
          <div className="flex h-20 w-20 items-center justify-center bg-mubas-neutral p-3">
            <MjasiLogo type="brandmark" color="primary" width={48} alt="" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-mubas-dark-blue">
              Malawi Journal of Applied Sciences and Innovation
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#666666]">
              Peer-reviewed, open-access research in applied sciences and innovation, published by MUBAS.
              {data?.data?.[0] ? ` Explore Volume ${data.data[0].volume}, Issue ${data.data[0].number}.` : ""}
            </p>
          </div>
          <Link
            href="/issues"
            className="inline-flex h-11 items-center justify-center gap-2 border border-mubas-process-blue px-5 text-sm font-semibold text-mubas-process-blue transition-colors hover:bg-mubas-process-blue hover:text-white"
          >
            View journal <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function HomepagePartnershipsSection() {
  return (
    <section className="border-t border-[var(--border)] bg-white py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading title="Partnerships" />
        <div className="grid gap-4 md:grid-cols-3">
          {partnerships.map(({ label, title, href, image, imageAlt, background, backgroundButton }) => (
            <Link
              key={title}
              href={href}
              className={`group flex flex-col overflow-hidden ${background} transition-colors hover:border-mubas-process-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mubas-process-blue`}
            >
              <div className="min-h-[140px] p-4 sm:p-6">
                <p className="text-sm leading-6 text-[#53627b]">{label}</p>
                <h3 className="mt-3 text-base font-semibold leading-[1.3] text-mubas-dark-blue sm:text-xl">
                  {title}
                </h3>
                <Link href={href} className={`mt-2 ${backgroundButton} py-2.5 px-4 rounded-full text-xs inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors opacity-0 group-hover:opacity-100`}>
                  Learn more
                </Link>
              </div>
              <div className="relative aspect-[1.78] w-full overflow-hidden bg-mubas-neutral">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 480px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomepageSpecialIssuesSection() {
  const { data, isLoading, error } = usePublicIssues({ per_page: 12 })
  const specialIssues = data?.data?.filter((issue) => issue.is_special_issue) ?? []

  return (
    <section className="bg-mubas-process-blue/5 py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading title="Special issues" href="/issues" linkLabel="View all issues" />
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading special issues">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="h-64 animate-pulse border-t-2 border-mubas-process-blue bg-white" />
            ))}
          </div>
        ) : error ? (
          <p role="status" className="bg-white p-6 text-sm text-[#666666]">
            Special issues could not be loaded. Browse all published issues instead.
          </p>
        ) : specialIssues.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specialIssues.slice(0, 4).map((issue) => (
              <Link
                key={issue.id}
                href={`/issues/${issue.slug}`}
                className="flex min-h-84 flex-col border-t-4On the search border-mubas-process-blue bg-white p-5 transition-shadow hover:shadow-md"
              >
                <span className="w-fit bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  Special issue
                </span>
                <h3 className="mt-4 text-base font-semibold leading-6 text-mubas-dark-blue">{issue.title}</h3>
                {issue.description && (
                  <p className="mt-2 line-clamp-3 text-sm leading-5 text-[#666666]">{issue.description}</p>
                )}
                <span className="mt-auto pt-5 text-sm font-medium text-mubas-process-blue">
                  {issue.article_count ?? issue.articles?.length ?? 0} articles
                  {issue.year ? ` · ${issue.year}` : ""}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#666666]">No special issues are currently available.</p>
            <Link href="/issues" className="inline-flex items-center gap-2 text-sm font-semibold text-mubas-process-blue">
              Browse published issues <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export function HomepageTopicsSection() {
  const { data, error } = useCategories()
  const categories = data?.length ? data : JOURNAL_CATEGORIES
  const topicIcons = [FlaskConical, Search, BookOpen, Hexagon]

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading title="Topics" href="/search" linkLabel="Explore research" />
        {error && (
          <p role="status" className="mb-4 text-xs text-[#666666]">
            Showing the available subject areas while the latest topic list is unavailable.
          </p>
        )}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = topicIcons[index % topicIcons.length]
            return (
              <Link
                key={category.id}
                href={`/search?category=${encodeURIComponent(category.slug)}`}
                className="group flex min-h-15 pl-2 items-center gap-4 bg-mubas-neutral transition-colors hover:border-mubas-process-blue hover:bg-mubas-process-blue/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mubas-process-blue"
              >
                <span className="flex py-3 px-3 shrink-0 items-center justify-center bg-mubas-process-blue/10 text-mubas-process-blue transition-colors group-hover:bg-mubas-process-blue group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="pr-3 text-sm leading-[120%] font-semibold text-mubas-dark-blue">{category.name}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function SectionHeading({
  title,
  href,
  linkLabel,
}: {
  title: string
  href?: string
  linkLabel?: string
}) {
  return (
    <div className="mb-6 flex items-end justify-between border-t border-[var(--border)] pt-5">
      <h2 className="text-2xl font-semibold capitalize tracking-tight text-mubas-dark-blue">{title}</h2>
      {href && (
        <Link href={href} className="inline-flex items-center gap-2 text-sm font-semibold text-mubas-process-blue hover:text-mubas-dark-blue">
          {linkLabel ?? "View all"} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  )
}
