"use client"

import { useState, useMemo, use } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { mutate } from "swr"
import { JOURNAL_CATEGORIES } from "@/lib/constants"
import {
    Loader2,
    AlertCircle,
    Upload,
    FileText,
    Calendar,
    ArrowLeft,
    Check,
} from "@/components/ui/icons"
import { Checkbox } from "@/components/ui/checkbox"
import { formatAuthors } from "@/lib/helpers"
import Link from "next/link"

import { RequireRole } from "@/components/require-role"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { useManuscript, useIssues, useCreateArticle } from "@/hooks/use-api"
import type { ApiError } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

// Zod schema for the form
const publishSchema = z.object({
    issue_id: z.string().min(1, "Issue is required"),
    title: z.string().min(5, "Title must be at least 5 characters"),
    abstract: z.string().optional(),
    doi: z.string().optional(),
    authors: z.string().optional(),
    keywords: z.string().optional(),
    page_start: z.string().optional(),
    page_end: z.string().optional(),
    publish_mode: z.enum(["now", "schedule"]),
    published_at: z.string().optional(), // datetime-local
    category_ids: z.array(z.number()).min(1, "Please select at least one category"),
})

type PublishFormData = z.infer<typeof publishSchema>

export default function EditorPublishManuscriptPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const router = useRouter()
    const manuscriptId = Number(id)

    const { toast } = useToast()
    const { data: manuscript, isLoading: isManuscriptLoading } = useManuscript(id)

    // Load issues for editor to assign article into
    const { data: issuesData, isLoading: isIssuesLoading } = useIssues({
        // Filter to only show 'draft' or 'open_for_submissions' issues if needed, 
        // but typically editors might need to see all to publish to "in_production" etc.
        // For now we fetch all and can filter in UI if needed.
        page: 1,
        per_page: 100,
    })

    const { trigger: createArticle, isMutating } = useCreateArticle()

    const [file, setFile] = useState<File | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})

    const defaultValues: PublishFormData = useMemo(
        () => ({
            issue_id: "",
            title: manuscript?.title ?? "",
            abstract: manuscript?.abstract ?? "",
            authors: formatAuthors(manuscript?.authors) || manuscript?.author?.name || "",
            keywords: manuscript?.keywords ?? "",
            publish_mode: "now" as const,
            published_at: "",
            page_start: "",
            page_end: "",
            doi: "",
            category_ids: manuscript?.categories?.map(c => c.id) || [],
        }),
        [manuscript],
    )

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<PublishFormData>({
        resolver: zodResolver(publishSchema),
        defaultValues,
        values: defaultValues, // keeps in sync when manuscript loads
    })

    const publishMode = watch("publish_mode")

    const onSubmit = async (data: PublishFormData) => {
        // File is technically required for a new article record in most flows,
        // but if the manuscript already has a PDF, maybe we could reuse it?
        // The Admin page enforces upload. We will enforce it too for safety unless logic dictates otherwise.
        if (!file && !manuscript?.pdf_url) {
            // If no new file and no existing file URL (though existing URL doesn't help `createArticle` if it expects a File object)
            // The `useCreateArticle` hook likely expects a `pdf` file object.
            // We will stick to the Admin requirement: Upload the FINAL PDF.
            setError("Please upload the final article PDF.")
            return
        }

        // If we have a file, use it. If not, and we assume the backend can handle it (unlikely without change), we'd need to fetch the blob. 
        // SAFEST: Require upload of the final version.
        if (!file) {
            setError("Please upload the final article PDF version to be published.")
            return
        }

        setError(null)
        setFieldErrors({})

        try {
            const payload = {
                issue_id: Number(data.issue_id),
                manuscript_id: manuscriptId,
                title: data.title,
                abstract: data.abstract || undefined,
                doi: data.doi || undefined,
                authors: data.authors || undefined,
                keywords: data.keywords || undefined,
                page_start: data.page_start ? Number(data.page_start) : undefined,
                page_end: data.page_end ? Number(data.page_end) : undefined,
                published_at:
                    data.publish_mode === "schedule" && data.published_at
                        ? data.published_at
                        : undefined,
                category_ids: data.category_ids,
                pdf: file,
            } as const

            await createArticle(payload)

            toast({
                title: "Article Created",
                description:
                    data.publish_mode === "now"
                        ? "The manuscript has been published as an article."
                        : "The article has been scheduled for publication.",
            })

            // Revalidate article + manuscript lists
            mutate((key) => typeof key === "string" && key.startsWith("/articles"))
            mutate((key) => typeof key === "string" && key.startsWith("/manuscripts"))

            router.push("/dashboard/editor/issues")
        } catch (err) {
            const apiError = err as ApiError
            setError(apiError.message || "Failed to create article. Please try again.")

            const errorsObj = (apiError as any).errors
            if (errorsObj && typeof errorsObj === "object") {
                setFieldErrors(errorsObj as Record<string, string[]>)
            }
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0]
        if (!selectedFile) return

        if (selectedFile.type !== "application/pdf" && !selectedFile.name.toLowerCase().endsWith(".pdf")) {
            setError("File must be a PDF.")
            setFile(null)
            return
        }

        // Max 30MB
        const maxBytes = 30 * 1024 * 1024
        if (selectedFile.size > maxBytes) {
            setError("File size must be less than 30MB.")
            setFile(null)
            return
        }

        setFile(selectedFile)
        setError(null)
    }

    const getFieldError = (field: string) => fieldErrors[field]?.[0] ?? ""

    if (isManuscriptLoading || !manuscript) {
        return (
            <RequireRole roles={["editor", "super-admin"]}>
                <div className="flex justify-center py-16">
                    <Loader2 className="h-6 w-6 animate-spin" />
                </div>
            </RequireRole>
        )
    }

    if (manuscript.status !== "accepted") {
        return (
            <RequireRole roles={["editor", "super-admin"]}>
                <div className="max-w-4xl mx-auto py-8">
                    <Link
                        href={`/dashboard/editor/manuscripts/${manuscriptId}`}
                        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-mubas-dark-blue mb-6"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Manuscript
                    </Link>
                    <Alert variant="destructive" className="rounded-none">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                            Only accepted manuscripts can be published as articles. Current status:{" "}
                            <strong>{manuscript.status}</strong>
                        </AlertDescription>
                    </Alert>
                </div>
            </RequireRole>
        )
    }

    const issues = issuesData?.data ?? []

    return (
        <RequireRole roles={["editor", "super-admin"]}>
            <div className="max-w-4xl mx-auto space-y-6 pb-12">
                <Link
                    href={`/dashboard/editor/manuscripts/${manuscriptId}`}
                    className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-mubas-dark-blue transition-colors font-medium group"
                >
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Manuscript
                </Link>

                <Card className="rounded-none border-gray-200 shadow-none">
                    <CardHeader className="bg-gray-50/50 border-b border-gray-100">
                        <CardTitle className="text-xl font-bold text-mubas-dark-blue">Publish Manuscript as Article</CardTitle>
                        <CardDescription>
                            Convert "<strong>{manuscript.title}</strong>" into a published article.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {error && (
                                <Alert variant="destructive" className="rounded-none">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            {/* Issue selection */}
                            <div className="space-y-2">
                                <Label htmlFor="issue_id">Journal Issue *</Label>
                                <Select
                                    value={watch("issue_id")}
                                    onValueChange={(value) => setValue("issue_id", value)}
                                    disabled={isIssuesLoading || isMutating}
                                >
                                    <SelectTrigger id="issue_id" className="rounded-none">
                                        <SelectValue placeholder={isIssuesLoading ? "Loading issues..." : "Select issue"} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {issues.map((issue) => (
                                            <SelectItem key={issue.id} value={String(issue.id)}>
                                                Vol. {issue.volume} No. {issue.number} ({issue.year}) — {issue.title || 'Untitled'}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.issue_id && (
                                    <p className="text-sm text-red-600">{errors.issue_id.message}</p>
                                )}
                            </div>

                            {/* Title */}
                            <div className="space-y-2">
                                <Label htmlFor="title">Article Title *</Label>
                                <Input
                                    id="title"
                                    {...register("title")}
                                    disabled={isMutating}
                                    className="rounded-none"
                                />
                                {errors.title && (
                                    <p className="text-sm text-red-600">{errors.title.message}</p>
                                )}
                            </div>

                            {/* Abstract */}
                            <div className="space-y-2">
                                <Label htmlFor="abstract">Abstract</Label>
                                <Textarea
                                    id="abstract"
                                    rows={6}
                                    {...register("abstract")}
                                    disabled={isMutating}
                                    className="rounded-none"
                                />
                            </div>

                            {/* Authors */}
                            <div className="space-y-2">
                                <Label htmlFor="authors">Authors</Label>
                                <Textarea
                                    id="authors"
                                    rows={2}
                                    {...register("authors")}
                                    disabled={isMutating}
                                    className="rounded-none"
                                />
                                <p className="text-xs text-muted-foreground">Override author display text if needed.</p>
                            </div>

                            {/* Keywords */}
                            <div className="space-y-2">
                                <Label htmlFor="keywords">Keywords</Label>
                                <Input
                                    id="keywords"
                                    {...register("keywords")}
                                    disabled={isMutating}
                                    className="rounded-none"
                                />
                                <p className="text-xs text-muted-foreground">Separate with commas.</p>
                            </div>

                            {/* Categories */}
                            <div className="space-y-3">
                                <Label>Categories *</Label>
                                <div className="flex flex-wrap gap-4 border rounded-none p-4 bg-white">
                                    {JOURNAL_CATEGORIES.map((cat) => (
                                        <div key={cat.id} className="flex items-center space-x-2">
                                            <Checkbox
                                                id={`cat-${cat.id}`}
                                                checked={watch("category_ids")?.includes(cat.id)}
                                                onCheckedChange={(checked) => {
                                                    const current = watch("category_ids") || []
                                                    if (checked) {
                                                        setValue("category_ids", [...current, cat.id], { shouldValidate: true })
                                                    } else {
                                                        setValue("category_ids", current.filter((id) => id !== cat.id), { shouldValidate: true })
                                                    }
                                                }}
                                            />
                                            <label
                                                htmlFor={`cat-${cat.id}`}
                                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                {cat.name}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                                {errors.category_ids && (
                                    <p className="text-sm text-red-600">{errors.category_ids.message}</p>
                                )}
                            </div>

                            {/* DOI */}
                            <div className="space-y-2">
                                <Label htmlFor="doi">DOI</Label>
                                <Input
                                    id="doi"
                                    {...register("doi")}
                                    disabled={isMutating}
                                    className="rounded-none font-mono"
                                    placeholder="10.xxxx/..."
                                />
                            </div>

                            {/* Page range */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="page_start">Page start</Label>
                                    <Input
                                        id="page_start"
                                        type="number"
                                        min={1}
                                        {...register("page_start")}
                                        disabled={isMutating}
                                        className="rounded-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="page_end">Page end</Label>
                                    <Input
                                        id="page_end"
                                        type="number"
                                        min={1}
                                        {...register("page_end")}
                                        disabled={isMutating}
                                        className="rounded-none"
                                    />
                                </div>
                            </div>

                            {/* Publish mode */}
                            <div className="space-y-3 pt-2">
                                <Label>Publication Timing</Label>
                                <div className="flex flex-col gap-2 border p-4 rounded-none bg-gray-50">
                                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                                        <input
                                            type="radio"
                                            value="now"
                                            {...register("publish_mode")}
                                            defaultChecked
                                            className="accent-mubas-dark-blue"
                                        />
                                        <span className="flex items-center gap-1 font-medium">
                                            <Calendar className="h-4 w-4" />
                                            Publish immediately
                                        </span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                                        <input
                                            type="radio"
                                            value="schedule"
                                            {...register("publish_mode")}
                                            className="accent-mubas-dark-blue"
                                        />
                                        <span className="font-medium">Schedule publication</span>
                                    </label>
                                </div>

                                {publishMode === "schedule" && (
                                    <div className="space-y-2 mt-2 pl-6 border-l-2 border-mubas-process-blue ml-1">
                                        <Label htmlFor="published_at">Publish at</Label>
                                        <Input
                                            id="published_at"
                                            type="datetime-local"
                                            {...register("published_at")}
                                            disabled={isMutating}
                                            className="rounded-none"
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            Scheduled articles will only appear publicly after this time.
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* PDF upload */}
                            <div className="space-y-2">
                                <Label htmlFor="pdf">Final Article PDF *</Label>
                                <div className="border-2 border-dashed border-gray-300 rounded-none p-8 text-center hover:border-mubas-process-blue hover:bg-mubas-process-blue/10/50 transition-all cursor-pointer bg-white">
                                    <input
                                        id="pdf"
                                        type="file"
                                        accept=".pdf"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        disabled={isMutating}
                                    />
                                    <label htmlFor="pdf" className="cursor-pointer block">
                                        {file ? (
                                            <div className="flex items-center justify-center gap-3 text-mubas-dark-blue">
                                                <FileText className="h-10 w-10" />
                                                <div className="text-left">
                                                    <p className="font-bold text-sm">{file.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {(file.size / 1024 / 1024).toFixed(2)} MB
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="text-gray-500">
                                                <Upload className="h-10 w-10 mx-auto mb-2 text-gray-400" />
                                                <p className="font-medium">Click to upload final article PDF</p>
                                                <p className="text-xs mt-1 text-gray-400">Max 30MB</p>
                                            </div>
                                        )}
                                    </label>
                                </div>
                                {error && error.includes("PDF") && (
                                    <p className="text-xs text-destructive">{error}</p>
                                )}
                            </div>

                            <div className="pt-4">
                                <Button type="submit" className="w-full rounded-none bg-mubas-dark-blue hover:bg-mubas-process-blue" disabled={isMutating}>
                                    {isMutating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {publishMode === "now" ? "Publish Article" : "Schedule Publication"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </RequireRole>
    )
}
