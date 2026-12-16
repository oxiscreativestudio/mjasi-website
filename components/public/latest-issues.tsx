"use client"

import { usePublicIssues } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Calendar, FileText } from "@/components/ui/icons"
import Link from "next/link"

export function LatestIssues() {
  const { data, isLoading, error } = usePublicIssues()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    )
  }

  if (error) {
    return <div className="text-center py-12 text-gray-500 text-sm">Unable to load issues at this time.</div>
  }

  const issues = data?.data?.slice(0, 3) || []

  if (issues.length === 0) {
    return <div className="text-center py-12 text-gray-500 text-sm">No published issues yet.</div>
  }

  return (
    <div className="space-y-4">
      {issues.map((issue, idx) => (
        <div key={issue.id} className={idx > 0 ? "border-t border-gray-200 pt-4" : ""}>
          <Link href={`/issues/${issue.slug}`} className="group">
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
              Volume {issue.volume}, Issue {issue.number}
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-600">
              {issue.publication_date && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(issue.publication_date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                  })}
                </div>
              )}
              <div className="flex items-center gap-1">
                <FileText className="h-3.5 w-3.5" />
                <span>{issue.articles_count || issue.articles?.length || 0} articles</span>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  )
}
