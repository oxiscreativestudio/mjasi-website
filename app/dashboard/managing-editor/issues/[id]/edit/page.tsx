"use client"

import { use } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, AlertCircle } from "@/components/ui/icons"
import { IssueForm } from "@/components/forms/issue-form"
import { useIssue } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"

type PageProps = {
  params: Promise<{ id: string }>
}

export default function EditIssuePage({ params }: PageProps) {
  // ✅ UNWRAP PARAMS PROPERLY
  const { id } = use(params)

  const { issue, isLoading, error } = useIssue(id)

  if (isLoading) {
    return (
      <RequireRole roles={["super-admin", "chief_editor", "managing_editor"]}>
        <div className="flex justify-center items-center py-32">
          <LoadingSpinner size="lg" />
        </div>
      </RequireRole>
    )
  }

  if (error || !issue) {
    return (
      <RequireRole roles={["super-admin", "chief_editor", "managing_editor"]}>
        <div className="max-w-2xl mx-auto py-16">
          <Card className="border border-red-200 rounded-none">
            <CardContent className="pt-10 text-center">
              <AlertCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-red-600 mb-2">
                Issue Not Found
              </h2>
              <p className="text-gray-600 mb-6">
                The issue you're trying to edit doesn't exist or was removed.
              </p>
              <Button asChild>
                <Link href="/dashboard/super-admin/issues">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Issues
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </RequireRole>
    )
  }

  return (
    <RequireRole roles={["super-admin", "chief_editor", "managing_editor"]}>
      <div className="space-y-8 max-w-6xl mx-auto pb-16">
        <div className="border-b border-gray-200 pb-6 flex justify-between items-center">
          <Link
            href={`/dashboard/managing-editor/issues/${issue.id}`}
            className="text-sm font-medium text-[#1782c5]"
          >
            <ArrowLeft className="inline h-4 w-4 mr-1" />
            Back to issue
          </Link>

          <span className="text-sm text-gray-600">
            Editing: <strong>{issue.title}</strong>
          </span>
        </div>

        <Card className="border border-gray-200 rounded-none bg-white">
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="text-xl font-bold text-[#25215d]">
              Edit Journal Issue
            </CardTitle>
            <CardDescription>
              Volume {issue.volume}, Issue {issue.number} • {issue.year}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-8">
            <IssueForm
              mode="edit"
              issue={issue}
              issueId={issue.id}
              redirectTo={`/dashboard/managing-editor/issues/${issue.id}`}
            />
          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
