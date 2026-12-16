"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useSubmitReviewerApplication } from "@/hooks/use-api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, AlertCircle, Upload, FileText, Loader2 } from "@/components/ui/icons"
import type { SubmitReviewerApplicationPayload } from "@/lib/types"
import { Checkbox } from "@/components/ui/checkbox"

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ACCEPTED_FILE_TYPES = ["application/pdf"]

const reviewerApplicationSchema = z.object({
    // Personal Information
    full_name: z.string().min(2, "Full name is required"),
    academic_title: z.string().optional(),
    institutional_email: z.string().email("Valid institutional email is required"),
    alternative_email: z.string().email("Invalid email").optional().or(z.literal("")),
    phone: z.string().optional(),
    country: z.string().min(2, "Country is required"),

    // Academic/Professional Information
    institution: z.string().min(2, "Institution is required"),
    department: z.string().optional(),
    position: z.string().min(2, "Position is required"),
    years_experience: z.coerce.number().min(0).optional(),

    // Education
    highest_degree: z.string().min(2, "Highest degree is required"),
    field_of_study: z.string().min(2, "Field of study is required"),
    awarding_institution: z.string().min(2, "Awarding institution is required"),
    year_awarded: z.coerce.number().int().min(1900).max(new Date().getFullYear()),

    // Research Profile
    primary_research_area: z.string().min(2, "Primary research area is required"),
    secondary_research_areas: z.string().optional(), // Comma separated
    keywords: z.string().optional(),
    research_interests: z.string().optional(),
    orcid: z.string().optional(),
    google_scholar: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    scopus_id: z.string().optional(),

    // Publication Record
    publication_count: z.coerce.number().int().min(0).default(0),
    selected_publications: z.string().optional(),

    // Review Experience
    previous_reviewing_experience: z.boolean().default(false),
    journals_reviewed_for: z.string().optional(),
    editorial_board_memberships: z.string().optional(),

    // CV Upload
    cv: z.custom<File>((file) => {
        if (!(file instanceof File)) return false
        if (file.size > MAX_FILE_SIZE) return false
        if (!ACCEPTED_FILE_TYPES.includes(file.type)) return false
        return true
    }, {
        message: "CV must be a PDF file under 5MB"
    }),

    // Agreements
    ethics_confirm: z.boolean().default(false).refine(val => val === true, "You must agree to the ethics statement")
})

type ReviewerApplicationFormInput = z.input<typeof reviewerApplicationSchema>
type ReviewerApplicationFormData = z.output<typeof reviewerApplicationSchema>

interface ReviewerApplicationFormProps {
    onSuccess?: () => void
}

export function ReviewerApplicationForm({ onSuccess }: ReviewerApplicationFormProps) {
    const [cvFile, setCvFile] = useState<File | null>(null)
    const [submitSuccess, setSubmitSuccess] = useState(false)
    const [submitError, setSubmitError] = useState<string | null>(null)

    const { trigger: submitApplication, isMutating } = useSubmitReviewerApplication()

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
        reset
    } = useForm<ReviewerApplicationFormInput, unknown, ReviewerApplicationFormData>({
        resolver: zodResolver(reviewerApplicationSchema),
        defaultValues: {
            publication_count: 0,
            previous_reviewing_experience: false,
            years_experience: 0
        }
    })

    const hasReviewExperience = watch("previous_reviewing_experience")

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > MAX_FILE_SIZE) {
                setSubmitError("CV file must be under 5MB")
                return
            }
            if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
                setSubmitError("CV must be a PDF file")
                return
            }
            setCvFile(file)
            setValue("cv", file)
            setSubmitError(null)
        }
    }

    const onSubmit = async (data: ReviewerApplicationFormData) => {
        try {
            setSubmitError(null)

            const payload: SubmitReviewerApplicationPayload = {
                ...data,
                year_awarded: String(data.year_awarded),
                // Split comma-separated string into array
                secondary_research_areas: data.secondary_research_areas
                    ? data.secondary_research_areas.split(",").map(s => s.trim()).filter(Boolean)
                    : [],
                cv: data.cv
            }

            await submitApplication(payload)

            setSubmitSuccess(true)
            reset()
            setCvFile(null)

            if (onSuccess) {
                onSuccess()
            }
        } catch (error: unknown) {
            console.error("Submission error:", error)
            const message = error && typeof error === "object" && "message" in error && typeof error.message === "string"
                ? error.message
                : "Failed to submit application. Please check your inputs and try again."
            setSubmitError(message)
        }
    }

    if (submitSuccess) {
        return (
            <Card className="border-green-200 bg-green-50 rounded-none">
                <CardContent className="pt-8 pb-8">
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 bg-green-100 rounded-none flex items-center justify-center">
                            <CheckCircle2 className="h-10 w-10 text-green-600" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-green-900 mb-2">Application Submitted Successfully!</h3>
                            <p className="text-green-800 max-w-md">
                                Thank you for your interest in becoming a peer reviewer for the Malawi Journal of Applied Sciences and Innovation.
                                Your application has been received and will be reviewed by our Chief Editor.
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-none border border-green-200 max-w-lg w-full text-left">
                            <h4 className="font-semibold text-gray-900 mb-3">What happens next?</h4>
                            <ol className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-start gap-2">
                                    <span className="font-bold text-mubas-process-blue">1.</span>
                                    <span>Our Chief Editor will review your application and credentials</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="font-bold text-mubas-process-blue">2.</span>
                                    <span>You will receive an email notification with the decision</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="font-bold text-mubas-process-blue">3.</span>
                                    <span>If approved, you&apos;ll receive a secure activation link to set up your account</span>
                                </li>
                            </ol>
                        </div>
                        <Button
                            onClick={() => setSubmitSuccess(false)}
                            variant="outline"
                            className="mt-4"
                        >
                            Submit Another Application
                        </Button>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {submitError && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{submitError}</AlertDescription>
                </Alert>
            )}

            {/* Personal Information */}
            <Card className="rounded-none">
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Basic contact details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="full_name">Full Name *</Label>
                            <Input id="full_name" {...register("full_name")} placeholder="e.g. John Doe" />
                            {errors.full_name && <p className="text-sm text-red-600 mt-1">{errors.full_name.message}</p>}
                        </div>
                        <div>
                            <Label htmlFor="academic_title">Academic Title</Label>
                            <Input id="academic_title" {...register("academic_title")} placeholder="e.g. Prof., Dr., Mr., Ms." />
                            {errors.academic_title && <p className="text-sm text-red-600 mt-1">{errors.academic_title.message}</p>}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="institutional_email">Institutional Email *</Label>
                            <Input id="institutional_email" type="email" {...register("institutional_email")} placeholder="name@university.edu" />
                            {errors.institutional_email && <p className="text-sm text-red-600 mt-1">{errors.institutional_email.message}</p>}
                        </div>
                        <div>
                            <Label htmlFor="alternative_email">Alternative Email</Label>
                            <Input id="alternative_email" type="email" {...register("alternative_email")} placeholder="name@gmail.com" />
                            {errors.alternative_email && <p className="text-sm text-red-600 mt-1">{errors.alternative_email.message}</p>}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" type="tel" {...register("phone")} placeholder="+265..." />
                            {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone.message}</p>}
                        </div>
                        <div>
                            <Label htmlFor="country">Country *</Label>
                            <Input id="country" {...register("country")} placeholder="e.g. Malawi" />
                            {errors.country && <p className="text-sm text-red-600 mt-1">{errors.country.message}</p>}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Academic & Professional Information */}
            <Card className="rounded-none">
                <CardHeader>
                    <CardTitle>Academic & Professional Information</CardTitle>
                    <CardDescription>Your current position and experience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="institution">Institution / Organization *</Label>
                        <Input id="institution" {...register("institution")} placeholder="e.g. Malawi University of Business and Applied Sciences" />
                        {errors.institution && <p className="text-sm text-red-600 mt-1">{errors.institution.message}</p>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="department">Department / Faculty</Label>
                            <Input id="department" {...register("department")} placeholder="e.g. Faculty of Law" />
                            {errors.department && <p className="text-sm text-red-600 mt-1">{errors.department.message}</p>}
                        </div>
                        <div>
                            <Label htmlFor="position">Current Position *</Label>
                            <Input id="position" {...register("position")} placeholder="e.g. Senior Lecturer" />
                            {errors.position && <p className="text-sm text-red-600 mt-1">{errors.position.message}</p>}
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="years_experience">Years of Experience</Label>
                        <Input id="years_experience" type="number" min="0" {...register("years_experience")} />
                        {errors.years_experience && <p className="text-sm text-red-600 mt-1">{errors.years_experience.message}</p>}
                    </div>
                </CardContent>
            </Card>

            {/* Professional Qualification / Education */}
            <Card>
                <CardHeader>
                    <CardTitle>Education Qualification</CardTitle>
                    <CardDescription>Details of your highest qualification</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="highest_degree">Highest Degree *</Label>
                            <Input id="highest_degree" {...register("highest_degree")} placeholder="e.g. PhD, Master's" />
                            {errors.highest_degree && <p className="text-sm text-red-600 mt-1">{errors.highest_degree.message}</p>}
                        </div>
                        <div>
                            <Label htmlFor="field_of_study">Field of Study *</Label>
                            <Input id="field_of_study" {...register("field_of_study")} placeholder="e.g. Commercial Law" />
                            {errors.field_of_study && <p className="text-sm text-red-600 mt-1">{errors.field_of_study.message}</p>}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="awarding_institution">Awarding Institution *</Label>
                            <Input id="awarding_institution" {...register("awarding_institution")} />
                            {errors.awarding_institution && <p className="text-sm text-red-600 mt-1">{errors.awarding_institution.message}</p>}
                        </div>
                        <div>
                            <Label htmlFor="year_awarded">Year Awarded *</Label>
                            <Input id="year_awarded" type="number" min="1900" max={new Date().getFullYear()} {...register("year_awarded")} />
                            {errors.year_awarded && <p className="text-sm text-red-600 mt-1">{errors.year_awarded.message}</p>}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Research Profile */}
            <Card>
                <CardHeader>
                    <CardTitle>Research Profile</CardTitle>
                    <CardDescription>Your areas of expertise and identifiers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="primary_research_area">Primary Research Area *</Label>
                        <Input id="primary_research_area" {...register("primary_research_area")} placeholder="e.g. Corporate Governance" />
                        {errors.primary_research_area && <p className="text-sm text-red-600 mt-1">{errors.primary_research_area.message}</p>}
                    </div>
                    <div>
                        <Label htmlFor="secondary_research_areas">Secondary Research Areas (Comma separated)</Label>
                        <Input id="secondary_research_areas" {...register("secondary_research_areas")} placeholder="e.g. Contract Law, International Trade, Ethics" />
                        <p className="text-xs text-gray-500 mt-1">Separate multiple areas with commas</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="keywords">Keywords</Label>
                            <Input id="keywords" {...register("keywords")} placeholder="e.g. finance, regulation, policy" />
                        </div>
                        <div>
                            <Label htmlFor="scopus_id">Scopus ID</Label>
                            <Input id="scopus_id" {...register("scopus_id")} />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="orcid">ORCID iD</Label>
                            <Input id="orcid" {...register("orcid")} placeholder="0000-0000-0000-0000" />
                        </div>
                        <div>
                            <Label htmlFor="google_scholar">Google Scholar URL</Label>
                            <Input id="google_scholar" type="url" {...register("google_scholar")} placeholder="https://scholar.google.com/..." />
                            {errors.google_scholar && <p className="text-sm text-red-600 mt-1">{errors.google_scholar.message}</p>}
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="research_interests">Detailed Research Interests</Label>
                        <Textarea id="research_interests" {...register("research_interests")} rows={3} />
                    </div>
                </CardContent>
            </Card>

            {/* Publication Record */}
            <Card>
                <CardHeader>
                    <CardTitle>Publication Record</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="publication_count">Total Publication Count</Label>
                        <Input id="publication_count" type="number" min="0" {...register("publication_count")} className="max-w-[200px]" />
                        {errors.publication_count && <p className="text-sm text-red-600 mt-1">{errors.publication_count.message}</p>}
                    </div>
                    <div>
                        <Label htmlFor="selected_publications">Selected Publications (Max 5)</Label>
                        <Textarea
                            id="selected_publications"
                            {...register("selected_publications")}
                            placeholder="List your 5 most significant publications..."
                            rows={5}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Review Experience */}
            <Card>
                <CardHeader>
                    <CardTitle>Review Experience</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="previous_reviewing_experience"
                            checked={watch("previous_reviewing_experience")}
                            onCheckedChange={(checked) => setValue("previous_reviewing_experience", checked as boolean)}
                        />
                        <Label htmlFor="previous_reviewing_experience">I have previous reviewing experience</Label>
                    </div>

                    {hasReviewExperience && (
                        <div>
                            <Label htmlFor="journals_reviewed_for">Journals Reviewed For</Label>
                            <Textarea
                                id="journals_reviewed_for"
                                {...register("journals_reviewed_for")}
                                placeholder="List journals you have reviewed for..."
                                rows={3}
                            />
                        </div>
                    )}
                    <div>
                        <Label htmlFor="editorial_board_memberships">Editorial Board Memberships</Label>
                        <Textarea
                            id="editorial_board_memberships"
                            {...register("editorial_board_memberships")}
                            placeholder="List any editorial boards you are currently a member of..."
                            rows={3}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* CV Upload */}
            <Card>
                <CardHeader>
                    <CardTitle>Curriculum Vitae (CV) *</CardTitle>
                    <CardDescription>Upload your CV in PDF format (max 5MB)</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="border-2 border-dashed border-gray-300 rounded-none p-8 text-center hover:border-mubas-process-blue transition-colors">
                            <input
                                type="file"
                                id="cv"
                                accept=".pdf"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                            <label htmlFor="cv" className="cursor-pointer">
                                <div className="flex flex-col items-center gap-3">
                                    {cvFile ? (
                                        <>
                                            <FileText className="h-12 w-12 text-green-600" />
                                            <div>
                                                <p className="font-medium text-gray-900">{cvFile.name}</p>
                                                <p className="text-sm text-gray-500">{(cvFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                            </div>
                                            <Button type="button" variant="outline" size="sm">
                                                Change File
                                            </Button>
                                        </>
                                    ) : (
                                        <>
                                            <Upload className="h-12 w-12 text-gray-400" />
                                            <div>
                                                <p className="font-medium text-gray-900">Click to upload CV</p>
                                                <p className="text-sm text-gray-500">PDF only, max 5MB</p>
                                            </div>
                                            <Button type="button" variant="outline" size="sm">
                                                Select File
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </label>
                        </div>
                        {errors.cv && <p className="text-sm text-red-600">{errors.cv.message}</p>}
                    </div>
                </CardContent>
            </Card>

            {/* Ethics Confirmation */}
            <div className="flex items-start space-x-2 bg-blue-50 p-4 rounded-none border border-blue-100">
                <Checkbox
                    id="ethics_confirm"
                    checked={watch("ethics_confirm")}
                    onCheckedChange={(checked) => setValue("ethics_confirm", checked as boolean)}
                />
                <div className="grid gap-1.5 leading-none">
                    <Label
                        htmlFor="ethics_confirm"
                        className="text-sm font-medium leading-none cursor-pointer"
                    >
                        I confirm that I will adhere to the COPE Ethical Guidelines for Peer Reviewers.
                    </Label>
                    <p className="text-sm text-gray-500">
                        By submitting this application, you agree to treat all manuscripts with confidentiality and conduct reviews objectively.
                    </p>
                    {errors.ethics_confirm && <p className="text-sm text-red-600 mt-1 font-medium">{errors.ethics_confirm.message}</p>}
                </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4">
                <Button
                    type="submit"
                    size="lg"
                    disabled={isMutating}
                    className="bg-mubas-process-blue hover:bg-blue-600 px-8 rounded-none"
                >
                    {isMutating ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting...
                        </>
                    ) : (
                        "Submit Application"
                    )}
                </Button>
            </div>
        </form>
    )
}
