"use client"

import { use } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Button } from "@/components/ui/button"
import { useManuscript } from "@/hooks/use-api"
import { ManuscriptEditForm } from "@/components/forms/manuscript-editor-form"
import { ArrowLeft } from "@/components/ui/icons"

export default function AdminEditManuscriptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <RequireRole roles={["super-admin"]}>
      <EditManuscriptContent manuscriptId={id} />
    </RequireRole>
  )
}

function EditManuscriptContent({ manuscriptId }: { manuscriptId: string }) {
  const { data: manuscript, isLoading, error } = useManuscript(manuscriptId)

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error || !manuscript) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-muted-foreground">Unable to load manuscript data.</p>
        <Button asChild variant="outline">
          <Link href="/dashboard/super-admin/manuscripts">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to manuscripts
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Link
        href={`/dashboard/super-admin/manuscripts/${manuscript.id}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to details
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Edit manuscript</CardTitle>
          <CardDescription>
            Update metadata, change editorial status, or upload a revised manuscript file.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ManuscriptEditForm
            manuscript={manuscript}
            variant="super-admin"
            redirectTo="/dashboard/super-admin/manuscripts"
          />

        </CardContent>
      </Card>
    </div>
  )
}
