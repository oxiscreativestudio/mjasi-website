"use client"

import { useState, useRef } from "react"
import { useRouter, useParams } from "next/navigation"
import { useManuscript, useCreateArticle, useIssues, useArticles, useDownloadManuscript } from "@/hooks/use-api"
import { RequireRole } from "@/components/require-role"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import {
    FileText,
    Download,
    Upload,
    Calendar,
    BookOpen,
    ArrowLeft,
    CheckCircle,
    AlertCircle,
    FileUp,
    Sparkles,
    ShieldCheck,
} from "@/components/ui/icons"
import { formatAuthors } from "@/lib/helpers"

export default function PrepareManuscriptPage() {
    const router = useRouter()
    const params = useParams()
    const id = params.id as string
    const { toast } = useToast()

    const { data: manuscript, isLoading: manuscriptLoading } = useManuscript(id)
    const { data: existingArticles, isLoading: articlesLoading } = useArticles({
        manuscript_id: manuscript?.id,
        per_page: 1,
    })
    const { data: issuesData } = useIssues({ status: "open_for_submissions" })
    const issues = issuesData?.data || []

    const { trigger: createArticle, isMutating } = useCreateArticle()
    const { trigger: downloadManuscript, isMutating: isDownloading } = useDownloadManuscript()

    const [doi, setDoi] = useState("")
    const [pageStart, setPageStart] = useState("")
    const [pageEnd, setPageEnd] = useState("")
    const [selectedIssue, setSelectedIssue] = useState<string>("")
    const [publishedAt, setPublishedAt] = useState<string>(new Date().toISOString().slice(0, 16))
    const [file, setFile] = useState<File | null>(null)
    const [uploadStatus, setUploadStatus] = useState<"idle" | "selected" | "uploading" | "ready">("idle")
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0]
        if (!selectedFile) return

        setFile(selectedFile)
        setUploadStatus("selected")
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!manuscript) return
        if (existingArticles?.data?.length) {
            toast({
                title: "Already Published",
                description: "This manuscript has already been published as an article.",
                variant: "destructive",
            })
            return
        }
        if (!file) {
            toast({ title: "File Required", description: "Please upload the final article PDF.", variant: "destructive" })
            return
        }

        setUploadStatus("uploading")

        try {
            await createArticle({
                manuscript_id: Number(manuscript.id),
                title: manuscript.title,
                abstract: manuscript.abstract || undefined,
                doi: doi || undefined,
                issue_id: selectedIssue ? Number(selectedIssue) : undefined,
                page_start: pageStart ? Number(pageStart) : undefined,
                page_end: pageEnd ? Number(pageEnd) : undefined,
                published_at: publishedAt || undefined,
                authors: formatAuthors(manuscript.authors) || manuscript.author?.name || "Unknown Author",
                pdf: file,
            })

            setUploadStatus("ready")
            toast({
                title: "Article Published",
                description: "The manuscript has been successfully converted to an article.",
            })

            router.push("/dashboard/managing-editor/manuscripts")
        } catch (error: unknown) {
            const apiError = error as { message?: string }
            setUploadStatus("selected")
            toast({
                title: "Publication Failed",
                description: apiError?.message || "An error occurred while publishing.",
                variant: "destructive",
            })
        }
    }

    const handleDownload = async () => {
        if (!manuscript) return
        try {
            await downloadManuscript({
                manuscriptId: manuscript.id,
                filename: manuscript.file_name || `${manuscript.title}.pdf`,
            })
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Could not download the original manuscript."
            toast({
                title: "Download Failed",
                description: message,
                variant: "destructive",
            })
        }
    }

    const formatFileSize = (size?: number) => {
        if (!size) return "0 KB"
        if (size < 1024) return `${size} B`
        if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
        return `${(size / (1024 * 1024)).toFixed(2)} MB`
    }

    if (manuscriptLoading || articlesLoading) {
        return (
            <div className="flex justify-center py-20">
                <LoadingSpinner size="lg" />
            </div>
        )
    }

    if (!manuscript) {
        return <div className="p-8 text-center text-gray-600">Manuscript not found</div>
    }

    const existingArticle = existingArticles?.data?.[0]

    if (existingArticle) {
        return (
            <RequireRole roles={["managing_editor", "managing_director", "super-admin"]}>
                <div className="mx-auto max-w-3xl space-y-6 py-12">
                    <Card className="rounded-none border border-green-200">
                        <CardHeader className="border-b border-green-100 bg-green-50">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="h-6 w-6 text-green-600" />
                                <div>
                                    <CardTitle className="text-xl text-green-800">Already published</CardTitle>
                                    <CardDescription>This manuscript has already been converted into a journal article.</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4 p-6">
                            <p className="font-semibold text-gray-900">{existingArticle.title}</p>
                            <p className="text-sm text-gray-600">Article ID: #{existingArticle.id}</p>
                            <Button type="button" variant="outline" className="rounded-none" onClick={() => router.back()}>
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to manuscripts
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </RequireRole>
        )
    }

    const statusLabel =
        uploadStatus === "idle"
            ? "No file selected"
            : uploadStatus === "selected"
                ? "File ready"
                : uploadStatus === "uploading"
                    ? "Uploading file..."
                    : "Ready to publish"

    return (
        <RequireRole roles={["managing_editor", "managing_director", "super-admin"]}>
            <div className="mx-auto max-w-6xl space-y-7 pb-12">
                <div className="flex items-center justify-between gap-4 border-b border-gray-200 pb-5">
                    <div className="flex items-center gap-3">
                        <Button
                            variant="ghost"
                            className="h-9 px-0 text-gray-600 hover:text-gray-900 hover:bg-transparent"
                            onClick={() => router.back()}
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back
                        </Button>
                    </div>
                </div>

                <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-none bg-mubas-process-blue/10 text-mubas-process-blue">
                            <BookOpen className="h-6 w-6" />
                        </div>
                        <div>
                            <h1 className="leading-tight text-2xl font-[700] text-gray-900">Prepare manuscript for publication</h1>
                            <p className="mt-1 text-sm text-gray-600">
                                Finalize the accepted manuscript and publish it as a journal article.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="rounded-none border border-gray-200 lg:col-span-2">
                        <CardHeader className="border-b border-gray-100 pb-4">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <CardTitle className="text-lg font-bold text-mubas-dark-blue">1. Review original manuscript</CardTitle>
                                    <CardDescription>Download the accepted source file before publishing.</CardDescription>
                                </div>
                                <div className="flex items-center gap-2 text-xs font-medium text-mubas-process-blue">
                                    <FileText className="h-4 w-4" />
                                    Source file
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-5">
                            <div className="flex flex-col gap-4 rounded-none border border-blue-100 bg-blue-50/30 p-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-start gap-3 min-w-0">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-none bg-white text-mubas-process-blue">
                                        <FileText className="h-5 w-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate font-semibold text-gray-900">{manuscript.title}</p>
                                        <p className="text-xs text-gray-500">Original manuscript submission</p>
                                    </div>
                                </div>
                                <Button
                                    onClick={handleDownload}
                                    variant="outline"
                                    className="gap-2 rounded-none border-blue-200 text-mubas-process-blue hover:bg-blue-100"
                                    disabled={isDownloading}
                                >
                                    {isDownloading ? <LoadingSpinner size="sm" /> : <Download className="h-4 w-4" />}
                                    Download original
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-none border border-gray-200 w-full">
                        <CardHeader className="border-b border-gray-100 pb-4">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <CardTitle className="text-lg font-bold text-mubas-dark-blue">Submission summary</CardTitle>
                                    <CardDescription>Ready for publication</CardDescription>
                                </div>
                                <ShieldCheck className="h-5 w-5 text-green-600" />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3 p-5 text-sm text-gray-700">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-gray-500">Manuscript</span>
                                <span className="font-medium text-gray-900">#{manuscript.id}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-gray-500">Author</span>
                                <span className="font-medium text-gray-900">{manuscript.author?.name || "Unknown author"}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-gray-500">Status</span>
                                <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700 uppercase tracking-wide">
                                    {manuscript.status}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="rounded-none border border-gray-200 shadow-sm">
                        <CardHeader className="border-b border-gray-100 pb-4">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <CardTitle className="text-lg font-bold text-mubas-dark-blue">2. Upload final article</CardTitle>
                                    <CardDescription>Attach the final, approved PDF for publication.</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-5 p-5">
                            <div className="space-y-2">
                                <Label className="text-sm font-semibold text-gray-800">
                                    Final article PDF <span className="text-red-500">*</span>
                                </Label>

                                <div
                                    className={`cursor-pointer rounded-none border-2 border-dashed p-5 transition-all ${file
                                        ? "border-green-300 bg-green-50"
                                        : "border-gray-300 bg-gray-50 hover:border-mubas-process-blue hover:bg-blue-50/40"
                                        }`}
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".pdf"
                                        className="hidden"
                                        onChange={handleFileChange}
                                    />

                                    {file ? (
                                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-none bg-white text-green-600">
                                                    <FileUp className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900">{file.name}</p>
                                                    <p className="text-xs text-gray-600">{formatFileSize(file.size)}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-green-700">
                                                <CheckCircle className="h-4 w-4" />
                                                {statusLabel}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center gap-3 py-6 text-center">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-mubas-process-blue shadow-sm">
                                                <Upload className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <p className="text-base font-semibold text-gray-900">Upload final PDF</p>
                                                <p className="text-sm text-gray-500">Select a PDF file to continue</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="rounded-none border border-gray-200 bg-gray-50 px-3 py-2">
                                    <div className="flex items-center justify-between gap-3 text-xs font-medium text-gray-600">
                                        <span>Upload status</span>
                                        <span className={uploadStatus === "uploading" ? "text-amber-600" : uploadStatus === "ready" ? "text-green-600" : "text-gray-600"}>
                                            {statusLabel}
                                        </span>
                                    </div>
                                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
                                        <div
                                            className={`h-full rounded-full transition-all ${uploadStatus === "idle"
                                                ? "w-0 bg-gray-300"
                                                : uploadStatus === "selected"
                                                    ? "w-1/2 bg-blue-500"
                                                    : uploadStatus === "uploading"
                                                        ? "w-2/3 bg-amber-500"
                                                        : "w-full bg-green-500"
                                                }`}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="doi" className="text-sm font-semibold text-gray-800">DOI</Label>
                                    <Input
                                        id="doi"
                                        value={doi}
                                        onChange={(e) => setDoi(e.target.value)}
                                        placeholder="10.1234/MJASI.v1i1.123"
                                        className="rounded-none"
                                    />
                                    <p className="text-xs text-gray-500">Optional. Leave blank if the DOI has not been assigned yet.</p>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-sm font-semibold text-gray-800">Issue</Label>
                                    <Select value={selectedIssue} onValueChange={setSelectedIssue}>
                                        <SelectTrigger className="rounded-none border-gray-300">
                                            <SelectValue placeholder="Select issue" />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-none">
                                            {issues.map((issue) => (
                                                <SelectItem key={issue.id} value={String(issue.id)}>
                                                    Vol {issue.volume}, No {issue.number} ({issue.year})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="page-start" className="text-sm font-semibold text-gray-800">Page start</Label>
                                    <Input
                                        id="page-start"
                                        type="number"
                                        value={pageStart}
                                        onChange={(e) => setPageStart(e.target.value)}
                                        placeholder="e.g. 45"
                                        className="rounded-none"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="page-end" className="text-sm font-semibold text-gray-800">Page end</Label>
                                    <Input
                                        id="page-end"
                                        type="number"
                                        value={pageEnd}
                                        onChange={(e) => setPageEnd(e.target.value)}
                                        placeholder="e.g. 52"
                                        className="rounded-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="publication-date" className="text-sm font-semibold text-gray-800">Publication date</Label>
                                <div className="relative">
                                    <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    <Input
                                        id="publication-date"
                                        type="datetime-local"
                                        value={publishedAt}
                                        onChange={(e) => setPublishedAt(e.target.value)}
                                        className="rounded-none pl-10"
                                    />
                                </div>
                            </div>

                            <div className="rounded-none border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                                <div className="flex items-start gap-3">
                                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                                    <p>
                                        Publishing creates a public article record and makes the content available on the site immediately unless you schedule it for a later date.
                                    </p>
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <Button
                                    type="submit"
                                    disabled={isMutating}
                                    className="w-full rounded-none bg-mubas-dark-blue text-white hover:bg-mubas-process-blue sm:w-auto"
                                >
                                    {isMutating ? (
                                        <>
                                            <LoadingSpinner size="sm" className="mr-2" />
                                            Uploading...
                                        </>
                                    ) : (
                                        <>
                                            <BookOpen className="mr-2 h-4 w-4" />
                                            {publishedAt && new Date(publishedAt) > new Date() ? "Schedule article" : "Publish article"}
                                        </>
                                    )}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </RequireRole>
    )
}
