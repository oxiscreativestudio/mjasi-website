"use client"

import { use } from "react"
import { useManuscript, useDownloadManuscript } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ArrowLeft, Download, Edit, Calendar, Clock } from "@/components/ui/icons"
import Link from "next/link"

export default function ManuscriptDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return (
    <RequireRole roles={["author", "super-admin"]}>
      <ManuscriptDetailsContent manuscriptId={id} />
    </RequireRole>
  )
}

function ManuscriptDetailsContent({ manuscriptId }: { manuscriptId: string }) {
  const { data: manuscript, isLoading, error } = useManuscript(manuscriptId)
  const { trigger: downloadManuscript, isMutating: isDownloading } = useDownloadManuscript()
  const { toast } = useToast()

  const handleDownload = async () => {
    if (!manuscript) return
    try {
      await downloadManuscript({
        manuscriptId: manuscript.id,
        filename: manuscript.file_name || `manuscript-${manuscript.id}.pdf`
      })
    } catch (err: any) {
      toast({
        title: "Download Failed",
        description: err.message || "Could not download the manuscript.",
        variant: "destructive"
      })
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error || !manuscript) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Manuscript not found.</p>
        <Button variant="outline" asChild>
          <Link href="/dashboard/author/manuscripts">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Manuscripts
          </Link>
        </Button>
      </div>
    )
  }

  const canEdit = ["submitted", "revision_required"].includes(manuscript.status)

  return (
    <div>
      <Link
        href="/dashboard/author/manuscripts"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Manuscripts
      </Link>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">{manuscript.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {manuscript.created_at && (
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Submitted: {new Date(manuscript.created_at).toLocaleDateString()}
              </span>
            )}
            {manuscript.updated_at && (
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                Updated: {new Date(manuscript.updated_at).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={manuscript.status as any} />
          {canEdit && (
            <Button asChild>
              <Link href={`/dashboard/author/manuscripts/${manuscript.id}/edit`}>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Link>
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6">
        {/* Abstract */}
        <Card>
          <CardHeader>
            <CardTitle>Abstract</CardTitle>
          </CardHeader>
          <CardContent>
            {manuscript.abstract ? (
              <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{manuscript.abstract}</p>
            ) : (
              <p className="text-muted-foreground italic">No abstract provided.</p>
            )}
          </CardContent>
        </Card>

        {/* PDF Download */}
        {manuscript.pdf_url && (
          <Card>
            <CardHeader>
              <CardTitle>Manuscript File</CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                onClick={handleDownload}
                disabled={isDownloading}
              >
                {isDownloading ? (
                  <LoadingSpinner size="sm" className="mr-2" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Download PDF
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Reviews */}
        {manuscript.reviews && manuscript.reviews.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {manuscript.reviews.map((review, index) => (
                <div key={review.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-foreground">Review {index + 1}</span>
                    {review.decision && <StatusBadge status={review.decision as any} />}
                  </div>
                  {review.comments && (
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{review.comments}</p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Revision Required Notice */}
        {manuscript.status === "revision_required" && (
          <Card className="border-orange-200 bg-orange-50">
            <CardHeader>
              <CardTitle className="text-orange-800">Revision Required</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-orange-700 mb-4">
                Your manuscript requires revision. Please review the feedback above and submit a revised version.
              </p>
              <Button asChild>
                <Link href={`/dashboard/author/manuscripts/${manuscript.id}/edit`}>Upload Revised Version</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
