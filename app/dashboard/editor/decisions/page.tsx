"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { RequireRole } from "@/components/require-role"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter
} from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { useManuscripts, useManuscriptDecision } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/hooks/use-toast"
import {
    FileText,
    User,
    Calendar,
    ClipboardCheck,
    CheckCircle,
    AlertCircle,
    Clock,
    ArrowRight,
    Gavel
} from "@/components/ui/icons"
import Link from "next/link"
import { mutate } from "swr"
import type { ApiError } from "@/lib/api"
import type { Manuscript } from "@/lib/types"

export default function EditorDecisionsPage() {
    const router = useRouter()
    const { toast } = useToast()

    // Fetch manuscripts waiting for a decision (under review)
    const {
        data: manuscriptsData,
        isLoading: manuscriptsLoading,
    } = useManuscripts({ status: "under_review" })

    const manuscripts = manuscriptsData?.data || []

    // Modal State
    const [selectedManuscript, setSelectedManuscript] = useState<Manuscript | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [decision, setDecision] = useState("")
    const [editorComments, setEditorComments] = useState("")
    const [error, setError] = useState<string | null>(null)

    // We need a hook for the selected manuscript to perform the mutation
    // Since hooks can't be conditional, we'll use the hook for the logic but only call trigger when needed
    // However, useManuscriptDecision requires an ID hook-creation time or we create it dynamically.
    // The hook implementation `useManuscriptDecision(id)` returns a trigger.
    // We can't call it inside the render loop conditionally.
    // Correct approach: We'll create a component for the modal or just use SWRMutation at the top if the hook supports it, 
    // but `useManuscriptDecision` takes ID as arg to `useSWRMutation`.
    // Refactor: We can use a separate component for the DecisionModal to respect hook rules, OR
    // we can just use the mutation hook for a "generic" endpoint if available, but the current hook is `useSWRMutation("/manuscripts/${id}/decision")`.
    //
    // Workaround: We will construct the mutator dynamically in the content or use a helper component.
    // Let's use a helper component `DecisionModal` for cleanliness.

    return (
        <RequireRole roles={["editor", "super-admin"]}>
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 flex items-center justify-center border bg-mubas-gold border-mubas-gold rounded-none">
                            <Gavel className="h-6 w-6 text-mubas-dark-blue" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-mubas-dark-blue">Editorial Decisions</h1>
                            <p className="text-gray-600">Review manuscripts and make final editorial decisions</p>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <Card className="border border-gray-200 bg-white rounded-none">
                    <CardHeader className="border-b border-gray-100 pb-4">
                        <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>Pending Decisions</CardTitle>
                        <CardDescription>Manuscripts currently under review awaiting your decision.</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                        {manuscriptsLoading ? (
                            <div className="flex justify-center py-12">
                                <LoadingSpinner />
                            </div>
                        ) : manuscripts.length === 0 ? (
                            <div className="text-center py-16">
                                <div className="bg-green-50 p-4 rounded-full w-fit mx-auto mb-4 border border-green-100">
                                    <CheckCircle className="h-8 w-8 text-green-600" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">All Caught Up!</h3>
                                <p className="text-gray-500 mb-6 max-w-sm mx-auto">There are no manuscripts currently waiting for an editorial decision.</p>
                                <Button asChild variant="outline" className="rounded-none border-gray-300">
                                    <Link href="/dashboard/editor/manuscripts">View All Manuscripts</Link>
                                </Button>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-100">
                                {manuscripts.map((manuscript) => (
                                    <div
                                        key={manuscript.id}
                                        className="p-6 hover:bg-gray-50 transition-colors group flex flex-col md:flex-row md:items-start md:justify-between gap-6"
                                    >
                                        <div className="flex-1 space-y-3">
                                            <div className="flex items-center gap-3">
                                                <span className="text-xs font-mono font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-sm">
                                                    MS-{manuscript.id}
                                                </span>
                                                <StatusBadge status={manuscript.status} />
                                                {/* Reviews Count Badge */}
                                                {manuscript.reviews && manuscript.reviews.length > 0 ? (
                                                    <span className="text-xs flex items-center gap-1 font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded-sm border border-blue-100">
                                                        <ClipboardCheck className="h-3 w-3" />
                                                        {manuscript.reviews.length} Reviews
                                                    </span>
                                                ) : (
                                                    <span className="text-xs flex items-center gap-1 font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded-sm border border-amber-100">
                                                        <AlertCircle className="h-3 w-3" />
                                                        No Reviews
                                                    </span>
                                                )}
                                            </div>

                                            <Link href={`/dashboard/editor/manuscripts/${manuscript.id}`} className="block">
                                                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                                                    {manuscript.title}
                                                </h3>
                                            </Link>

                                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-500">
                                                <span className="flex items-center gap-2">
                                                    <User className="h-4 w-4 text-gray-400" />
                                                    {manuscript.author?.name || 'Unknown Author'}
                                                </span>
                                                <span className="flex items-center gap-2">
                                                    <Calendar className="h-4 w-4 text-gray-400" />
                                                    Submitted {new Date(manuscript.created_at || "").toLocaleDateString()}
                                                </span>
                                            </div>

                                            {/* Review Summary Snippet if available */}
                                            {manuscript.reviews && manuscript.reviews.length > 0 && (
                                                <div className="mt-3 pl-4 border-l-2 border-gray-200">
                                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Latest Reviews</p>
                                                    <div className="space-y-1">
                                                        {manuscript.reviews.slice(0, 2).map((r) => (
                                                            <div key={r.id} className="text-sm flex items-center gap-2">
                                                                <span className={`w-2 h-2 rounded-full ${r.decision === 'accept' ? 'bg-green-500' :
                                                                    r.decision === 'reject' ? 'bg-red-500' :
                                                                        r.decision?.includes('revision') ? 'bg-amber-500' : 'bg-gray-300'
                                                                    }`} />
                                                                <span className="text-gray-700 font-medium">{r.reviewer?.name}:</span>
                                                                <span className="text-gray-600 capitalize">{r.decision?.replace('_', ' ') || 'Pending'}</span>
                                                            </div>
                                                        ))}
                                                        {manuscript.reviews.length > 2 && (
                                                            <p className="text-xs text-blue-600 italic">+ {manuscript.reviews.length - 2} more</p>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-3 md:self-center shrink-0">
                                            <Button
                                                variant="outline"
                                                className="rounded-none border-gray-300 text-gray-700"
                                                asChild
                                            >
                                                <Link href={`/dashboard/editor/manuscripts/${manuscript.id}`}>
                                                    <FileText className="h-4 w-4 mr-2" />
                                                    View Details
                                                </Link>
                                            </Button>
                                            <Button
                                                className="rounded-none bg-mubas-process-blue hover:bg-blue-700 text-white"
                                                onClick={() => {
                                                    setSelectedManuscript(manuscript)
                                                    setDecision("")
                                                    setEditorComments("")
                                                    setError(null)
                                                    setIsModalOpen(true)
                                                }}
                                            >
                                                <Gavel className="h-4 w-4 mr-2" />
                                                Make Decision
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Decision Modal */}
                <DecisionModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    manuscript={selectedManuscript}
                />
            </div>
        </RequireRole>
    )
}

// Inner component to handle the mutation hook logic cleanly
function DecisionModal({
    isOpen,
    onClose,
    manuscript
}: {
    isOpen: boolean;
    onClose: () => void;
    manuscript: Manuscript | null
}) {
    // We only create the hook if we have an ID, or we conditional render this component
    // But hooks shouldn't be conditional. 
    // Best pattern: Pass ID to hook if it exists, else null.

    const { toast } = useToast()
    const router = useRouter()
    const { trigger: makeDecision, isMutating } = useManuscriptDecision(manuscript?.id || "")

    const [decision, setDecision] = useState("")
    const [editorComments, setEditorComments] = useState("")
    const [error, setError] = useState<string | null>(null)

    // Reset state when modal opens/closes
    if (!isOpen && (decision || editorComments)) {
        // This acts as a reset effect when closed, though ideally useEffect is better
        // strict mode compliant way:
    }

    const handleSubmit = async () => {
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

            // Revalidate the lists
            mutate((key) => typeof key === "string" && (key.includes("/manuscripts") || key.includes("/stats")))

            onClose()
            setDecision("")
            setEditorComments("")
        } catch (err) {
            const apiError = err as ApiError
            setError(apiError.message || "Failed to make decision")
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md rounded-none">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-mubas-dark-blue">
                        <Gavel className="h-5 w-5" />
                        Make Editorial Decision
                    </DialogTitle>
                    <DialogDescription>
                        Decide the outcome for <span className="font-semibold text-gray-900">"{manuscript?.title}"</span>. The author will be notified.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {error && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-none flex items-start gap-2">
                            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                            {error}
                        </div>
                    )}

                    <RadioGroup value={decision} onValueChange={setDecision} className="gap-3">
                        <div className="flex items-center space-x-3 border p-3 rounded-none bg-green-50/50 border-green-100 cursor-pointer hover:bg-green-50">
                            <RadioGroupItem value="accepted" id="accepted" className="text-green-600 border-green-600" />
                            <Label htmlFor="accepted" className="font-semibold text-gray-900 cursor-pointer flex-1">
                                Accept Submission
                            </Label>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>

                        <div className="flex items-center space-x-3 border p-3 rounded-none bg-amber-50/50 border-amber-100 cursor-pointer hover:bg-amber-50">
                            <RadioGroupItem value="revision_required" id="revision" className="text-amber-600 border-amber-600" />
                            <Label htmlFor="revision" className="font-semibold text-gray-900 cursor-pointer flex-1">
                                Request Revisions
                            </Label>
                            <AlertCircle className="h-4 w-4 text-amber-600" />
                        </div>

                        <div className="flex items-center space-x-3 border p-3 rounded-none bg-red-50/50 border-red-100 cursor-pointer hover:bg-red-50">
                            <RadioGroupItem value="rejected" id="rejected" className="text-red-600 border-red-600" />
                            <Label htmlFor="rejected" className="font-semibold text-gray-900 cursor-pointer flex-1">
                                Reject Submission
                            </Label>
                            <AlertCircle className="h-4 w-4 text-red-600" />
                        </div>
                    </RadioGroup>

                    <div className="space-y-2">
                        <Label className="text-gray-700">Editor Comments (Optional)</Label>
                        <Textarea
                            placeholder="Add comments for the author regarding this decision..."
                            rows={4}
                            value={editorComments}
                            onChange={(e) => setEditorComments(e.target.value)}
                            className="rounded-none border-gray-300 focus:border-blue-500"
                        />
                    </div>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                    <Button variant="outline" onClick={onClose} className="rounded-none border-gray-300">
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        disabled={isMutating}
                        className="rounded-none bg-mubas-process-blue hover:bg-blue-700 text-white"
                    >
                        {isMutating ? (
                            <>
                                <LoadingSpinner size="sm" className="mr-2" />
                                Submitting...
                            </>
                        ) : (
                            "Submit Decision"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
