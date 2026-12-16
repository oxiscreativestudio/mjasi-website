"use client"

import { useState } from "react"
import {
  useReviewerAssignments,
  useAcceptReviewInvitation,
  useDeclineReviewInvitation,
  useDeclineAndRecommendReview
} from "@/hooks/use-api"
import { RequireRole } from "@/components/require-role"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Loader2,
  CheckCircle,
  XCircle,
  UserPlus,
  Clock,
  FileText,
  ClipboardList,
  Calendar,
  AlertCircle,
  TrendingUp,
  Inbox
} from "@/components/ui/icons"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function ReviewerDashboard() {
  // Read assignments once so each review belongs to exactly one dashboard bucket.
  const { data: assignments, mutate: mutateAssignments, isLoading } = useReviewerAssignments()
  const reviews = (assignments?.data || []) as Array<{ id: number; status: string }>
  const invitations = reviews.filter((review) => review.status === "invited")
  const activeReviews = reviews.filter((review) => ["pending", "in_progress", "overdue"].includes(review.status))
  const completedReviews = reviews.filter((review) => review.status === "submitted")
  const declinedReviews = reviews.filter((review) => ["declined", "cancelled"].includes(review.status))

  const stats = [
    {
      label: "Pending Invitations",
      value: invitations.length,
      icon: Inbox,
      color: "#edd899",
      textColor: "#25215d",
      description: "Invitations awaiting your response"
    },
    {
      label: "Active Reviews",
      value: activeReviews.length,
      icon: Clock,
      color: "#1782c5",
      textColor: "#ffffff",
      description: "Reviews currently in progress"
    },
    {
      label: "Completed Reviews",
      value: completedReviews.length,
      icon: CheckCircle,
      color: "#25215d",
      textColor: "#ffffff",
      description: "Total manuscripts reviewed"
    },
    {
      label: "Declined Reviews",
      value: declinedReviews.length,
      icon: XCircle,
      color: "#e30501ff",
      textColor: "#ffffff",
      description: "Total declined reviews"
    }
  ]

  return (
    <RequireRole roles={["reviewer", "chief_editor", "associate_editor", "managing_editor", "super-admin"]}>
      <div className="space-y-8 w-full mx-auto pb-12">
        {/* Header Section */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#25215d]">Reviewer Dashboard</h1>
              <p className="text-gray-500 mt-1">Welcome back. Manage your expert contributions and active assignments.</p>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" className="rounded-none border-gray-300">
                <Link href="/dashboard/reviewer/reviews">
                  <ClipboardList className="h-4 w-4 mr-2" />
                  All Assignments
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="border border-gray-200 rounded-none shadow-none hover:border-mubas-process-blue/50 transition-shadow">
              <CardContent className="">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{stat.label}</p>
                    <h3 className="text-4xl font-bold mt-2" style={{ color: "#25215d" }}>{stat.value}</h3>
                  </div>
                  <div
                    className="p-3 rounded-none shadow-inner"
                    style={{ backgroundColor: stat.color, color: stat.textColor }}
                  >
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-4 font-medium">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Card className="border border-gray-200 rounded-none overflow-hidden">
          <Tabs defaultValue="invitations" className="w-full">
            <div className="border-b border-gray-100 bg-gray-50/50 px-6">
              <TabsList className="bg-transparent/0 h-auto p-0 gap-8 shadow-none">
                <TabsTrigger
                  value="invitations"
                  className="rounded-none border-b-4 data-[state=active]:shadow-none shadow-none border-transparent data-[state=active]:border-b-mubas-process-blue data-[state=active]:bg-transparent/0 px-0 pb-4 h-auto font-bold text-gray-500 data-[state=active]:text-[#1782c5]"
                >
                  New Invitations
                  {invitations.length > 0 && (
                    <Badge className="ml-2 bg-mubas-process-blue text-white rounded-full border-none">
                      {invitations.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger
                  value="active"
                  className="rounded-none border-b-4 data-[state=active]:shadow-none shadow-none border-transparent data-[state=active]:border-b-mubas-process-blue data-[state=active]:bg-transparent/0 px-0 pb-4 h-auto font-bold text-gray-500 data-[state=active]:text-[#1782c5]"
                >
                  Active Assignments
                </TabsTrigger>
                <TabsTrigger
                  value="completed"
                  className="rounded-none border-b-4 data-[state=active]:shadow-none shadow-none border-transparent data-[state=active]:border-b-mubas-process-blue data-[state=active]:bg-transparent/0 px-0 pb-4 h-auto font-bold text-gray-500 data-[state=active]:text-[#1782c5]"
                >
                  Past Reviews
                </TabsTrigger>
                <TabsTrigger
                  value="declined"
                  className="rounded-none border-b-4 data-[state=active]:shadow-none shadow-none border-transparent data-[state=active]:border-b-mubas-process-blue data-[state=active]:bg-transparent/0 px-0 pb-4 h-auto font-bold text-gray-500 data-[state=active]:text-[#1782c5]"
                >
                  Declined Invitations
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="invitations" className="mt-0 space-y-6">
                {isLoading ? (
                  <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-[#1782c5]" /></div>
                ) : invitations.length === 0 ? (
                  <div className="text-center py-20 bg-gray-50 border border-dashed border-gray-300">
                    <Inbox className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900">No Pending Invitations</h3>
                    <p className="text-gray-500 max-w-xs mx-auto mt-1">You're all caught up. New invitations will appear here as they arrive.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {invitations.map((review) => (
                      <InvitationCard key={review.id} review={review} onUpdate={() => mutateAssignments()} />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="active" className="mt-0 space-y-6">
                {isLoading ? (
                  <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-[#1782c5]" /></div>
                ) : activeReviews.length === 0 ? (
                  <div className="text-center py-20 bg-gray-50 border border-dashed border-gray-300">
                    <Clock className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900">No Active Reviews</h3>
                    <p className="text-gray-500 max-w-xs mx-auto mt-1">You don't have any manuscripts currently under review.</p>
                    <Button asChild variant="outline" className="mt-6 rounded-none border-gray-300">
                      <Link href="/dashboard/reviewer/reviews?tab=completed">View History</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {activeReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="completed" className="mt-0 space-y-6">
                {isLoading ? (
                  <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-[#1782c5]" /></div>
                ) : completedReviews.length === 0 ? (
                  <div className="text-center py-20 bg-gray-50 border border-dashed border-gray-300">
                    <CheckCircle className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900">No Completed Reviews</h3>
                    <p className="text-gray-500 max-w-xs mx-auto mt-1">You haven't finalized any reviews yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {completedReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} isCompleted />
                    ))}
                  </div>
                )}
              </TabsContent>
              <TabsContent value="declined" className="mt-0 space-y-6">
                {isLoading ? (
                  <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-[#1782c5]" /></div>
                ) : declinedReviews.length === 0 ? (
                  <div className="text-center py-20 bg-gray-50 border border-dashed border-gray-300">
                    <CheckCircle className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900">No Declined Reviews</h3>
                    <p className="text-gray-500 max-w-xs mx-auto mt-1">You haven't declined any reviews yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {declinedReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} isDeclined />
                    ))}
                  </div>
                )}
              </TabsContent>
            </div>
          </Tabs>
        </Card>
      </div>
    </RequireRole>
  )
}

function InvitationCard({ review, onUpdate }: { review: any, onUpdate: () => void }) {
  const { trigger: accept, isMutating: isAccepting } = useAcceptReviewInvitation(review.id)
  const { trigger: decline, isMutating: isDeclining } = useDeclineReviewInvitation(review.id)
  const { trigger: declineRecommend, isMutating: isDecliningRec } = useDeclineAndRecommendReview(review.id)
  const { toast } = useToast()

  const [declineReason, setDeclineReason] = useState("")
  const [recName, setRecName] = useState("")
  const [recEmail, setRecEmail] = useState("")
  const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false)
  const [isRecModalOpen, setIsRecModalOpen] = useState(false)

  const handleAccept = async () => {
    try {
      await accept()
      toast({ title: "Invitation Accepted", description: "You can now start reviewing this manuscript." })
      onUpdate()
    } catch (error) {
      toast({ title: "Error", description: "Failed to accept invitation.", variant: "destructive" })
    }
  }

  const handleDecline = async () => {
    try {
      await decline({ decline_reason: declineReason })
      toast({ title: "Invitation Declined", description: "The editor has been notified." })
      setIsDeclineModalOpen(false)
      onUpdate()
    } catch (error) {
      toast({ title: "Error", description: "Failed to decline invitation.", variant: "destructive" })
    }
  }

  const handleDeclineRecommend = async () => {
    try {
      await declineRecommend({ recommend_name: recName, recommend_email: recEmail, decline_reason: declineReason })
      toast({ title: "Declined & Recommended", description: "Thank you for your recommendation." })
      setIsRecModalOpen(false)
      onUpdate()
    } catch (error) {
      toast({ title: "Error", description: "Failed to submit recommendation.", variant: "destructive" })
    }
  }

  const status = review.status?.toLowerCase() || 'invited'
  const isActedUpon = status !== 'invited'

  return (
    <Card className="border border-gray-200 rounded-none shadow-none hover:border-[#edd899] transition-colors">
      <CardHeader className="">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="rounded-none text-xs font-mono font-medium border-gray-200 bg-gray-50">
                #{review.manuscript?.id}
              </Badge>
              <span className="text-xs font-bold text-[#1782c5] uppercase tracking-wider">Review Invitation</span>
            </div>
            <CardTitle className="text-xl font-bold text-[#25215d] leading-tight pt-1">
              {review.manuscript?.title}
            </CardTitle>
          </div>
          <Badge className={`rounded-none border-none px-3 py-1 font-bold text-xs uppercase tracking-tighter ${isActedUpon
            ? (status === 'pending' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700')
            : 'bg-[#edd899] text-[#25215d]'
            }`}>
            {review.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="mt-auto">
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          <div className="">
            <h4 className="text-sm font-bold text-gray-900 mb-2">Abstract</h4>
            <div className="bg-gray-50 border-l-4 border-[#edd899] p-4 text-sm text-gray-600 italic line-clamp-4">
              {review.manuscript?.abstract || "No abstract available for this manuscript."}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-gray-900 mb-2">Details</h4>
            <div className="space-x-3 flex flex-row">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span>Due Date: <span className="font-bold text-gray-900">{review.due_at ? new Date(review.due_at).toLocaleDateString() : "TBD"}</span></span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FileText className="h-4 w-4 text-gray-400" />
                <span>Manusciprt Type: <span className="font-bold text-gray-900">{review.manuscript?.category || "Article"}</span></span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row gap-3 justify-end bg-gray-50/50 border-t border-gray-100 mt-auto p-6">
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <Dialog open={isRecModalOpen} onOpenChange={setIsRecModalOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="rounded-none border-gray-300 font-bold text-gray-700 flex-1 sm:flex-initial"
                disabled={isActedUpon || isAccepting || isDeclining || isDecliningRec}
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Decline & Recommend
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-none">
              <DialogHeader>
                <DialogTitle>Decline & Recommend Reviewer</DialogTitle>
                <DialogDescription>
                  Suggest a colleague who might be suitable for this manuscript.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Recommended Reviewer Name</Label>
                  <Input value={recName} onChange={e => setRecName(e.target.value)} className="rounded-none" />
                </div>
                <div className="space-y-2">
                  <Label>Recommended Reviewer Email</Label>
                  <Input value={recEmail} onChange={e => setRecEmail(e.target.value)} className="rounded-none" />
                </div>
                <div className="space-y-2">
                  <Label>Reason for Declining (Optional)</Label>
                  <Textarea value={declineReason} onChange={e => setDeclineReason(e.target.value)} className="rounded-none" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setIsRecModalOpen(false)} className="rounded-none">Cancel</Button>
                <Button
                  onClick={handleDeclineRecommend}
                  disabled={!recName || !recEmail || isDecliningRec}
                  className="rounded-none bg-[#25215d] hover:bg-[#1a1740] text-white"
                >
                  {isDecliningRec && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit Recommendation
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isDeclineModalOpen} onOpenChange={setIsDeclineModalOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="rounded-none border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold flex-1 sm:flex-initial"
                disabled={isActedUpon || isAccepting || isDeclining || isDecliningRec}
              >
                <XCircle className="h-4 w-4 mr-2" />
                Decline
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-none">
              <DialogHeader>
                <DialogTitle>Decline Invitation</DialogTitle>
                <DialogDescription>
                  Are you sure you want to decline? Providing a reason helps the editor.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Reason (Optional)</Label>
                  <Textarea
                    value={declineReason}
                    onChange={e => setDeclineReason(e.target.value)}
                    placeholder="E.g., I am busy, Conflict of interest, etc."
                    className="rounded-none"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setIsDeclineModalOpen(false)} className="rounded-none">Cancel</Button>
                <Button variant="destructive" onClick={handleDecline} disabled={isDeclining} className="rounded-none">
                  {isDeclining && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Confirm Decline
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            onClick={handleAccept}
            disabled={isActedUpon || isAccepting || isDeclining || isDecliningRec}
            className={`rounded-none font-bold px-8 flex-1 sm:flex-initial ${isActedUpon && status === 'accepted' ? 'bg-green-600' : 'bg-[#1782c5] hover:bg-[#12669b]'} text-white`}
          >
            {isAccepting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <CheckCircle className="h-4 w-4 mr-2" />}
            {isActedUpon && status === 'accepted' ? 'Accepted' : 'Accept Invitation'}
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

function ReviewCard({ review, isCompleted, isDeclined }: { review: any, isCompleted?: boolean, isDeclined?: boolean }) {
  return (
    <Card className={`border border-gray-200 rounded-none shadow-none transition-all hover:border-l-4 ${isCompleted ? 'hover:border-l-[#25215d]' : isDeclined ? 'hover:border-l-red-500' : 'hover:border-l-[#1782c5]'}`}>
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="rounded-none text-xs font-mono font-medium border-gray-200 bg-gray-100">
                #{review.manuscript?.id}
              </Badge>
              <span className={`text-xs font-bold uppercase tracking-wider ${isCompleted ? 'text-gray-500' : isDeclined ? 'text-red-600' : 'text-[#1782c5]'}`}>
                {isCompleted ? 'Review Completed' : isDeclined ? 'Review Declined' : 'Active Assignment'}
              </span>
            </div>
            <CardTitle className="text-xl font-bold text-[#25215d] leading-tight pt-1">
              {review.manuscript?.title}
            </CardTitle>
          </div>
          <Badge
            className={`rounded-none border-none px-3 py-1 font-bold text-xs uppercase tracking-tighter ${isCompleted
              ? 'bg-gray-200 text-gray-600'
              : isDeclined
                ? 'bg-red-100 text-red-700 border border-red-200'
                : review.status === 'overdue'
                  ? 'bg-red-100 text-red-700 border border-red-200'
                  : review.status === 'in_progress'
                    ? 'bg-blue-600 text-white'
                    : 'bg-[#1782c5] text-white'
              }`}
          >
            {isCompleted ? "Completed" : isDeclined ? 'Declined' : review.status === 'overdue' ? 'Overdue' : review.status === 'in_progress' ? 'In Progress' : 'Pending'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 border-r border-gray-100 pr-6">
            <div className="w-10 h-10 flex items-center justify-center bg-gray-50 text-[#1782c5]">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Due Date</p>
              <p className="text-sm font-bold text-gray-700">{review.due_at ? new Date(review.due_at).toLocaleDateString() : "TBD"}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-r border-gray-100 pr-6">
            <div className="w-10 h-10 flex items-center justify-center bg-gray-50 text-[#1782c5]">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Review Round</p>
              <p className="text-sm font-bold text-gray-700">Round #{review.round_number || 1}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-gray-50 text-[#1782c5]">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Status</p>
              <p className="text-sm font-bold text-gray-700 capitalize">{review.status.replace('_', ' ')}</p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-gray-50/50 border-t border-gray-100 p-6">
        <Button asChild className={`w-full rounded-none font-bold py-6 ${isCompleted ? 'bg-[#25215d] hover:bg-[#1a1740]' : isDeclined ? 'bg-red-600 hover:bg-red-700' : 'bg-[#1782c5] hover:bg-[#12669b]'} text-white`}>
          <Link href={`/dashboard/reviewer/reviews/${review.id}`}>
            {isCompleted ? "View Submitted Review" : isDeclined ? "View Declined Invitation" : "Continue Review Process"}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
