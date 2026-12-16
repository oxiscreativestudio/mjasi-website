"use client"

import { useState, use } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useManuscript, useAssignReviewers, useManuscriptDecision, useUsers, useAssignEditor, useAssignRecommendedReviewer, useReviewers } from "@/hooks/use-api"
import { api } from "@/lib/api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import {
    ArrowLeft,
    FileText,
    Download,
    Loader2,
    AlertCircle,
    User,
    Calendar,
    Users,
    ClipboardCheck,
    CheckCircle,
    XCircle,
    Clock,
    BookOpen,
    UserPlus
} from "@/components/ui/icons"
import Link from "next/link"
import { formatAuthors } from "@/lib/helpers"
import { mutate } from "swr"
import type { ApiError } from "@/lib/api"

export default function AssociateEditorManuscriptDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const router = useRouter()
    const { toast } = useToast()

    const { user, hasRole } = useAuth()
    const { data: manuscript, isLoading, mutate: mutateManuscript } = useManuscript(id)
    const { data: reviewers } = useUsers({ role: "reviewer" })
    const { data: associateEditors } = useUsers({ role: "associate_editor" })

    const { trigger: assignReviewers, isMutating: isAssigning } = useAssignReviewers(id)
    const { trigger: makeDecision, isMutating: isDeciding } = useManuscriptDecision(id)
    const { trigger: assignEditor, isMutating: isAssigningEditor } = useAssignEditor(id)

    const [selectedReviewers, setSelectedReviewers] = useState<number[]>([])
    const [selectedAssociateEditor, setSelectedAssociateEditor] = useState<string>("")
    const [decision, setDecision] = useState("")
    const [editorComments, setEditorComments] = useState("")
    const [error, setError] = useState<string | null>(null)

    const handleAssignReviewers = async () => {
        if (selectedReviewers.length === 0) {
            setError("Please select at least one reviewer")
            return
        }
        setError(null)
        try {
            await assignReviewers({ reviewer_ids: selectedReviewers })
            toast({
                title: "Reviewers Assigned",
                description: "The selected reviewers have been assigned to this manuscript.",
            })
            mutateManuscript()
            setSelectedReviewers([])
        } catch (err) {
            const apiError = err as ApiError
            setError(apiError.message || "Failed to assign reviewers")
        }
    }

    const handleDecision = async () => {
        if (!decision) {
            setError("Please select a decision")
            return
        }
        setError(null)
        try {
            await makeDecision({ decision, editor_comments: editorComments || undefined })
            toast({
                title: "Decision Made",
                description: `The manuscript has been marked as ${decision.replace("_", " ")}.`,
            })
            mutateManuscript()
            router.push("/dashboard/associate-editor/manuscripts")
        } catch (err) {
            const apiError = err as ApiError
            setError(apiError.message || "Failed to make decision")
        }
    }

    const [isResetting, setIsResetting] = useState(false)
    // Generic confirm modal state
    const [confirmOpen, setConfirmOpen] = useState(false)
    const [confirmTitle, setConfirmTitle] = useState<string | undefined>(undefined)
    const [confirmDescription, setConfirmDescription] = useState<string | undefined>(undefined)
    const [confirmIntent, setConfirmIntent] = useState<"default" | "danger">("danger")
    const [confirmProcessing, setConfirmProcessing] = useState(false)
    const [confirmAction, setConfirmAction] = useState<(() => Promise<void>) | null>(null)

    const handleResetReviewers = () => {
        setConfirmTitle("Remove all reviewers?")
        setConfirmDescription("This will remove all assigned reviewers from this manuscript. This action cannot be undone.")
        setConfirmIntent("danger")
        setConfirmAction(async () => {
            setConfirmProcessing(true)
            try {
                await api.post(`/manuscripts/${id}/reset-reviewers`, {})
                toast({ title: "Reviewers Reset", description: "All reviewer assignments have been removed." })
                mutateManuscript()
            } catch (err: any) {
                toast({ title: "Error", description: err?.message || "Failed to reset reviewers.", variant: "destructive" })
            } finally {
                setConfirmProcessing(false)
            }
        })
        setConfirmOpen(true)
    }

    const toggleReviewer = (reviewerId: number) => {
        setSelectedReviewers((prev) =>
            prev.includes(reviewerId) ? prev.filter((id) => id !== reviewerId) : [...prev, reviewerId],
        )
    }

    if (isLoading) {
        return (
            <RequireRole roles={["associate_editor", "chief_editor", "super-admin"]}>
                <div className="flex justify-center py-12">
                    <LoadingSpinner size="lg" />
                </div>
            </RequireRole>
        )
    }

    if (!manuscript) {
        return (
            <RequireRole roles={["associate_editor", "chief_editor", "super-admin"]}>
                <div className="text-center py-12">
                    <h2 className="text-xl font-semibold">Manuscript not found</h2>
                    <Button asChild className="mt-4 rounded-none">
                        <Link href="/dashboard/associate-editor/manuscripts">Back to Manuscripts</Link>
                    </Button>
                </div>
            </RequireRole>
        )
    }

    const isAssignedToMe = manuscript.assigned_editor_id === user?.id || hasRole("chief_editor") || hasRole("super-admin")

    if (!isAssignedToMe) {
        return (
            <div className="p-8 text-center bg-white border border-red-100">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-gray-900">Access Denied</h2>
                <p className="text-gray-600 mt-2">You are not the assigned Associate Editor for this manuscript.</p>
                <Button asChild className="mt-6 rounded-none bg-mubas-dark-blue" onClick={() => router.push('/dashboard/associate-editor')}>
                    <Link href="/dashboard/associate-editor">Return to Dashboard</Link>
                </Button>
            </div>
        )
    }

    const canAssignReviewers =
        manuscript.status !== "published" &&
        (manuscript.status === "submitted" || manuscript.status === "under_review")

    const acceptReviewsCount = manuscript.reviews?.filter((r: any) => r.decision === 'accept').length || 0

    const canMakeDecision =
        manuscript.status !== "published" &&
        manuscript.status === "under_review" && (
            hasRole("chief_editor") || (hasRole("associate_editor") && acceptReviewsCount >= 2)
        )

    return (
        <RequireRole roles={["associate_editor", "chief_editor", "super-admin"]}>
            <div className="space-y-6">
                {/* Breadcrumb / Back */}
                <Button
                    variant="ghost"
                    className="pl-0 hover:bg-transparent text-gray-500 hover:text-gray-900"
                    onClick={() => router.back()}
                >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Manuscripts
                </Button>

                {/* Header */}
                <div className="flex items-start justify-between border-b pb-6 border-gray-200">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="bg-gray-100 text-gray-600 px-2 py-0.5 text-xs font-mono font-bold rounded-none border border-gray-200">
                                MS-{manuscript.id}
                            </span>
                            <StatusBadge status={manuscript.status as any} />
                        </div>
                        <h1 className="text-3xl font-bold text-mubas-dark-blue leading-tight max-w-4xl">{manuscript.title}</h1>
                        <div className="flex items-center gap-6 mt-4 text-sm text-gray-600">
                            <span className="flex items-center gap-2">
                                <User className="h-4 w-4 text-gray-400" />
                                <span className="font-medium text-gray-900">{manuscript.author?.name || "Unknown Author"}</span>
                            </span>
                            <span className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-gray-400" />
                                <span>Submitted: {manuscript.created_at ? new Date(manuscript.created_at).toLocaleDateString() : "N/A"}</span>
                            </span>
                            {manuscript.authors && (
                                <span className="flex items-center gap-2">
                                    <BookOpen className="h-4 w-4 text-gray-400" />
                                    <span className="max-w-[200px] truncate" title={formatAuthors(manuscript.authors)}>Authors: {formatAuthors(manuscript.authors)}</span>
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {manuscript.pdf_url && (
                            <Button asChild className="bg-mubas-process-blue hover:bg-blue-900 text-white rounded-none">
                                <a href={manuscript.pdf_url} target="_blank" rel="noopener noreferrer">
                                    <Download className="mr-1 h-4 w-4" />
                                    Download Document
                                </a>
                            </Button>
                        )}
                    </div>
                </div>

                {error && (
                    <Alert variant="destructive" className="rounded-none border-red-200 bg-red-50">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-700 font-medium">{error}</AlertDescription>
                    </Alert>
                )}

                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-8">
                        <Card className="rounded-none border-gray-200 shadow-none">
                            <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                                <CardTitle className="flex items-center gap-2 text-lg font-bold text-gray-900">
                                    <FileText className="h-5 w-5 text-gray-500" />
                                    Abstract
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                {manuscript.abstract ? (
                                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{manuscript.abstract}</p>
                                ) : (
                                    <p className="text-gray-400 italic">No abstract provided.</p>
                                )}
                            </CardContent>
                        </Card>

                        <Card className="rounded-none border-gray-200 shadow-none">
                            <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                                <CardTitle className="flex items-center gap-2 text-lg font-bold text-gray-900">
                                    <ClipboardCheck className="h-5 w-5 text-gray-500" />
                                    Peer Reviews
                                </CardTitle>
                                <CardDescription>Feedback from assigned reviewers</CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6">
                                {manuscript.reviews && manuscript.reviews.length > 0 ? (
                                    <div className="space-y-4">
                                        {manuscript.reviews.map((review: any) => (
                                            <ReviewItem key={review.id} review={review} />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8 text-gray-500">
                                        <AlertCircle className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                                        <p>No reviews have been completed yet.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card className="rounded-none border-gray-200 shadow-none">
                            <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                                <CardTitle className="flex items-center gap-2 text-lg font-bold text-gray-900">
                                    <Clock className="h-5 w-5 text-gray-500" />
                                    Status Timeline
                                </CardTitle>
                                <CardDescription>Tracking every status change</CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6">
                                {(manuscript as any).status_history && (manuscript as any).status_history.length > 0 ? (
                                    <div className="space-y-4">
                                        {(manuscript as any).status_history.map((entry: any, index: number) => (
                                            <div key={`${entry.status}-${index}`} className="flex gap-3">
                                                <div className="flex flex-col items-center">
                                                    <div className="h-3 w-3 rounded-full bg-mubas-dark-blue" />
                                                    {index !== (manuscript as any).status_history.length - 1 && (
                                                        <div className="w-px flex-1 bg-gray-200" />
                                                    )}
                                                </div>
                                                <div className="flex-1 pb-4 border-b last:border-none border-gray-100">
                                                    <div className="flex items-center justify-between">
                                                        <StatusBadge status={entry.status} />
                                                        <span className="text-xs text-gray-500">
                                                            {new Date(entry.changed_at).toLocaleString()}
                                                        </span>
                                                    </div>
                                                    {entry.note && <p className="text-sm text-gray-600 mt-2">{entry.note}</p>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500 italic">No historical events recorded yet.</p>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className={`rounded-none border-gray-200 shadow-none ${!canAssignReviewers ? 'opacity-60 grayscale' : 'border-l-4 border-l-mubas-process-blue'}`}>
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-base font-bold text-mubas-dark-blue">
                                    <Users className="h-5 w-5" />
                                    Assign Reviewers
                                </CardTitle>
                                <CardDescription>Select reviewers from the pool</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {canAssignReviewers ? (
                                    <div className="space-y-4">
                                        <div className="space-y-2 max-h-60 overflow-y-auto pr-2 border border-gray-100 p-2 bg-gray-50">
                                            {reviewers?.data?.length === 0 ? (
                                                <p className="text-sm text-gray-500 p-2">No reviewers found.</p>
                                            ) : (
                                                reviewers?.data?.filter((r) =>
                                                    // Filter out already assigned reviewers
                                                    !manuscript.reviews?.some((existing: any) => existing.reviewer_id === r.id)
                                                ).map((reviewer) => (
                                                    <div key={reviewer.id} className="flex items-start space-x-3 p-2 hover:bg-white transition-colors border-b border-transparent hover:border-gray-200">
                                                        <Checkbox
                                                            id={`reviewer-${reviewer.id}`}
                                                            checked={selectedReviewers.includes(reviewer.id)}
                                                            onCheckedChange={() => toggleReviewer(reviewer.id)}
                                                            className="mt-0.5 rounded-none"
                                                        />
                                                        <div className="grid gap-0.5 leading-none">
                                                            <Label htmlFor={`reviewer-${reviewer.id}`} className="font-semibold text-gray-900 cursor-pointer text-sm">
                                                                {reviewer.name}
                                                            </Label>
                                                            <span className="text-xs text-gray-500">{reviewer.email}</span>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                        <Button
                                            onClick={handleAssignReviewers}
                                            className="w-full rounded-none bg-mubas-process-blue hover:bg-blue-700"
                                            disabled={isAssigning || selectedReviewers.length === 0}
                                        >
                                            {isAssigning && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                            Assign {selectedReviewers.length > 0 ? `(${selectedReviewers.length})` : ''} Reviewers
                                        </Button>
                                        <Button
                                            onClick={handleResetReviewers}
                                            className="w-full rounded-none border border-red-300 text-red-700 bg-red-50 hover:bg-red-100"
                                            disabled={isResetting}
                                        >
                                            {isResetting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                                            Reset Reviewers
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="bg-gray-100 p-3 text-sm text-gray-500">
                                        {manuscript.status === 'published'
                                            ? "Reviewers cannot be assigned to published manuscripts."
                                            : "Reviewers can only be assigned when status is submitted or under review."
                                        }
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card className={`rounded-none border-gray-200 shadow-none ${!canMakeDecision ? 'opacity-60' : 'border-l-4 border-l-purple-500'}`}>
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-base font-bold text-mubas-dark-blue">
                                    <CheckCircle className="h-5 w-5" />
                                    Editorial Recommendation
                                </CardTitle>
                                <CardDescription>Suggest final manuscript status</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {canMakeDecision ? (
                                    <div className="space-y-4">
                                        <RadioGroup value={decision} onValueChange={setDecision} className="gap-2">
                                            <Label
                                                htmlFor="accepted"
                                                className={`flex items-center justify-between p-3 border cursor-pointer hover:bg-green-50 transition-colors ${decision === 'accepted' ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <RadioGroupItem value="accepted" id="accepted" className="text-green-600" />
                                                    <span>Accept</span>
                                                </div>
                                                <CheckCircle className="h-4 w-4 text-green-600" />
                                            </Label>

                                            <Label
                                                htmlFor="revision"
                                                className={`flex items-center justify-between p-3 border cursor-pointer hover:bg-amber-50 transition-colors ${decision === 'revision_required' ? 'border-amber-500 bg-amber-50' : 'border-gray-200'}`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <RadioGroupItem value="revision_required" id="revision" className="text-amber-600" />
                                                    <span>Revision Required</span>
                                                </div>
                                                <Clock className="h-4 w-4 text-amber-600" />
                                            </Label>

                                            <Label
                                                htmlFor="rejected"
                                                className={`flex items-center justify-between p-3 border cursor-pointer hover:bg-red-50 transition-colors ${decision === 'rejected' ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <RadioGroupItem value="rejected" id="rejected" className="text-red-600" />
                                                    <span>Reject</span>
                                                </div>
                                                <XCircle className="h-4 w-4 text-red-600" />
                                            </Label>
                                        </RadioGroup>

                                        <div className="space-y-2">
                                            <Label className="text-xs font-bold text-gray-500 uppercase">Recommendation Comments</Label>
                                            <Textarea
                                                placeholder="Add comments for the chief editor..."
                                                rows={4}
                                                value={editorComments}
                                                onChange={(e) => setEditorComments(e.target.value)}
                                                className="rounded-none text-sm resize-none"
                                            />
                                        </div>

                                        <Button
                                            onClick={handleDecision}
                                            className="w-full rounded-none bg-purple-600 hover:bg-purple-700 text-white"
                                            disabled={isDeciding || !decision}
                                        >
                                            {isDeciding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                            Submit Recommendation
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="bg-gray-100 p-3 text-sm text-gray-500">
                                        Recommendations can only be made when status is <span className="font-mono font-bold">under_review</span> and required reviews are completed.
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
            <ConfirmDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title={confirmTitle}
                description={confirmDescription}
                confirmLabel={confirmIntent === "danger" ? "Confirm" : "Confirm"}
                intent={confirmIntent}
                onConfirm={async () => {
                    if (confirmAction) await confirmAction()
                }}
                isProcessing={confirmProcessing}
            />
        </RequireRole>
    )
}

function ReviewItem({ review }: { review: any }) {
    const { trigger: assignRec, isMutating } = useAssignRecommendedReviewer(review.id)
    const { toast } = useToast()
    const [isDeleting, setIsDeleting] = useState(false)

    const [confirmOpenR, setConfirmOpenR] = useState(false)
    const [confirmProcessingR, setConfirmProcessingR] = useState(false)
    const [confirmTitleR, setConfirmTitleR] = useState<string | undefined>(undefined)
    const [confirmDescriptionR, setConfirmDescriptionR] = useState<string | undefined>(undefined)

    const handleAssignRec = async () => {
        try {
            await assignRec()
            toast({ title: "Reviewer Assigned", description: "The recommended reviewer has been invited." })
            mutate((key) => typeof key === "string" && key.includes("/manuscripts"))
        } catch (e: any) {
            toast({ title: "Error", description: "Failed to assign reviewer.", variant: "destructive" })
        }
    }
    const handleUnassign = () => {
        const name = review.reviewer?.name || review.reviewer_email || "this reviewer"
        setConfirmTitleR(`Unassign ${name}?`)
        setConfirmDescriptionR("This will unassign the reviewer from the manuscript. This action can be reversed by reassigning.")
        setConfirmOpenR(true)
    }

    const handleConfirmUnassign = async () => {
        setConfirmProcessingR(true)
        setIsDeleting(true)
        try {
            await api.delete(`/reviews/${review.id}`)
            toast({ title: "Reviewer Unassigned", description: "The reviewer has been removed from this manuscript." })
            mutate((key) => typeof key === "string" && key.includes("/manuscripts"))
            setConfirmOpenR(false)
        } catch (e: any) {
            toast({ title: "Error", description: e?.message || "Failed to unassign reviewer.", variant: "destructive" })
        } finally {
            setIsDeleting(false)
            setConfirmProcessingR(false)
        }
    }

    return (
        <div className="p-4 border border-gray-200 bg-gray-50/30 rounded-none relative">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">{review.reviewer?.name || "Unknown Reviewer"}</span>
                        {(review.invitation_status === 'invited' || review.invitation_status === 'declined') ? (
                            <Badge variant={review.invitation_status === 'declined' ? "destructive" : "secondary"}>
                                {review.invitation_status === 'declined' ? 'Declined Invitation' : 'Invitation Sent'}
                            </Badge>
                        ) : (
                            <StatusBadge status={review.status} />
                        )}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        Assigned: {review.created_at ? new Date(review.created_at).toLocaleDateString() : 'N/A'}
                    </div>
                    {review.decline_reason && (
                        <p className="text-sm text-red-600 mt-2 italic">Declined: "{review.decline_reason}"</p>
                    )}
                    {review.recommended_reviewer_name && (
                        <div className="mt-2 p-2 bg-blue-50 border border-blue-100 rounded text-sm">
                            <span className="font-semibold text-blue-900">Recommended Reviewer:</span>
                            {review.recommended_reviewer_name} ({review.recommended_reviewer_email})
                            {!review.recommended_reviewer_assigned && (
                                <Button variant="link" size="sm" onClick={handleAssignRec} disabled={isMutating} className="h-auto p-0 ml-2 text-blue-700">
                                    {isMutating ? "Assigning..." : "Assign Now"}
                                </Button>
                            )}
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    {review.decision && (
                        <div className={`px-3 py-1 text-sm font-bold border rounded-none ${review.decision === 'accept' ? 'bg-green-50 text-green-700 border-green-200' :
                            review.decision === 'reject' ? 'bg-red-50 text-red-700 border-red-200' :
                                'bg-amber-50 text-amber-700 border-amber-200'
                            }`}>
                            Recommendation: {review.decision.replace("_", " ")}
                        </div>
                    )}
                    {review.reviewer && (
                        <Button onClick={handleUnassign} className="text-white bg-red-800 hover:bg-red-700 rounded-full py-1 px-3 text-xs" disabled={isDeleting}>
                            {isDeleting ? 'Unassigning...' : 'Unassign'}
                        </Button>
                    )}
                </div>
            </div>

            {review.comments && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-1">Comments</p>
                    <p className="text-sm text-gray-700 italic">"{review.comments}"</p>
                </div>
            )}
            <ConfirmDialog
                open={confirmOpenR}
                onOpenChange={setConfirmOpenR}
                title={confirmTitleR}
                description={confirmDescriptionR}
                confirmLabel="Unassign"
                intent="danger"
                onConfirm={handleConfirmUnassign}
                isProcessing={confirmProcessingR}
            />
        </div>
    )
}
