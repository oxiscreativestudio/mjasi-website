"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import {
    useReviewerApplication,
    useApproveReviewerApplication,
    useDeclineReviewerApplication
} from "@/hooks/use-api"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import {
    ArrowLeft,
    CheckCircle2,
    XCircle,
    FileText,
    ExternalLink,
    Download,
    Loader2,
    Mail,
    Phone,
    Building2,
    GraduationCap,
    Briefcase,
    History,
    Calendar,
    AlertCircle,
    Globe,
    BookOpen
} from "@/components/ui/icons"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { format } from "date-fns"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"

export default function ReviewerApplicationDetailPage() {
    const { id } = useParams()
    const router = useRouter()
    const [declineReason, setDeclineReason] = useState("")
    const [isDeclineDialogOpen, setIsDeclineDialogOpen] = useState(false)
    const [isApproveDialogOpen, setIsApproveDialogOpen] = useState(false)

    const { data: app, isLoading, error } = useReviewerApplication(id as string)
    const { trigger: approveApp, isMutating: isApproving } = useApproveReviewerApplication(id as string)
    const { trigger: declineApp, isMutating: isDeclining } = useDeclineReviewerApplication(id as string)

    const handleApprove = async () => {
        try {
            await approveApp()
            toast({
                title: "Application Approved",
                description: "The applicant will receive an activation email shortly.",
            })
            setIsApproveDialogOpen(false)
            // The status will update due to SWR cache or we can manually revalidate
        } catch (err: any) {
            toast({
                title: "Approval Failed",
                description: err?.message || "Something went wrong.",
                variant: "destructive",
            })
        }
    }

    const handleDecline = async () => {
        if (!declineReason.trim()) return

        try {
            await declineApp({ decline_reason: declineReason })
            toast({
                title: "Application Declined",
                description: "The applicant has been notified of the decision.",
            })
            setIsDeclineDialogOpen(false)
        } catch (err: any) {
            toast({
                title: "Decline Failed",
                description: err?.message || "Something went wrong.",
                variant: "destructive",
            })
        }
    }

    if (isLoading) {
        return (
            <div className="flex justify-center py-20">
                <LoadingSpinner />
            </div>
        )
    }

    if (error || !app) {
        return (
            <div className="text-center py-20 bg-gray-50 rounded-lg border">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900">Application not found</h3>
                <p className="text-gray-500 mb-6">The application you're looking for doesn't exist or you don't have access.</p>
                <Button asChild variant="outline">
                    <Link href="/dashboard/super-admin/reviewer-applications">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to List
                    </Link>
                </Button>
            </div>
        )
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "approved":
                return <Badge className="bg-green-100 text-green-700 border-green-200 px-3 py-1 text-sm">Approved</Badge>
            case "declined":
                return <Badge className="bg-red-100 text-red-700 border-red-200 px-3 py-1 text-sm">Declined</Badge>
            case "pending":
            default:
                return <Badge className="bg-amber-100 text-amber-700 border-amber-200 px-3 py-1 text-sm">Pending</Badge>
        }
    }

    return (
        <div className="space-y-8 max-w-6xl mx-auto pb-20">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button asChild variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-full">
                        <Link href="/dashboard/super-admin/reviewer-applications">
                            <ArrowLeft className="h-5 w-5" />
                            <span className="sr-only">Back</span>
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold text-mubas-dark-blue">
                            Application: {app.full_name}
                        </h1>
                        <div className="flex items-center gap-3 mt-1">
                            <span className="text-sm text-gray-500">Submitted on {format(new Date(app.created_at), "PPP")}</span>
                            {getStatusBadge(app.status)}
                        </div>
                    </div>
                </div>

                {app.status === "pending" && (
                    <div className="flex items-center gap-3">
                        <Dialog open={isDeclineDialogOpen} onOpenChange={setIsDeclineDialogOpen}>
                            <DialogTrigger asChild>
                                <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700">
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Decline
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Decline Application</DialogTitle>
                                    <DialogDescription>
                                        Please provide a reason for declining this application. This will be sent to the applicant via email.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="reason">Decline Reason</Label>
                                        <Textarea
                                            id="reason"
                                            placeholder="Explain why the application was not successful..."
                                            value={declineReason}
                                            onChange={(e) => setDeclineReason(e.target.value)}
                                            rows={4}
                                        />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setIsDeclineDialogOpen(false)}>Cancel</Button>
                                    <Button
                                        variant="destructive"
                                        onClick={handleDecline}
                                        disabled={isDeclining || !declineReason.trim()}
                                    >
                                        {isDeclining ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                        Confirm Decline
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>

                        <Dialog open={isApproveDialogOpen} onOpenChange={setIsApproveDialogOpen}>
                            <DialogTrigger asChild>
                                <Button className="bg-green-600 hover:bg-green-700">
                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                    Approve Application
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Approve Application</DialogTitle>
                                    <DialogDescription>
                                        Approving this application will create an account for {app.full_name} and send them an activation email. Are you sure you want to proceed?
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setIsApproveDialogOpen(false)}>Cancel</Button>
                                    <Button
                                        className="bg-green-600 hover:bg-green-700"
                                        onClick={handleApprove}
                                        disabled={isApproving}
                                    >
                                        {isApproving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                        Confirm Approval
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Application Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Card: Academic & Research */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <GraduationCap className="h-5 w-5 text-mubas-process-blue" />
                                Academic & Professional Background
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <Label className="text-gray-500 font-normal">Institution</Label>
                                    <p className="font-medium text-gray-900">{app.institution}</p>
                                </div>
                                <div>
                                    <Label className="text-gray-500 font-normal">Position</Label>
                                    <p className="font-medium text-gray-900">{app.position}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {app.department && (
                                    <div>
                                        <Label className="text-gray-500 font-normal">Department</Label>
                                        <p className="font-medium text-gray-900">{app.department}</p>
                                    </div>
                                )}
                                {app.years_experience !== undefined && app.years_experience !== null && (
                                    <div>
                                        <Label className="text-gray-500 font-normal">Years of Experience</Label>
                                        <p className="font-medium text-gray-900">{app.years_experience} years</p>
                                    </div>
                                )}
                            </div>
                            <div className="border-t border-gray-100 pt-4 mt-2">
                                <h4 className="text-sm font-semibold text-gray-900 mb-4">Highest Qualification</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <Label className="text-gray-500 font-normal">Degree</Label>
                                        <p className="font-medium text-gray-900">{app.highest_degree}</p>
                                    </div>
                                    <div>
                                        <Label className="text-gray-500 font-normal">Field of Study</Label>
                                        <p className="font-medium text-gray-900">{app.field_of_study}</p>
                                    </div>
                                    <div>
                                        <Label className="text-gray-500 font-normal">Awarding Institution</Label>
                                        <p className="font-medium text-gray-900">{app.awarding_institution}</p>
                                    </div>
                                    <div>
                                        <Label className="text-gray-500 font-normal">Year Awarded</Label>
                                        <p className="font-medium text-gray-900">{app.year_awarded}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Card: Research Expertise */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Briefcase className="h-5 w-5 text-mubas-process-blue" />
                                Research Expertise
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <Label className="text-gray-500 font-normal">Primary Research Area</Label>
                                <p className="font-medium text-gray-900 mt-1">{app.primary_research_area}</p>
                            </div>

                            {app.secondary_research_areas && app.secondary_research_areas.length > 0 && (
                                <div>
                                    <Label className="text-gray-500 font-normal">Secondary Research Areas</Label>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {/* Assuming secondary_research_areas is array of strings. 
                                            If backend returns JSON string, parsing needs to happen in fetcher or here.
                                            Assuming types.ts defines it as string[] | null
                                        */}
                                        {Array.isArray(app.secondary_research_areas) ? (
                                            app.secondary_research_areas.map((area, i) => (
                                                <Badge key={i} variant="secondary" className="font-normal">
                                                    {area}
                                                </Badge>
                                            ))
                                        ) : (
                                            // Fallback if it comes as string
                                            typeof app.secondary_research_areas === 'string' && (app.secondary_research_areas as string).split(',').map((area: string, i: number) => (
                                                <Badge key={i} variant="secondary" className="font-normal">
                                                    {area.trim()}
                                                </Badge>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}

                            {app.keywords && (
                                <div>
                                    <Label className="text-gray-500 font-normal">Keywords</Label>
                                    <p className="text-gray-900 mt-1">{app.keywords}</p>
                                </div>
                            )}

                            {app.research_interests && (
                                <div>
                                    <Label className="text-gray-500 font-normal">Detailed Research Interests</Label>
                                    <p className="text-gray-900 mt-1 whitespace-pre-wrap">{app.research_interests}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Card: Publications & Experience */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <History className="h-5 w-5 text-mubas-process-blue" />
                                Experience & Publications
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <Label className="text-gray-500 font-normal">Total Publications</Label>
                                    <p className="text-xl font-bold text-gray-900">{app.publication_count || 0}</p>
                                </div>
                                <div>
                                    <Label className="text-gray-500 font-normal">Previous Reviewing Experience</Label>
                                    <div className="flex items-center gap-2 mt-1">
                                        {app.previous_reviewing_experience ? (
                                            <Badge className="bg-green-100 text-green-700 border-green-200">Yes</Badge>
                                        ) : (
                                            <Badge variant="outline">No</Badge>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {app.selected_publications && (
                                <div>
                                    <Label className="text-gray-500 font-normal">Selected Publications</Label>
                                    <div className="mt-2 p-4 bg-gray-50 rounded-md border text-sm text-gray-700 whitespace-pre-wrap">
                                        {app.selected_publications}
                                    </div>
                                </div>
                            )}

                            {app.journals_reviewed_for && (
                                <div>
                                    <Label className="text-gray-500 font-normal">Journals Reviewed For</Label>
                                    <p className="text-gray-900 mt-1 italic">{app.journals_reviewed_for}</p>
                                </div>
                            )}

                            {app.editorial_board_memberships && (
                                <div>
                                    <Label className="text-gray-500 font-normal">Editorial Board Memberships</Label>
                                    <p className="text-gray-900 mt-1">{app.editorial_board_memberships}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Decline Reason (if declined) */}
                    {app.status === "declined" && app.decline_reason && (
                        <Card className="border-red-200 bg-red-50">
                            <CardHeader>
                                <CardTitle className="text-red-700 flex items-center gap-2">
                                    <XCircle className="h-5 w-5" />
                                    Decline Reason
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-red-800">{app.decline_reason}</p>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Right Column - Side Info / CV */}
                <div className="space-y-8">
                    {/* CV Section */}
                    <Card className="border-mubas-process-blue/20 overflow-hidden">
                        <div className="bg-mubas-process-blue/5 p-4 border-b border-mubas-process-blue/10">
                            <h3 className="font-bold text-mubas-dark-blue flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                Curriculum Vitae
                            </h3>
                        </div>
                        <CardContent className="p-6">
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                                    <FileText className="h-10 w-10 text-mubas-dark-blue" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900 truncate max-w-full">
                                        CV Document
                                        {/* Original name not in new schema, maybe backend sends it or we just say 'Download' */}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">Review applicant qualifications</p>
                                </div>
                                <Button className="w-full bg-mubas-dark-blue hover:bg-black" asChild>
                                    <a href={app.cv_path} target="_blank" rel="noopener noreferrer">
                                        <Download className="h-4 w-4 mr-2" />
                                        Download CV
                                    </a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact Details */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-bold uppercase tracking-wider text-gray-500">
                                Contact Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-4">
                                <Mail className="h-4 w-4 text-gray-400 mt-1" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate" title={app.institutional_email}>
                                        {app.institutional_email}
                                    </p>
                                    <Link
                                        href={`mailto:${app.institutional_email}`}
                                        className="text-xs text-mubas-process-blue hover:underline"
                                    >
                                        Send Email
                                    </Link>
                                </div>
                            </div>
                            {app.alternative_email && (
                                <div className="flex items-start gap-4">
                                    <Mail className="h-4 w-4 text-gray-400 mt-1" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 truncate" title={app.alternative_email}>
                                            {app.alternative_email}
                                        </p>
                                        <span className="text-xs text-gray-500">(Alternative)</span>
                                    </div>
                                </div>
                            )}
                            {app.phone && (
                                <div className="flex items-center gap-4">
                                    <Phone className="h-4 w-4 text-gray-400" />
                                    <p className="text-sm text-gray-900">{app.phone}</p>
                                </div>
                            )}
                            <div className="flex items-center gap-4">
                                <Globe className="h-4 w-4 text-gray-400" />
                                <p className="text-sm text-gray-900">{app.country}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Other Links */}
                    {(app.orcid || app.google_scholar || app.scopus_id) && (
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm font-bold uppercase tracking-wider text-gray-500">
                                    External Profiles
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {app.orcid && (
                                    <ProfileLink label="ORCID iD" value={app.orcid} />
                                )}
                                {app.google_scholar && (
                                    <ProfileLink label="Google Scholar" value={app.google_scholar} isUrl />
                                )}
                                {app.scopus_id && (
                                    <ProfileLink label="Scopus ID" value={app.scopus_id} />
                                )}
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    )
}

function ProfileLink({ label, value, isUrl }: { label: string, value: string, isUrl?: boolean }) {
    return (
        <div className="flex flex-col">
            <span className="text-xs text-gray-500">{label}</span>
            {isUrl ? (
                <a
                    href={value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-mubas-process-blue hover:underline truncate flex items-center gap-1"
                >
                    View Profile
                    <ExternalLink className="h-3 w-3" />
                </a>
            ) : (
                <span className="text-sm text-gray-900 font-medium">{value}</span>
            )}
        </div>
    )
}
