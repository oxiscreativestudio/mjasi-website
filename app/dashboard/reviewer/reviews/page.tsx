"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useReviewerAssignments } from "@/hooks/use-api"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ClipboardList, FileText, ArrowLeft, Search, Filter, Calendar, TrendingUp } from "@/components/ui/icons"
import Link from "next/link"

export default function ReviewerReviewsPage() {
  const searchParams = useSearchParams()
  const initialTab = searchParams.get("tab") === "completed" ? "completed" : "pending"
  const [activeTab, setActiveTab] = useState(initialTab)
  const { data: assignments, isLoading } = useReviewerAssignments()

  const reviews = assignments?.data || []
  const pendingReviews = reviews.filter((r) => r.status === "pending" || r.status === "in_progress" || r.status === "overdue" || r.status === "invited")
  const completedReviews = reviews.filter((r) => r.status === "submitted")

  const displayedReviews = activeTab === "pending" ? pendingReviews : completedReviews

  return (
    <RequireRole roles={["reviewer", "super-admin", "chief_editor", "associate_editor", "managing_editor"]}>
      <div className="space-y-8 w-full mx-auto pb-16">
        {/* Breadcrumb / Back Navigation */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <Link
            href="/dashboard/reviewer"
            className="flex items-center gap-2 text-sm font-bold text-[#1782c5] hover:text-[#25215d] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest px-3 py-1 bg-gray-50 border border-gray-100">
            Reviewer Management
          </span>
        </div>

        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-[#25215d]">Assigned Reviews</h1>
          <p className="text-gray-500 mt-1">Access and manage your complete history of peer review assignments.</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="bg-white border border-gray-200 rounded-none p-1 inline-flex mb-8">
            <TabsList className="bg-transparent h-auto p-0 gap-1 rounded-none">
              <TabsTrigger
                value="pending"
                className="gap-2 rounded-none px-6 py-2.5 data-[state=active]:bg-[#1782c5] data-[state=active]:text-white font-bold transition-all"
              >
                <ClipboardList className="h-4 w-4" />
                Pending Assignments ({pendingReviews.length})
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="gap-2 rounded-none px-6 py-2.5 data-[state=active]:bg-[#25215d] data-[state=active]:text-white font-bold transition-all"
              >
                <FileText className="h-4 w-4" />
                Review History ({completedReviews.length})
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value={activeTab} className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <Card className="border border-gray-200 rounded-none overflow-hidden">
              <CardHeader className="border-b border-gray-100 bg-gray-50/30">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <CardTitle className="text-xl font-bold text-[#25215d]">
                      {activeTab === "pending" ? "Active Review Tasks" : "Submitted Expertise"}
                    </CardTitle>
                    <CardDescription className="font-medium text-gray-500">
                      {activeTab === "pending"
                        ? "The following manuscripts are awaiting your expert evaluation."
                        : "A record of the peer reviews you have successfully contributed."}
                    </CardDescription>
                  </div>
                  {displayedReviews.length > 0 && (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="rounded-none border-gray-300 h-9 font-bold">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <LoadingSpinner size="lg" />
                    <p className="font-bold text-[#25215d] animate-pulse">Loading assigned reviews...</p>
                  </div>
                ) : displayedReviews.length === 0 ? (
                  <div className="text-center py-24 bg-white">
                    <div className="w-20 h-20 bg-gray-50 rounded-none flex items-center justify-center mx-auto mb-6 border border-dashed border-gray-200">
                      <FileText className="h-8 w-8 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">No {activeTab} reviews found</h3>
                    <p className="text-gray-500 max-w-xs mx-auto mt-2">Any reviews in this category will appear here for your management.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {displayedReviews.map((review) => (
                      <div
                        key={review.id}
                        className="group flex flex-col md:flex-row items-start md:items-center justify-between p-6 hover:bg-gray-50 transition-colors gap-6"
                      >
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="rounded-none text-[10px] font-mono border-gray-200 bg-white">
                              #{review.manuscript?.id || review.manuscript_id}
                            </Badge>
                            <span className="text-[10px] font-bold text-[#1782c5] uppercase tracking-wider">
                              Round #{review.round_number || 1}
                            </span>
                          </div>

                          <h4 className="text-lg font-bold text-[#25215d] group-hover:text-[#1782c5] transition-colors leading-tight">
                            {review.manuscript?.title || "Untitled Manuscript"}
                          </h4>

                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-gray-500">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-3.5 w-3.5 text-gray-400 my-auto flex" />
                              <span>Assigned: <span className="text-gray-700 my-auto leading-[100%]">{review.created_at ? new Date(review.created_at).toLocaleDateString() : 'N/A'}</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-3.5 w-3.5 text-red-400 my-auto flex" />
                              <span className="text-gray-700 my-auto leading-[90%] flex">Due: <span className="">{review.due_at ? new Date(review.due_at).toLocaleDateString() : 'N/A'}</span></span>
                            </div>
                            {review.decision && (
                              <div className="flex items-center gap-2">
                                <TrendingUp className="h-3.5 w-3.5 text-gray-400 my-auto flex" />
                                <span className="capitalize my-auto leading-[100%]">Recommendation: <span className="text-gray-700 font-bold">{review.decision.replace("_", " ")}</span></span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-4 w-full md:w-auto shrink-0 self-stretch md:self-center">
                          <div className="hidden sm:block">
                            <StatusBadge status={review.status as any} />
                          </div>
                          <Button
                            asChild
                            className={`flex-1 md:flex-initial rounded-none font-semibold py-3 px-6 rounded-full transition-all ${activeTab === "pending"
                              ? "bg-[#1782c5] hover:bg-[#12669b] text-white"
                              : "bg-white border border-gray-300 text-[#25215d] hover:bg-gray-50"
                              }`}
                          >
                            <Link href={`/dashboard/reviewer/reviews/${review.id}`}>
                              {activeTab === "pending" ? "Start Review" : "View Submission"}
                            </Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </RequireRole>
  )
}
