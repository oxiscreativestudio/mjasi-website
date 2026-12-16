"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useManuscript, useUsers, useAssignEditor, useUnassignEditor, useAssignReviewers, useManuscriptDecision } from "@/hooks/use-api"
import { RequireRole } from "@/components/require-role"
import { useAuth } from "@/contexts/auth-context"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
    ArrowLeft,
    FileText,
    User,
    Users,
    CheckCircle,
    Calendar,
    Download,
    UserPlus,
    TrendingUp,
    Clock,
    ClipboardCheck,
    AlertCircle,
    Tag,
    XCircle,
    Trash2,
    Loader2
} from "@/components/ui/icons"
import { StatusBadge } from "@/components/status-badge"
import { Badge } from "@/components/ui/badge"
import { formatAuthors } from "@/lib/helpers"

export default function ChiefEditorManuscriptPage() {
    const router = useRouter()
    const params = useParams()
    const id = params.id as string
    const { toast } = useToast()

    // Data Fetching
    const { data: manuscript, isLoading: manuscriptLoading, mutate: mutateManuscript } = useManuscript(id)
    const { data: associateEditors, isLoading: aeLoading } = useUsers({ role: "associate_editor" })
    const { data: reviewers, isLoading: reviewersLoading } = useUsers({ role: "reviewer" })

    // Mutations
    const { trigger: assignEditor, isMutating: isAssigningEditor } = useAssignEditor(id)
    const { trigger: unassignEditor, isMutating: isUnassigning } = useUnassignEditor(id)
    const { trigger: assignReviewers, isMutating: isAssigningReviewer } = useAssignReviewers(id)
    const { trigger: makeDecision, isMutating: isDeciding } = useManuscriptDecision(id)

    // State
    const [selectedAe, setSelectedAe] = useState<string>("")
    const [selectedReviewers, setSelectedReviewers] = useState<string[]>([])
    const [decision, setDecision] = useState("")
    const [editorComments, setEditorComments] = useState("")
    const [error, setError] = useState<string | null>(null)

    const getEditorName = (id: number | null | undefined) => {
        if (!id) return null
        const editor = associateEditors?.data?.find((e: any) => e.id === id)
        return editor?.name || `Editor #${id}`
    }

    // Handlers
    const handleAssignEditor = async () => {
        if (!selectedAe) return

        try {
            await assignEditor({ editor_id: parseInt(selectedAe) })
            toast({ title: "Editor Assigned", description: "Associate Editor has been assigned successfully." })
            mutateManuscript()
            setSelectedAe("")
        } catch (error: any) {
            toast({ title: "Assignment Failed", description: error.message || "Could not assign editor.", variant: "destructive" })
        }
    }

    const handleUnassignEditor = async () => {
        if (!confirm("Are you sure you want to unassign this editor?")) return

        try {
            await unassignEditor()
            toast({ title: "Editor Unassigned", description: "The editor has been removed from this manuscript." })
            mutateManuscript()
        } catch (error: any) {
            toast({ title: "Unassignment Failed", description: error.message || "Could not unassign editor.", variant: "destructive" })
        }
    }

    const handleAssignReviewers = async () => {
        if (selectedReviewers.length === 0) return

        try {
            await assignReviewers({ reviewer_ids: selectedReviewers.map(r => parseInt(r)) })
            toast({ title: "Reviewers Assigned", description: "Selected reviewers have been invited." })
            mutateManuscript()
            setSelectedReviewers([])
        } catch (error: any) {
            toast({ title: "Assignment Failed", description: error.message || "Could not assign reviewers.", variant: "destructive" })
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
        } catch (err: any) {
            setError(err.message || "Failed to make decision")
        }
    }

    if (manuscriptLoading) return <div className="flex justify-center p-8"><LoadingSpinner /></div>
    if (!manuscript) return <div className="p-8 text-center">Manuscript not found</div>

    const availableReviewers = reviewers?.data || []
    const availableAes = associateEditors?.data || []

    const acceptReviewsCount = manuscript.reviews?.filter((r: any) => r.decision === 'accept').length || 0
    const readyForDecision = acceptReviewsCount >= 2 && manuscript.status === 'under_review'

    return (
        <RequireRole roles={["chief_editor", "super-admin"]}>
            <div className="w-full mx-auto space-y-6 pb-12">
                {/* Back Link */}
                <Button
                    variant="ghost"
                    className="pl-0 hover:bg-transparent text-gray-500 hover:text-gray-900"
                    onClick={() => router.back()}
                >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Manuscripts
                </Button>

                {error && (
                    <Alert variant="destructive" className="rounded-none border-red-200 bg-red-50">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-700 font-medium">{error}</AlertDescription>
                    </Alert>
                )}

                {readyForDecision && (
                    <Alert className="rounded-none border-mubas-gold bg-mubas-gold/10 text-mubas-dark-blue">
                        <CheckCircle className="h-4 w-4 text-mubas-dark-blue" />
                        <AlertDescription className="font-bold">
                            Manuscript Ready for Decision: This manuscript has received {acceptReviewsCount} "Accept" recommendations from reviewers.
                        </AlertDescription>
                    </Alert>
                )}

                {/* Header */}
                <div className="flex items-start justify-between border-b pb-6 border-gray-200">
                    <div>
                        <h1 className="text-2xl font-bold text-mubas-dark-blue">{manuscript.title}</h1>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                            <div className="flex items-center gap-1">
                                <User className="h-4 w-4" />
                                <span>{manuscript.author?.name || 'Unknown Author'}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>{new Date(manuscript.created_at || "").toLocaleDateString()}</span>
                            </div>
                            <StatusBadge status={manuscript.status as any} />
                        </div>
                    </div>
                    {manuscript.file_path && (
                        <Button variant="outline" className="rounded-none border-mubas-process-blue text-mubas-process-blue hover:bg-mubas-process-blue/10">
                            <Download className="mr-2 h-4 w-4" />
                            Download Manuscript
                        </Button>
                    )}
                </div>

                <div className="">
                    {/* Main Content */}
                    <div className="space-y-3 grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Assignment Section */}
                        <Card className="rounded-none border-t-6 border-t-mubas-process-blue bg-white">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 py-2">
                                    <Users className="h-5 w-5 text-mubas-process-blue my-auto" />
                                    <h2 className="text-lg leading-[100%] my-auto">Editorial Assignment</h2>
                                </CardTitle>
                                <CardDescription>
                                    {manuscript.status !== 'published'
                                        ? "Assign this manuscript to an Associate Editor for handling, or directly invite Peer Reviewers."
                                        : "Historical records of editorial assignments."}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-8">
                                {/* 1. Associate Editor Assignment */}
                                <div className="space-y-4">
                                    {manuscript.status !== 'published' ? (
                                        <>
                                            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Assign Associate Editor</h3>
                                            <div className="flex gap-4">
                                                <div className="flex-1">
                                                    <Select value={selectedAe} onValueChange={setSelectedAe}>
                                                        <SelectTrigger className="rounded-none">
                                                            <SelectValue placeholder="Select Associate Editor..." />
                                                        </SelectTrigger>
                                                        <SelectContent className="rounded-none">
                                                            {aeLoading ? (
                                                                <div className="p-2 text-sm text-gray-500">Loading editors...</div>
                                                            ) : availableAes.length > 0 ? (
                                                                availableAes.map(ae => (
                                                                    <SelectItem key={ae.id} value={String(ae.id)}>
                                                                        {ae.name} ({ae.email})
                                                                    </SelectItem>
                                                                ))
                                                            ) : (
                                                                <div className="p-2 text-sm text-gray-500">No Associate Editors found</div>
                                                            )}
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <Button
                                                    onClick={handleAssignEditor}
                                                    disabled={!selectedAe || isAssigningEditor}
                                                    className="rounded-none bg-mubas-dark-blue hover:bg-mubas-process-blue"
                                                >
                                                    {isAssigningEditor ? <LoadingSpinner size="sm" /> : <UserPlus className="h-4 w-4 mr-2" />}
                                                    Assign Editor
                                                </Button>
                                            </div>
                                        </>
                                    ) : (
                                        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Assigned Associate Editor</h3>
                                    )}
                                    {manuscript.assigned_editor_id ? (
                                        <div className="flex items-center justify-between gap-2 text-sm text-blue-700 bg-blue-50 p-3 border border-blue-100">
                                            <div className="flex items-center gap-2">
                                                <CheckCircle className="h-4 w-4" />
                                                <span>Currently Assigned to: <strong>{manuscript.assigned_editor?.name || getEditorName(manuscript.assigned_editor_id)}</strong></span>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={handleUnassignEditor}
                                                disabled={isUnassigning}
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50 p-1 h-auto rounded-none"
                                            >
                                                {isUnassigning ? <Loader2 className="h-3 w-3 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                                                <span className="ml-1 text-[10px] font-bold uppercase">Unassign</span>
                                            </Button>
                                        </div>
                                    ) : (
                                        manuscript.status === 'published' && <p className="text-sm text-gray-500 italic">No direct associate editor was assigned.</p>
                                    )}
                                </div>

                                <div className="border-t border-gray-100"></div>

                                {/* 2. Reviewer Assignment */}
                                <div className="space-y-4">
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                                        {manuscript.status !== 'published' ? "Assign Peer Reviewers" : "Peer Reviewers"}
                                    </h3>
                                    {manuscript.status !== 'published' ? (
                                        <div className="space-y-4">
                                            {/* Multi-select simulation for reviewers */}
                                            <div className="border border-gray-200 p-4 max-h-60 overflow-y-auto space-y-2 bg-gray-50/50">
                                                {reviewersLoading ? (
                                                    <div className="flex justify-center py-4"><LoadingSpinner size="sm" /></div>
                                                ) : availableReviewers.length > 0 ? (
                                                    availableReviewers.map(reviewer => {
                                                        const isSelected = selectedReviewers.includes(String(reviewer.id))
                                                        return (
                                                            <div
                                                                key={reviewer.id}
                                                                onClick={() => {
                                                                    if (isSelected) {
                                                                        setSelectedReviewers(prev => prev.filter(id => id !== String(reviewer.id)))
                                                                    } else {
                                                                        setSelectedReviewers(prev => [...prev, String(reviewer.id)])
                                                                    }
                                                                }}
                                                                className={`flex items-center justify-between p-3 border cursor-pointer transition-colors ${isSelected
                                                                    ? 'bg-blue-50 border-blue-300'
                                                                    : 'bg-white border-gray-200 hover:border-blue-300'
                                                                    }`}
                                                            >
                                                                <div className="flex items-center gap-3">
                                                                    <div className={`w-8 h-8 flex items-center justify-center rounded-full text-xs font-bold ${isSelected ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-500'
                                                                        }`}>
                                                                        {reviewer.name.charAt(0)}
                                                                    </div>
                                                                    <div>
                                                                        <div className="font-medium text-gray-900">{reviewer.name}</div>
                                                                        <div className="text-xs text-gray-500">{reviewer.email}</div>
                                                                    </div>
                                                                </div>
                                                                {isSelected && <CheckCircle className="h-4 w-4 text-blue-600" />}
                                                            </div>
                                                        )
                                                    })
                                                ) : (
                                                    <div className="text-center py-4 text-sm text-gray-500">No reviewers found. Invite users to be reviewers first.</div>
                                                )}
                                            </div>

                                            <div className="flex justify-end">
                                                <Button
                                                    onClick={handleAssignReviewers}
                                                    disabled={selectedReviewers.length === 0 || isAssigningReviewer}
                                                    className="rounded-none bg-mubas-dark-blue hover:bg-mubas-process-blue"
                                                >
                                                    {isAssigningReviewer ? <LoadingSpinner size="sm" /> : <UserPlus className="h-4 w-4 mr-2" />}
                                                    Invited {selectedReviewers.length} Reviewer{selectedReviewers.length !== 1 ? 's' : ''}
                                                </Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {manuscript.reviews && manuscript.reviews.length > 0 ? (
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {manuscript.reviews.map((review: any) => (
                                                        <div key={review.id} className="p-3 border border-gray-200 bg-gray-50/50 text-sm">
                                                            <div className="font-bold text-gray-900">{review.reviewer?.name}</div>
                                                            <div className="text-xs text-gray-500 mb-2">{review.reviewer?.email}</div>
                                                            <StatusBadge status={review.status} />
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-sm text-gray-500 italic">No reviewers were assigned to this manuscript.</p>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Managerial Oversight Section */}
                        {manuscript.assigned_editor_id && (
                            <Card className="rounded-none border-gray-200 bg-white border-t-4 border-t-mubas-dark-blue h-fit">
                                <CardHeader className="pb-3">
                                    <div className="flex items-center justify-between py-2">
                                        <CardTitle className="flex items-center gap-2 text-lg leading-[100%] my-auto font-bold text-mubas-dark-blue">
                                            <TrendingUp className="h-5 w-5" />
                                            Managerial Oversight
                                        </CardTitle>
                                        <Badge variant="outline" className="rounded-none bg-white border-mubas-process-blue">
                                            Handling Editor: {manuscript.assigned_editor?.name || getEditorName(manuscript.assigned_editor_id)}
                                        </Badge>
                                    </div>
                                    <CardDescription>
                                        Tracking the progress of the assigned Associate Editor.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="pt-2">
                                    <div className="space-y-6">
                                        {/* Status Progress Bar */}
                                        <div className="relative pt-1">
                                            <div className="flex mb-2 items-center justify-between">
                                                <div>
                                                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-none text-mubas-dark-blue bg-blue-100">
                                                        Workflow Progress
                                                    </span>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-xs font-semibold inline-block text-mubas-dark-blue">
                                                        {manuscript.status === 'published' ? '100%' :
                                                            manuscript.status === 'under_review' ? '60%' :
                                                                manuscript.status === 'accepted' ? '80%' : '20%'}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-100">
                                                <div
                                                    style={{
                                                        width: manuscript.status === 'published' ? '100%' :
                                                            manuscript.status === 'under_review' ? '60%' :
                                                                manuscript.status === 'accepted' ? '80%' : '20%'
                                                    }}
                                                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-mubas-process-blue transition-all duration-500"
                                                ></div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="p-3 bg-white border border-gray-100 space-y-1">
                                                <p className="text-[10px] uppercase text-gray-400 font-bold">Reviewer Recruitment</p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium">{manuscript.reviews?.length || 0} Reviewers Invited</span>
                                                    {(manuscript.reviews?.length || 0) >= 2 ? (
                                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                                    ) : (
                                                        <Clock className="h-4 w-4 text-amber-500" />
                                                    )}
                                                </div>
                                            </div>
                                            <div className="p-3 bg-white border border-gray-100 space-y-1">
                                                <p className="text-[10px] uppercase text-gray-400 font-bold">Review Progress</p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium">
                                                        {manuscript.reviews?.filter((r: any) => r.status === 'submitted').length || 0} / {manuscript.reviews?.length || 0} Completed
                                                    </span>
                                                    {(manuscript.reviews?.filter((r: any) => r.status === 'submitted').length || 0) >= (manuscript.reviews?.length || 0) && (manuscript.reviews?.length || 0) > 0 ? (
                                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                                    ) : (
                                                        <Loader2 className="h-4 w-4 text-mubas-process-blue animate-spin" />
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-none flex items-start gap-3">
                                            <AlertCircle className="h-5 w-5 text-mubas-process-blue shrink-0 mt-0.5" />
                                            <div className="text-sm text-blue-900">
                                                <p className="font-bold">Managerial Note</p>
                                                <p>Associate Editor <strong>{manuscript.assigned_editor?.name || getEditorName(manuscript.assigned_editor_id)}</strong> is currently overseeing the peer review process. You can intervene at any time by assigning additional reviewers or making a final decision below.</p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Editorial Decision Section - ONLY FOR CHIEF EDITOR/ADMIN */}
                        <Card className={`rounded-none border-gray-200 shadow-none ${(manuscript.status === 'published' || manuscript.status === 'accepted') ? 'opacity-60' : 'border-l-4 border-l-mubas-gold'}`}>
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-base font-bold text-mubas-dark-blue">
                                    <CheckCircle className="h-5 w-5" />
                                    Final Editorial Decision
                                </CardTitle>
                                <CardDescription>
                                    As Chief Editor, make the final determination for this manuscript.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {manuscript.status !== 'published' && manuscript.status !== 'accepted' && manuscript.status !== 'rejected' ? (
                                    <div className="space-y-4">
                                        <RadioGroup value={decision} onValueChange={setDecision} className="gap-2">
                                            <Label
                                                htmlFor="accepted"
                                                className={`flex items-center justify-between p-3 border cursor-pointer hover:bg-green-50 transition-colors ${decision === 'accepted' ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <RadioGroupItem value="accepted" id="accepted" className="text-green-600" />
                                                    <span>Accept for Publication</span>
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
                                                    <span>Reject Manuscript</span>
                                                </div>
                                                <XCircle className="h-4 w-4 text-red-600" />
                                            </Label>
                                        </RadioGroup>

                                        <div className="space-y-2">
                                            <Label className="text-xs font-bold text-gray-500 uppercase">Decision Comments (to be shared with author)</Label>
                                            <Textarea
                                                placeholder="Provide summary of editorial feedback and required changes..."
                                                rows={4}
                                                value={editorComments}
                                                onChange={(e) => setEditorComments(e.target.value)}
                                                className="rounded-none text-sm resize-none"
                                            />
                                        </div>

                                        <Button
                                            onClick={handleDecision}
                                            className="w-full rounded-none bg-mubas-dark-blue hover:bg-blue-900 text-white"
                                            disabled={isDeciding || !decision}
                                        >
                                            {isDeciding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                            Submit Final Decision
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="bg-gray-100 p-3 text-sm text-gray-500">
                                        {manuscript.status === 'published' ? "A final decision has already been made and manuscript is published." :
                                            manuscript.status === 'accepted' ? "Manuscript has been accepted and is awaiting publication." :
                                                "A final decision has been recorded for this manuscript."}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Abstract */}
                        <Card className="rounded-none border-gray-200 bg-white">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <FileText className="h-5 w-5 text-gray-500" />
                                    Abstract
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="leading-relaxed text-gray-700 whitespace-pre-line">
                                    {manuscript.abstract || "No abstract provided."}
                                </p>
                            </CardContent>
                        </Card>

                        {/* Peer Reviews */}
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
                                            <div key={review.id} className="p-4 border border-gray-200 bg-gray-50/30 rounded-none relative">
                                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-bold text-gray-900">{review.reviewer?.name || "Unknown Reviewer"}</span>
                                                            <StatusBadge status={review.status} />
                                                        </div>
                                                        <div className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                                                            <Clock className="h-3 w-3" />
                                                            Assigned: {review.created_at ? new Date(review.created_at).toLocaleDateString() : 'N/A'}
                                                        </div>
                                                    </div>
                                                    {review.decision && (
                                                        <div className={`px-3 py-1 text-sm font-bold border rounded-none ${review.decision === 'accept' ? 'bg-green-50 text-green-700 border-green-200' :
                                                            review.decision === 'reject' ? 'bg-red-50 text-red-700 border-red-200' :
                                                                'bg-amber-50 text-amber-700 border-amber-200'
                                                            }`}>
                                                            Recommendation: {review.decision.replace("_", " ")}
                                                        </div>
                                                    )}
                                                </div>

                                                {review.comments && (
                                                    <div className="mt-4 pt-4 border-t border-gray-100">
                                                        <p className="text-xs font-bold text-gray-500 uppercase mb-1">Comments</p>
                                                        <p className="text-sm text-gray-700 italic">"{review.comments}"</p>
                                                    </div>
                                                )}
                                            </div>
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

                        {/* Status Timeline */}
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

                        {/* Sidebar Info */}
                        <div className="">
                            <Card className="rounded-none border-gray-200 pt-0">
                                <CardHeader className="border-b border-gray-200 py-4">
                                    <CardTitle className="text-sm font-bold uppercase tracking-wide text-gray-500">Submission Info</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6 text-sm">
                                    <div>
                                        <span className="block text-gray-500 text-xs mb-1">Submitting Author</span>
                                        <span className="font-bold flex items-center gap-2">
                                            <User className="h-3 w-3" />
                                            {manuscript.author?.name}
                                        </span>
                                        <span className="text-xs text-gray-500 ml-5">{manuscript.author?.email}</span>
                                    </div>
                                    {manuscript.authors && (
                                        <div>
                                            <span className="block text-gray-500 text-xs mb-1">Author(s)</span>
                                            <p className="text-sm font-medium text-gray-900">{formatAuthors(manuscript.authors)}</p>
                                        </div>
                                    )}
                                    <div>
                                        <span className="block text-gray-500 text-xs mb-1">Submitted On</span>
                                        <span className="font-medium flex items-center gap-2">
                                            <Calendar className="h-3 w-3" />
                                            {new Date(manuscript.created_at || "").toLocaleString()}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="block text-gray-500 text-xs mb-1">Keywords</span>
                                        <div className="flex flex-wrap gap-2">
                                            {manuscript.keywords ? manuscript.keywords.split(',').map((k, i) => (
                                                <Badge key={i} variant="outline" className="rounded-none font-normal flex items-center gap-1">
                                                    <Tag className="h-2.5 w-2.5" />
                                                    {k.trim()}
                                                </Badge>
                                            )) : <span className="text-gray-400 italic">None</span>}
                                        </div>
                                    </div>
                                    {manuscript.manuscript_type && (
                                        <div>
                                            <span className="block text-gray-500 text-xs mb-1">Type</span>
                                            <Badge variant="secondary" className="rounded-none">
                                                {manuscript.manuscript_type.replace("_", " ")}
                                            </Badge>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </RequireRole>
    )
}
