// app/dashboard/editor/manuscripts/[id]/publish/page.tsx

"use client"

import { useState, useMemo } from "react"
import { useRouter, useParams } from "next/navigation"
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
} from "@/components/ui/icons"
import { Checkbox } from "@/components/ui/checkbox"
import { formatAuthors } from "@/lib/helpers"

import { RequireRole } from "@/components/require-role"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { useManuscript } from "@/hooks/use-api"          // you already have
import { useIssues } from "@/hooks/use-api"              // assumes /issues admin/list hook
import { useCreateArticle } from "@/hooks/use-api"
import type { ApiError } from "@/lib/api"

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

export default function PublishManuscriptPage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const manuscriptId = Number(params.id)

  const { toast } = useToast()
  const { data: manuscript, isLoading: isManuscriptLoading } = useManuscript(manuscriptId)

  // Load issues for editor to assign article into
  const { data: issuesData, isLoading: isIssuesLoading } = useIssues({
    // you can filter here (e.g. status=draft|scheduled)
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
      authors: formatAuthors(manuscript?.authors) || "",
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
    if (!file) {
      setError("Please upload the final article PDF.")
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
            ? data.published_at // datetime-local string is fine for Laravel date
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

      router.push("/dashboard/editor/issues") // or issue/article management page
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

    // StoreArticleRequest max is 30MB (30720 KB)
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
    // optional guard
    return (
      <RequireRole roles={["editor", "super-admin"]}>
        <div className="py-8">
          <Alert variant="destructive">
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
      <div className="max-w-7xl mx-auto space-y-6 bg-white p-10">
        <div>
          <h1 className="text-2xl font-bold mb-1">Publish Manuscript as Article</h1>
          <p className="text-sm text-muted-foreground">
            Manuscript: <strong>{manuscript.title}</strong>
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Issue selection */}
          <div className="space-y-2">
            <Label htmlFor="issue_id">Issue *</Label>
            <Select
              value={watch("issue_id")}
              onValueChange={(value) => setValue("issue_id", value)}
              disabled={isIssuesLoading || isMutating}
            >
              <SelectTrigger id="issue_id">
                <SelectValue placeholder={isIssuesLoading ? "Loading issues..." : "Select issue"} />
              </SelectTrigger>
              <SelectContent>
                {issues.map((issue) => (
                  <SelectItem key={issue.id} value={String(issue.id)}>
                    Vol. {issue.volume} No. {issue.number} ({issue.year}) — {issue.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.issue_id && (
              <p className="text-sm text-destructive">{errors.issue_id.message}</p>
            )}
            {getFieldError("issue_id") && (
              <p className="text-xs text-destructive">{getFieldError("issue_id")}</p>
            )}
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Article Title *</Label>
            <Input
              id="title"
              {...register("title")}
              disabled={isMutating}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
            {getFieldError("title") && (
              <p className="text-xs text-destructive">{getFieldError("title")}</p>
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
            />
            {getFieldError("abstract") && (
              <p className="text-xs text-destructive">{getFieldError("abstract")}</p>
            )}
          </div>

          {/* Authors */}
          <div className="space-y-2">
            <Label htmlFor="authors">Authors</Label>
            <Textarea
              id="authors"
              rows={3}
              {...register("authors")}
              disabled={isMutating}
            />
            {getFieldError("authors") && (
              <p className="text-xs text-destructive">{getFieldError("authors")}</p>
            )}
          </div>

          {/* Keywords */}
          <div className="space-y-2">
            <Label htmlFor="keywords">Keywords</Label>
            <Input
              id="keywords"
              {...register("keywords")}
              disabled={isMutating}
            />
            <p className="text-xs text-muted-foreground">Separate with commas.</p>
            {getFieldError("keywords") && (
              <p className="text-xs text-destructive">{getFieldError("keywords")}</p>
            )}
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
            />
            {getFieldError("doi") && (
              <p className="text-xs text-destructive">{getFieldError("doi")}</p>
            )}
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
              />
              {getFieldError("page_start") && (
                <p className="text-xs text-destructive">{getFieldError("page_start")}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="page_end">Page end</Label>
              <Input
                id="page_end"
                type="number"
                min={1}
                {...register("page_end")}
                disabled={isMutating}
              />
              {getFieldError("page_end") && (
                <p className="text-xs text-destructive">{getFieldError("page_end")}</p>
              )}
            </div>
          </div>

          {/* Publish mode: now vs schedule */}
          <div className="space-y-3">
            <Label>Publication Time</Label>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  value="now"
                  {...register("publish_mode")}
                  defaultChecked
                />
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Publish immediately
                </span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  value="schedule"
                  {...register("publish_mode")}
                />
                <span>Schedule publication</span>
              </label>
            </div>

            {publishMode === "schedule" && (
              <div className="space-y-2 mt-2">
                <Label htmlFor="published_at">Publish at</Label>
                <Input
                  id="published_at"
                  type="datetime-local"
                  {...register("published_at")}
                  disabled={isMutating}
                />
                {errors.published_at && (
                  <p className="text-sm text-destructive">{errors.published_at.message}</p>
                )}
                {getFieldError("published_at") && (
                  <p className="text-xs text-destructive">{getFieldError("published_at")}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  Scheduled articles will only appear publicly after this time.
                </p>
              </div>
            )}
          </div>

          {/* PDF upload */}
          <div className="space-y-2">
            <Label htmlFor="pdf">Final Article PDF *</Label>
            <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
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
                  <div className="flex items-center justify-center gap-2 text-foreground">
                    <FileText className="h-8 w-8 text-primary" />
                    <div className="text-left">
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-muted-foreground">
                    <Upload className="h-8 w-8 mx-auto mb-2" />
                    <p>Click to upload final article PDF</p>
                    <p className="text-sm mt-1">Max 30MB</p>
                  </div>
                )}
              </label>
            </div>
            {getFieldError("pdf") && (
              <p className="text-xs text-destructive">{getFieldError("pdf")}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isMutating}>
            {isMutating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {publishMode === "now" ? "Publish Article" : "Schedule Publication"}
          </Button>
        </form>
      </div>
    </RequireRole>
  )
}
