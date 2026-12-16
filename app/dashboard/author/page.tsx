"use client"

import { useManuscripts } from "@/hooks/use-api"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Button } from "@/components/ui/button"
import { FileText, Clock, CheckCircle, ArrowRight, Plus, FileInput } from "@/components/ui/icons"
import Link from "next/link"

export default function AuthorDashboardPage() {
  return (
    <RequireRole roles={["author"]}>
      <AuthorDashboardContent />
    </RequireRole>
  )
}

function AuthorDashboardContent() {
  const { data, isLoading } = useManuscripts()

  const manuscripts = data?.data || []

  const stats = {
    total: manuscripts.length,
    submitted: manuscripts.filter((m) => m.status === "submitted").length,
    underReview: manuscripts.filter((m) => m.status === "under_review").length,
    accepted: manuscripts.filter((m) => m.status === "accepted").length,
    rejected: manuscripts.filter((m) => m.status === "rejected").length,
  }

  const recentManuscripts = manuscripts.slice(0, 5)

  return (
    <div>
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Author Dashboard</h1>
          <p className="text-gray-600">Manage your manuscript submissions and track their status</p>
        </div>
        <Button asChild className="bg-mubas-process-blue hover:bg-mubas-process-blue/90 text-white gap-2 w-full sm:w-auto">
          <Link href="/dashboard/author/manuscripts/new">
            <Plus className="h-4 w-4" />
            Submit Manuscript
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white border-gray-200 hover:shadow-md transition-shadow p-0">
          <CardContent className="p-6 flex items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-sm tracking-wide text-gray-600 font-medium uppercase">Total Manuscripts</p>
              <p className="text-4xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="p-3 bg-mubas-process-blue rounded-full">
              <FileText className="h-6 w-6 text-white" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200 hover:shadow-md transition-shadow p-0">
          <CardContent className="p-6 flex items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-sm tracking-wide text-gray-600 font-medium uppercase">Submitted</p>
              <p className="text-3xl font-bold text-gray-900">{stats.submitted}</p>
            </div>
            <div className="p-3 bg-mubas-dark-blue rounded-full">
              <FileInput className="h-6 w-6 text-white" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200 hover:shadow-md transition-shadow p-0">
          <CardContent className="p-6 flex items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-sm tracking-wide text-gray-600 font-medium uppercase">Under Review</p>
              <p className="text-3xl font-bold text-gray-900">{stats.underReview}</p>
            </div>
            <div className="p-3 bg-mubas-gold rounded-full">
              <Clock className="h-6 w-6 text-white" />
            </div>

          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200 hover:shadow-md transition-shadow p-0">
          <CardContent className="p-6 flex items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-sm tracking-wide text-gray-600 font-medium uppercase">Accepted</p>
              <p className="text-3xl font-bold text-gray-900">{stats.accepted}</p>
            </div>
            <div className="p-3 bg-green-600 rounded-full">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>

          </CardContent>
        </Card>
      </div>

      {/* Recent Manuscripts */}
      <Card className="bg-white border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <CardTitle className="text-xl text-gray-900">Recent Manuscripts</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Your latest submissions and their status</p>
          </div>
          <Link href="/dashboard/author/manuscripts" className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CardHeader>
        <CardContent className="pt-6">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner />
            </div>
          ) : recentManuscripts.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-200">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600 mb-3 font-medium">No manuscripts yet</p>
              <p className="text-sm text-gray-500 mb-4">Start by submitting your first manuscript</p>
              <Button asChild className="bg-mubas-process-blue hover:bg-mubas-process-blue/90 text-white gap-2">
                <Link href="/dashboard/author/manuscripts/new">
                  <Plus className="h-4 w-4" />
                  Submit Manuscript
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentManuscripts.map((manuscript) => (
                <Link
                  key={manuscript.id}
                  href={`/dashboard/author/manuscripts/${manuscript.id}`}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-mubas-process-blue/10 hover:border-blue-200 transition-colors group"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {manuscript.title}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Submitted: {manuscript.created_at ? new Date(manuscript.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      }) : "N/A"}
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <StatusBadge status={manuscript.status} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
