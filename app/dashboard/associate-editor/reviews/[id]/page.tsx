"use client"

import { use } from "react"
import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useReview, useDownloadManuscript, useDownloadReviewAttachment } from "@/hooks/use-api"
import { ArrowLeft, CalendarDays, Download, FileText, MessageSquareText, Shield, User } from "@/components/ui/icons"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api"
import type { ReviewAttachment } from "@/lib/types"

export default function AssociateEditorReviewDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)

    return (
        <RequireRole roles={["associate_editor", "chief_editor", "super-admin"]}>
            <ReviewDetails reviewId={id} />
        </RequireRole>
    )
}

function ReviewDetails({ reviewId }: { reviewId: string }) {
    const { data: review, isLoading, error } = useReview(reviewId)
    const { trigger: downloadManuscript, isMutating: isDownloadingManuscript } = useDownloadManuscript()
    const { trigger: downloadAttachment, isMutating: isDownloadingAttachment } = useDownloadReviewAttachment()
    const { toast } = useToast()

    const handleDownloadManuscript = async () => {
        if (!review?.manuscript) return
        try {
            await downloadManuscript({
                manuscriptId: review.manuscript.id,
                filename: review.manuscript.file_name || `manuscript-${review.manuscript.id}.pdf`
            })
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Could not download the manuscript."
            toast({ title: "Download Failed", description: message, variant: "destructive" })
        }
    }

    const handleDownloadAttachment = async (attachment: ReviewAttachment) => {
        try {
            if (attachment.download_url) {
                const response = await fetch(attachment.download_url, {
                    headers: {
                        Authorization: `Bearer ${api.getToken()}`,
                    },
                })

                if (!response.ok) {
                    throw new Error("Download failed")
                }

                const blob = await response.blob()
                const url = window.URL.createObjectURL(blob)
                const link = document.createElement("a")
                link.href = url
                link.download = attachment.original_name || attachment.filename
                document.body.appendChild(link)
                link.click()
                link.remove()
                window.URL.revokeObjectURL(url)
                return
            }

            await downloadAttachment({
                reviewId: Number(reviewId),
                filename: attachment.filename,
            })
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Could not download the attachment."
            toast({ title: "Download Failed", description: message, variant: "destructive" })
        }
    }

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <LoadingSpinner size="lg" />
            </div>
        )
    }

    if (error || !review) {
        return (
            <div className="text-center py-12 space-y-4">
                <p className="text-muted-foreground">Unable to load review details.</p>
                <Button asChild variant="outline">
                    <Link href="/dashboard/associate-editor/reviews">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to reviews
                    </Link>
                </Button>
            </div>
        )
    }

    const formatDate = (value?: string | null) => {
        if (!value) return "—"
        return new Date(value).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
    }

    return (
        <div className="space-y-6">
            <Link
                href="/dashboard/associate-editor/reviews"
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to reviews
            </Link>

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                        <span>Review ID {review.id}</span>
                        <span>•</span>
                        <span className="capitalize">{review.review_type?.replace("_", " ") || "Standard"} review</span>
                        <span>•</span>
                        <span>Round {review.round_number || 1}</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">Review details</h1>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Status & recommendation</CardTitle>
                        <CardDescription>Current review state</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-2">Status</p>
                            <Badge variant="secondary" className="w-fit capitalize px-3 py-1">
                                {review.status}
                            </Badge>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-2">Recommendation</p>
                            <Badge className="capitalize px-3 py-1">
                                {review.decision || review.recommendation || "Pending"}
                            </Badge>
                        </div>
                        <div className="space-y-3 border-t pt-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Assigned</span>
                                <span className="font-medium">{formatDate(review.assigned_at)}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Due</span>
                                <span className="font-medium">{formatDate(review.due_at)}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Submitted</span>
                                <span className="font-medium">{formatDate(review.submitted_at)}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-lg">Reviewer</CardTitle>
                        <CardDescription>Assigned reviewer and review invitation status</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="rounded-full bg-gray-100 p-2">
                                    <User className="h-4 w-4 text-gray-700" />
                                </div>
                                <div>
                                    <p className="font-semibold text-base">{review.reviewer?.name || "Unassigned reviewer"}</p>
                                    <p className="text-sm text-muted-foreground">{review.reviewer?.email || "No email provided"}</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="rounded-full bg-gray-100 p-2">
                                    <Shield className="h-4 w-4 text-gray-700" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Invitation</p>
                                    <Badge variant="outline" className="mt-2 capitalize">
                                        {review.invitation_status || "Accepted"}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between border-b bg-muted/30 pb-4">
                    <div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">
                            <FileText className="h-3 w-3" />
                            Manuscript
                        </div>
                        <CardTitle className="text-xl">{review.manuscript?.title || "Untitled manuscript"}</CardTitle>
                    </div>
                    {review.manuscript?.id && (
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/dashboard/associate-editor/manuscripts/${review.manuscript.id}`}>
                                    <FileText className="h-4 w-4 mr-2" />
                                    View manuscript
                                </Link>
                            </Button>
                            <Button variant="outline" size="sm" onClick={handleDownloadManuscript} disabled={isDownloadingManuscript}>
                                <Download className="h-4 w-4 mr-2" />
                                {isDownloadingManuscript ? "Preparing..." : "Download manuscript"}
                            </Button>
                        </div>
                    )}
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Manuscript ID</p>
                            <p className="font-mono text-sm mt-1">#{review.manuscript?.id || review.manuscript_id}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Author</p>
                            <div className="flex items-center gap-2 text-sm mt-1">
                                <User className="h-4 w-4 text-muted-foreground" />
                                {review.manuscript?.author?.name || "Unknown author"}
                            </div>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Abstract</p>
                        <p className="text-sm leading-relaxed text-muted-foreground italic mt-2">
                            {review.manuscript?.abstract || "No abstract available."}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Keywords</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {review.manuscript?.keywords ? (
                                review.manuscript.keywords.split(",").map((keyword) => (
                                    <Badge key={keyword} variant="outline" className="font-normal text-xs">
                                        {keyword.trim()}
                                    </Badge>
                                ))
                            ) : (
                                <span className="text-sm text-muted-foreground">No keywords</span>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-indigo-50/10 border-indigo-100">
                    <CardHeader>
                        <div className="flex items-center gap-2 text-xs text-indigo-600 uppercase font-bold tracking-wider mb-1">
                            <MessageSquareText className="h-3 w-3" />
                            Feedback to author
                        </div>
                        <CardTitle className="text-lg">Comments to author</CardTitle>
                        <CardDescription>Visible to the author</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {review.comments_to_author ? (
                            <p className="text-base whitespace-pre-wrap leading-relaxed">{review.comments_to_author}</p>
                        ) : review.comments ? (
                            <p className="text-base whitespace-pre-wrap leading-relaxed">{review.comments}</p>
                        ) : (
                            <p className="text-sm text-muted-foreground">No author-facing comments provided.</p>
                        )}
                    </CardContent>
                </Card>

                <Card className="bg-amber-50/10 border-amber-100">
                    <CardHeader>
                        <div className="flex items-center gap-2 text-xs text-amber-600 uppercase font-bold tracking-wider mb-1">
                            <Shield className="h-3 w-3" />
                            Confidential notes
                        </div>
                        <CardTitle className="text-lg text-amber-900">Comments to editor</CardTitle>
                        <CardDescription>Restricted to editorial team</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {review.comments_to_editor ? (
                            <p className="text-base whitespace-pre-wrap leading-relaxed text-amber-900/80">{review.comments_to_editor}</p>
                        ) : (
                            <p className="text-sm text-muted-foreground italic">No confidential editor comments provided.</p>
                        )}
                    </CardContent>
                </Card>
            </div>

            {review.attachments && review.attachments.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>Review attachments</CardTitle>
                        <CardDescription>Files submitted with this review</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {review.attachments.map((file, index) => (
                            <div key={`${file.filename}-${index}`} className="flex items-center justify-between gap-3 rounded-md border bg-muted/20 p-3">
                                <div className="min-w-0">
                                    <p className="truncate font-medium">{file.original_name || file.filename}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {file.mime || "Unknown type"}
                                        {file.size ? ` • ${(file.size / 1024 / 1024).toFixed(2)} MB` : ""}
                                    </p>
                                </div>
                                <Button variant="outline" size="sm" onClick={() => handleDownloadAttachment(file)} disabled={isDownloadingAttachment}>
                                    <Download className="h-4 w-4 mr-2" />
                                    Download
                                </Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
