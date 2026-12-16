"use client"

import { useState } from "react"
import { usePublicIssues } from "@/hooks/use-api"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, FileText } from "lucide-react"
import Link from "next/link"
import { IssueListItemSkeleton } from "./skeletons"
import Image from "next/image"
import { MjasiLogo } from "@/components/shared/mjasi-logo"

export function IssuesList() {
  const [year, setYear] = useState<number | undefined>()
  const { data, isLoading, error } = usePublicIssues({ year })

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 15 }, (_, i) => currentYear - i)

  if (error) {
    return (
      <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
        <p className="text-gray-500 font-medium">Unable to load issues. Please try again later.</p>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      {/* Year Filter & Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-100">
        <div className="space-y-1">
          <p className="text-sm font-semibold uppercase tracking-wider text-mubas-process-blue">Archive</p>
          <p className="text-gray-600">
            {year ? `Showing published issues from ${year}` : "Browse all published journals and special issues"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-500">Filter by Year:</span>
          <Select
            value={year?.toString() || "all"}
            onValueChange={(val) => setYear(val === "all" ? undefined : Number.parseInt(val))}
          >
            <SelectTrigger className="w-[160px] bg-white border-gray-200 shadow-sm focus:ring-mubas-process-blue/20">
              <SelectValue placeholder="All Years" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {years.map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-gray-100 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 gap-y-12">
            {data?.data?.map((issue) => (
              <div key={issue.id} className="group h-full">
                <Link href={`/issues/${issue.slug}`} className="flex flex-col h-full bg-white border border-gray-100 rounded-none overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border-b-4 border-b-mubas-gold/30 hover:border-b-mubas-gold">
                  {/* Issue Cover Area */}
                  <div className="relative max-h-[400px] overflow-hidden bg-gray-50">
                    {issue.cover_image_url ? (
                      <Image
                        src={issue.cover_image_url}
                        alt={issue.title}
                        width={900}
                        height={1200}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-mubas-dark-blue text-white p-8 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16" />
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-mubas-gold/20 rounded-full -ml-12 -mb-12" />

                        <MjasiLogo type="brandmark" color="white" width={80} alt="" className="mb-4 opacity-30" />
                        <div className="w-12 h-1 mb-6 bg-mubas-gold shadow-glow" />

                        <div className="space-y-1 flex flex-row gap-2 z-10">
                          <p className="text-xs uppercase tracking-[0.2em] font-bold text-mubas-gold/80">Volume</p>
                          <p className="text-5xl font-bold">{issue.volume}</p>
                          <p className="text-xs uppercase tracking-[0.2em] font-bold text-mubas-gold/80 mt-2">Number</p>
                          <p className="text-4xl font-bold">{issue.number}</p>
                        </div>
                      </div>
                    )}

                    {/* Floating year badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/95 text-mubas-dark-blue backdrop-blur shadow-sm border-none font-bold">
                        {issue.year}
                      </Badge>
                    </div>

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-mubas-dark-blue/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6">
                      <span className="text-white font-bold border-2 border-white/50 px-6 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        Read Issue
                      </span>
                    </div>
                  </div>

                  {/* Issue Info */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-3">
                      <h3 className="text-2xl font-bold text-mubas-dark-blue leading-tight tracking-tight uppercase mb-1 group-hover:text-mubas-process-blue transition-colors line-clamp-2">
                        {issue.title || `Volume ${issue.volume}, Issue ${issue.number}`}
                      </h3>
                      {issue.theme && (
                        <p className="text-sm font-medium text-gray-500 line-clamp-1">{issue.theme}</p>
                      )}
                    </div>

                    <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Calendar className="h-4 w-4 text-mubas-gold" />
                        <span>
                          {issue.publication_date
                            ? new Date(issue.publication_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                            : issue.year}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 font-bold text-mubas-dark-blue/70">
                        <FileText className="h-4 w-4" />
                        <span>{issue.article_count} Articles</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {(!data?.data || data.data.length === 0) && (
            <div className="text-center py-24 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">No issues found</h3>
              <p className="text-gray-500 max-w-xs mx-auto">We couldn't find any published issues matching the selected criteria.</p>
              {year && (
                <Button
                  variant="link"
                  onClick={() => setYear(undefined)}
                  className="mt-2 text-mubas-process-blue"
                >
                  View all issues
                </Button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
