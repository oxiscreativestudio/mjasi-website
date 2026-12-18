"use client"

import Link from "next/link"
import Image from "next/image"
import { usePublicIssues } from "@/hooks/use-api"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Layers, User } from "@/components/ui/icons"
import { CurrentIssueSkeleton } from "../skeletons"
import { SITE_CONFIG } from "@/lib/constants"

export function CurrentIssueSection() {
  const { data, isLoading } = usePublicIssues({ per_page: 1 })
  const issue = data?.data?.[0]

  if (isLoading) return <CurrentIssueSkeleton />
  if (!issue) return null

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <Badge className="mb-4 bg-mubas-process-blue/10 text-mubas-process-blue border-none">
            Latest Issue
          </Badge>

          <h2 className="text-4xl uppercase tracking-tight text-mubas-dark-blue leading-[1.2]">
            {issue.title}
          </h2>

          <div className="mt-4 flex flex-wrap gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-mubas-gold" />
              {issue.publication_date
                ? new Date(issue.publication_date).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })
                : issue.year}
            </span>

            <span className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-mubas-process-blue" />
              Volume {issue.volume} · No. {issue.number}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">

          {/* Cover */}
          <div className="lg:col-span-4">
            <div className="aspect-[3/4] max-w-xs overflow-hidden bg-gray-100">
              {issue.cover_image_url ? (
                <Image
                  src={issue.cover_image_url}
                  alt={issue.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="h-full flex items-center justify-center bg-mubas-dark-blue text-white font-bold">
                  MJASI
                </div>
              )}
            </div>

            {/* Meta */}
            <div className="mt-6 space-y-2 text-sm text-gray-600">
              <p><strong>ISSN (Print):</strong> {issue.issn_print || SITE_CONFIG.ISSN_PRINT}</p>
              <p><strong>ISSN (Online):</strong> {issue.issn_online || SITE_CONFIG.ISSN_ONLINE}</p>
              {issue.doi_prefix && <p><strong>DOI:</strong> {issue.doi_prefix}</p>}
            </div>
          </div>

          {/* Articles */}
          <div className="lg:col-span-8">
            <p className="text-lg text-gray-600 leading-relaxed mb-10">
              {issue.description ||
                "Explore peer-reviewed research in applied sciences and innovation in the latest issue of MJASI."}
            </p>

            <div className="space-y-6">
              {issue.articles?.slice(0, 5).map((article) => (
                <div
                  key={article.id}
                  className="border-b border-gray-100 pb-5"
                >
                  <Link
                    href={`/articles/${article.slug}`}
                    className="block group"
                  >
                    <h3 className="text-lg font-semibold text-mubas-dark-blue group-hover:text-mubas-process-blue transition">
                      {article.title}
                    </h3>
                  </Link>

                  <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3 text-mubas-gold" />
                      {typeof article.authors === "string"
                        ? article.authors
                        : article.authors?.[0]?.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-12 flex flex-wrap gap-4">
              <Button
                asChild
                className="bg-mubas-dark-blue hover:bg-mubas-process-blue text-white px-10"
              >
                <Link href={`/issues/${issue.slug}`}>
                  View Full Issue
                </Link>
              </Button>

              {issue.full_issue_pdf_path && (
                <Button variant="outline" className="px-10">
                  Download PDF
                </Button>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}