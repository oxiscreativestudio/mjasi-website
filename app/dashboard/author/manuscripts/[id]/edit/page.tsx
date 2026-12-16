"use client"

import { use } from "react"
import Link from "next/link"

import { RequireRole } from "@/components/require-role"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "@/components/ui/icons"

import { useManuscript } from "@/hooks/use-api"
import { ManuscriptEditForm } from "@/components/forms/manuscript-editor-form"

type PageProps = {
  params: Promise<{ id: string }>
}

export default function EditManuscriptPage({ params }: PageProps) {
  // Next.js “async params in client component” pattern
  const { id } = use(params)

  return (
    // Backend allows authors + admins to update; include editor if you want:
    <RequireRole roles={["author", "super-admin"]}>
      <EditManuscriptContent manuscriptId={id} />
    </RequireRole>
  )
}

function EditManuscriptContent({ manuscriptId }: { manuscriptId: string }) {
  const {
    data: manuscript,
    isLoading,
    error,
  } = useManuscript(manuscriptId)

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
        <p className="text-muted-foreground">
          Manuscript not found or an error occurred.
        </p>
        <Button asChild variant="outline">
          <Link href="/dashboard/author/manuscripts">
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
        href={`/dashboard/author/manuscripts/${manuscript.id}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to manuscript
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Update manuscript</CardTitle>
          <CardDescription>
            Upload a revised manuscript or adjust the metadata while the
            submission window is open.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ManuscriptEditForm
            manuscript={manuscript}
            variant="author"
            redirectTo={`/dashboard/author/manuscripts/${manuscript.id}`}
          />
        </CardContent>
      </Card>
    </div>
  )
}
