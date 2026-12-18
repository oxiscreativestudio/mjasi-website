"use client"

import { use } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"

import { RequireRole } from "@/components/require-role"
import { SITE_CONFIG } from "@/lib/constants"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import {
  ArrowLeft,
  BookOpen,
  Edit,
  Trash2,
  FileText,
  Image as ImageIcon,
  Download,
} from "@/components/ui/icons"
import { useIssue, useDeleteIssue, useDownloadIssue, useDownloadIssueCover } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { mutate } from "swr"
import { DeleteConfirmationDialog } from "@/components/ui/delete-confirmation-dialog"
import { useState } from "react"

type PageProps = {
  params: Promise<{
    id: string // slug or numeric; API can accept slug for GET, but delete uses numeric id
  }>
}

export default function SingleIssuePage({ params }: PageProps) {
  // ✅ Next’s async params pattern for client components
  const { id } = use(params)

  const router = useRouter()
  const { toast } = useToast()

  // Load issue by slug or id from the URL
  const { issue, isLoading, error } = useIssue(id)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  // While loading, just show spinner
  if (isLoading) {
    return (
      <RequireRole roles={["super-admin", "editor"]}>
        <div className="flex justify-center py-20">
          <LoadingSpinner />
        </div>
      </RequireRole>
    )
  }

  // Failed / not found
  if (error) {
    return (
      <RequireRole roles={["super-admin", "editor"]}>
        <p className="text-center my-20 text-red-500">Failed to load issue.</p>
      </RequireRole>
    )
  }

  if (!issue) {
    return (
      <RequireRole roles={["super-admin", "editor"]}>
        <p className="text-center my-20 text-gray-500">Issue not found.</p>
      </RequireRole>
    )
  }


  // ✅ Now we *know* issue exists, so we can safely derive the numeric id
  const numericId = issue.id?.toString() ?? ""

  // Delete hook MUST use the numeric ID, not slug
  const { trigger: deleteIssue, isMutating: deleting } = useDeleteIssue(numericId)
  const { trigger: downloadIssue, isMutating: isDownloadingIssue } = useDownloadIssue()
  const { trigger: downloadCover, isMutating: isDownloadingCover } = useDownloadIssueCover()

  const handleDownloadIssue = async () => {
    try {
      await downloadIssue({
        issueId: issue.id,
        filename: `${issue.slug}.pdf`
      })
    } catch (err: any) {
      toast({
        title: "Download Failed",
        description: err.message || "Could not download the issue PDF.",
        variant: "destructive"
      })
    }
  }

  const handleDownloadCover = async () => {
    try {
      await downloadCover({
        issueId: issue.id,
        filename: `${issue.slug}-cover.jpg`
      })
    } catch (err: any) {
      toast({
        title: "Download Failed",
        description: err.message || "Could not download the cover image.",
        variant: "destructive"
      })
    }
  }

  const handleDelete = () => {
    setDeleteDialogOpen(true)
  }

  const onDeleteConfirm = async () => {
    try {
      await deleteIssue()
      // Revalidate any SWR keys related to issues
      mutate((key) => typeof key === "string" && key.includes("/issues"))
      router.push("/dashboard/super-admin/issues")
    } catch (error: any) {
      console.error(error)
      throw error
    }
  }

  const articleCount = issue.article_count ?? 0
  const isSpecial = issue.is_special_issue === true || issue.is_special_issue === 1
  const isVisible = issue.is_visible === true || issue.is_visible === 1

  return (
    <RequireRole roles={["super-admin", "editor"]}>
      <div className="space-y-6 max-w-6xl mx-auto pb-10">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard/super-admin/issues"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all issues
          </Link>

          <div className="flex gap-2">
            <Button variant="outline" asChild style={{ borderColor: "#1782c5" }}>
              <Link href={`/dashboard/super-admin/issues/${id}/edit`}>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Link>
            </Button>
            <Button
              variant="outline"
              className="text-destructive"
              onClick={handleDelete}
              disabled={deleting}
              style={{ borderColor: "#ef4444" }}
            >
              {deleting ? (
                <>
                  <LoadingSpinner className="h-4 w-4 mr-1" />
                  Deleting…
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Main issue card */}
        <Card className="border-0 shadow-lg" style={{ backgroundColor: "#f4f2f2" }}>
          <CardHeader className="pb-6 border-b" style={{ borderColor: "#edd899" }}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
                  style={{ backgroundColor: "#25215d" }}
                >
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold" style={{ color: "#25215d" }}>
                    {issue.title}
                  </CardTitle>
                  <CardDescription>
                    Volume {issue.volume}, Number {issue.number} ({issue.year})
                  </CardDescription>
                  <p className="text-xs text-muted-foreground mt-1">
                    Slug: <span className="font-mono">{issue.slug}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <Badge
                  className="capitalize"
                  style={{ backgroundColor: "#1782c5", color: "#ffffff" }}
                >
                  {issue.status}
                </Badge>
                <div className="flex flex-wrap gap-2 justify-end">
                  <Badge variant={isSpecial ? "default" : "outline"}>
                    {isSpecial ? "Special Issue" : "Regular Issue"}
                  </Badge>
                  <Badge variant={isVisible ? "default" : "outline"}>
                    {isVisible ? "Public" : "Hidden"}
                  </Badge>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6 space-y-8">
            {/* Description */}
            <section>
              <h3 className="font-semibold mb-2" style={{ color: "#25215d" }}>
                Description
              </h3>
              <p className="text-muted-foreground">
                {issue.description || "No description provided."}
              </p>
            </section>

            {/* Metadata + schedule */}
            <section className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2" style={{ color: "#25215d" }}>
                  Metadata
                </h3>
                <dl className="space-y-1 text-sm">
                  <div className="flex gap-2">
                    <dt className="font-medium w-32">Theme:</dt>
                    <dd>{issue.theme || "N/A"}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-medium w-32">ISSN Print:</dt>
                    <dd>{issue.issn_print || SITE_CONFIG.ISSN_PRINT}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-medium w-32">ISSN Online:</dt>
                    <dd>{issue.issn_online || SITE_CONFIG.ISSN_ONLINE}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-medium w-32">DOI Prefix:</dt>
                    <dd>{issue.doi_prefix || "N/A"}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="font-semibold mb-2" style={{ color: "#25215d" }}>
                  Schedule
                </h3>
                <dl className="space-y-1 text-sm">
                  <div className="flex gap-2">
                    <dt className="font-medium w-40">Publication Date:</dt>
                    <dd>
                      {issue.publication_date
                        ? formatDate(issue.publication_date)
                        : "N/A"}
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-medium w-40">Scheduled Release:</dt>
                    <dd>
                      {issue.scheduled_release_date
                        ? formatDate(issue.scheduled_release_date)
                        : "N/A"}
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Files / cover */}
            <section className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="font-semibold mb-2" style={{ color: "#25215d" }}>
                  Cover Image
                </h3>
                {issue.cover_image_url ? (
                  <div className="max-w-xs rounded-lg overflow-hidden border bg-white relative group">
                    <Image
                      src={issue.cover_image_url}
                      alt="Issue cover"
                      width={640}
                      height={360}
                      className="w-full h-56 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={handleDownloadCover}
                        disabled={isDownloadingCover}
                      >
                        {isDownloadingCover ? <LoadingSpinner size="sm" /> : <Download className="h-4 w-4 mr-2" />}
                        Download
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground inline-flex items-center gap-2">
                    <ImageIcon className="h-4 w-4" />
                    No cover image uploaded.
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold mb-2" style={{ color: "#25215d" }}>
                  Full Issue PDF
                </h3>
                {issue.full_issue_pdf_path ? (
                  <Button
                    onClick={handleDownloadIssue}
                    variant="outline"
                    className="inline-flex items-center gap-2"
                    style={{ borderColor: "#1782c5" }}
                    disabled={isDownloadingIssue}
                  >
                    {isDownloadingIssue ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    Download Full Issue PDF
                  </Button>
                ) : (
                  <p className="text-sm text-muted-foreground inline-flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    No full issue PDF attached.
                  </p>
                )}
              </div>
            </section>

            {/* Articles */}
            <section>
              <h3 className="font-semibold mb-2" style={{ color: "#25215d" }}>
                Articles ({articleCount})
              </h3>
              <Button
                asChild
                variant="outline"
                style={{ borderColor: "#1782c5" }}
              >
                <Link href={`/dashboard/super-admin/issues/${id}/articles`}>
                  Manage Articles
                </Link>
              </Button>
            </section>
          </CardContent>
        </Card>

        <DeleteConfirmationDialog
          open={deleteDialogOpen}
          onOpenChange={setDeleteDialogOpen}
          onConfirm={onDeleteConfirm}
          itemName={issue.title || `Issue ${issue.number}`}
          isDeleting={deleting}
        />
      </div>
    </RequireRole>
  )
}

// Helper
function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
