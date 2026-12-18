"use client"

import { useIssue, usePublicArticles, useDownloadArticle } from "@/hooks/use-api"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ArrowLeft, Calendar, FileText, Download, Layers, Globe, Book, Hash, User } from "@/components/ui/icons"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { PublicArticleCard } from "./article-card"
import type { Category, Article } from "@/lib/types"
import Image from "next/image"
import { MjasiLogo } from "@/components/shared/mjasi-logo"
import { SITE_CONFIG } from "@/lib/constants"

interface IssueDetailsProps {
  issueSlug: string
}

export function IssueDetails({ issueSlug }: IssueDetailsProps) {
  const { issue, isLoading: issueLoading, error: issueError } = useIssue(issueSlug)
  const { toast } = useToast()
  const { trigger: downloadArticle } = useDownloadArticle()

  const { data: articles, isLoading: articlesLoading } = usePublicArticles({
    issue_id: issue?.id,
  })

  const handleDownload = async (articleId: number | string, slug: string) => {
    try {
      await downloadArticle({
        articleId,
        filename: `${slug}.pdf`
      })
    } catch (err: any) {
      toast({
        title: "Download Failed",
        description: err.message || "Could not download the article.",
        variant: "destructive"
      })
    }
  }

  if (issueLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (issueError || !issue) {
    return (
      <div className="text-center py-24 bg-gray-50 rounded-2xl">
        <p className="text-muted-foreground mb-6 font-medium">Issue not found or unable to load.</p>
        <Button variant="outline" asChild className="border-mubas-dark-blue text-mubas-dark-blue hover:bg-mubas-dark-blue hover:text-white">
          <Link href="/issues">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Archive
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-16 pb-20">
      {/* Navigation & Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Link href="/issues" className="text-mubas-process-blue hover:underline flex items-center gap-1 font-medium">
          Archive
        </Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600 font-bold">Volume {issue.volume}, Issue {issue.number}</span>
      </div>

      {/* Hero Section / Issue Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Cover Image Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="aspect-[3/4] bg-white rounded-xl overflow-hidden shadow-2xl border border-gray-100 group relative">
            {issue.cover_image_url ? (
              <Image
                src={issue.cover_image_url}
                alt={issue.title}
                width={900}
                height={1200}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-mubas-dark-blue text-white p-10 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-mubas-gold/20 rounded-full -ml-16 -mb-16" />

                <MjasiLogo type="brandmark" color="white" width={100} alt="" className="mb-6 opacity-30" />
                <div className="w-16 h-1.5 mb-8 bg-mubas-gold shadow-glow" />

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.3em] font-bold text-mubas-gold/80">Malawi Journal of Applied Sciences and Innovation</p>
                  <p className="text-6xl font-bold">V{issue.volume}</p>
                  <p className="text-4xl font-bold text-white/90">N{issue.number}</p>
                  <p className="text-xl font-bold text-mubas-gold mt-4">{issue.year}</p>
                </div>
              </div>
            )}
          </div>

          {/* Metadata Secondary Block */}
          <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-100 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-mubas-dark-blue pb-3 border-b border-gray-200 flex items-center gap-2">
              <Hash className="h-3 w-3 text-mubas-gold" />
              Identification
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" /> DOI</span>
                <span className="font-mono text-xs text-mubas-dark-blue font-bold">{issue.doi_prefix || "Pending"}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 flex items-center gap-1.5"><Book className="h-3.5 w-3.5" /> ISSN (Print)</span>
                <span className="font-medium text-mubas-dark-blue tabular-nums">{issue.issn_print || SITE_CONFIG.ISSN_PRINT}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 flex items-center gap-1.5"><Layers className="h-3.5 w-3.5" /> ISSN (Online)</span>
                <span className="font-medium text-mubas-dark-blue tabular-nums">{issue.issn_online || SITE_CONFIG.ISSN_ONLINE}</span>
              </div>
              <div className="pt-2 border-t border-gray-200 text-xs text-gray-500">
                Published by <span className="font-medium text-mubas-dark-blue">{SITE_CONFIG.PUBLISHER}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Column */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-mubas-gold/10 text-mubas-gold border-mubas-gold/20 font-bold px-3 py-1">
                Volume {issue.volume}
              </Badge>
              <Badge className="bg-mubas-process-blue/10 text-mubas-process-blue border-mubas-process-blue/20 font-bold px-3 py-1">
                Number {issue.number}
              </Badge>
              {issue.is_special_issue && (
                <Badge className="bg-red-50 text-red-600 border-red-100 font-bold px-3 py-1">
                  Special Issue
                </Badge>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-mubas-dark-blue tracking-tight leading-[1.1]">
              {issue.title || `Issue ${issue.number}`}
            </h1>

            <div className="flex items-center gap-6 text-sm font-medium pt-2">
              <div className="flex items-center gap-2 text-gray-500">
                <Calendar className="h-4 w-4 text-mubas-gold" />
                <span>Published: {issue.publication_date ? new Date(issue.publication_date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : issue.year}</span>
              </div>
              <div className="flex items-center gap-2 text-mubas-dark-blue">
                <FileText className="h-4 w-4 text-mubas-process-blue" />
                <span className="font-bold">{issue.article_count} Research Articles</span>
              </div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed italic border-l-4 border-mubas-gold pl-6 py-2">
            {issue.description || "This issue brings together peer-reviewed research in applied sciences and innovation."}
          </div>

          {issue.categories && issue.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {issue.categories.map((cat: Category) => (
                <Badge key={cat.id} variant="outline" className="text-gray-500 border-gray-200">
                  {cat.name}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-4 pt-6">
            {issue.full_issue_pdf_path ? (
              <Button size="lg" asChild className="bg-mubas-dark-blue hover:bg-mubas-process-blue text-white px-8 rounded-full shadow-lg hover:shadow-mubas-process-blue/20 transition-all font-bold">
                <Link href={issue.full_issue_pdf_path} target="_blank">
                  <Download className="mr-2 h-5 w-5" />
                  Full Issue PDF
                </Link>
              </Button>
            ) : (
              <Button size="lg" disabled className="bg-gray-200 text-gray-500 px-8 rounded-full font-bold">
                PDF Not Meta Available
              </Button>
            )}

            <Button size="lg" variant="outline" className="border-mubas-gold text-mubas-dark-blue hover:bg-mubas-gold/5 px-8 rounded-full font-bold">
              View Statistics
            </Button>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-100" />

      {/* Articles Grid Section */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-mubas-process-blue mb-1">Issue Content</p>
            <h2 className="text-3xl font-bold text-mubas-dark-blue tracking-tight">
              Table of Articles
            </h2>
          </div>
          {articles && articles.data?.length > 0 && (
            <p className="text-gray-500 font-medium">Results: {articles.data.length} papers published</p>
          )}
        </div>

        {articlesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-64 bg-gray-50 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles?.data?.map((article) => (
              <PublicArticleCard
                key={article.id}
                article={article}
                variant="grid"
                onDownload={(a: Article) => handleDownload(a.id, a.slug)}
              />
            ))}

            {(!articles?.data || articles.data.length === 0) && (
              <div className="col-span-full py-20 text-center bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-muted-foreground font-medium">No articles have been assigned to this issue yet.</p>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
