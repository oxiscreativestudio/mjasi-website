"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { mutate } from "swr"
import {
  Loader2,
  Upload,
  AlertCircle,
  FileText,
} from "@/components/ui/icons"
import { Checkbox } from "@/components/ui/checkbox"
import { formatAuthors } from "@/lib/helpers"

import { useUpdateManuscript } from "@/hooks/use-api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import type { ApiError } from "@/lib/api"
import type { Manuscript, ManuscriptStatus } from "@/lib/types"
import { JOURNAL_CATEGORIES } from "@/lib/constants"

// Same schema as submit form – only text fields
const manuscriptSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  abstract: z.string().optional(),
  keywords: z
    .string()
    .max(255, "Keywords must be 255 characters or less")
    .optional(),
  authors: z.string().optional(),
  category_ids: z.array(z.number()).optional(),
})

type ManuscriptFormData = z.infer<typeof manuscriptSchema>

type Variant = "author" | "super-admin"

const statusOptions: { value: ManuscriptStatus; label: string }[] = [
  { value: "submitted", label: "Submitted" },
  { value: "under_review", label: "Under Review" },
  { value: "revision_required", label: "Revision Required" },
  { value: "accepted", label: "Accepted" },
  { value: "rejected", label: "Rejected" },
  { value: "published", label: "Published" },
]

interface ManuscriptEditFormProps {
  manuscript: Manuscript
  variant?: Variant
  redirectTo?: string
}

export function ManuscriptEditForm({
  manuscript,
  variant = "author",
  redirectTo,
}: ManuscriptEditFormProps) {
  const router = useRouter()
  const { toast } = useToast()
  const { trigger, isMutating } = useUpdateManuscript(manuscript.id)

  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [uploadProgress, setUploadProgress] = useState(0)

  // Admin-only fields
  const [status, setStatus] = useState<ManuscriptStatus>(
    (manuscript.status as ManuscriptStatus) || "submitted",
  )

  const [editorNotes, setEditorNotes] = useState(
    // depends on your Manuscript interface having decision_comments
    (manuscript as Manuscript & { decision_comments?: string }).decision_comments || "",
  )

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ManuscriptFormData>({
    resolver: zodResolver(manuscriptSchema),
    defaultValues: {
      title: manuscript.title,
      abstract: manuscript.abstract ?? "",
      keywords: manuscript.keywords ?? "",
      authors: formatAuthors(manuscript.authors) || "",
      category_ids: manuscript.categories?.map(c => c.id) || [],
    },
  })

  // If manuscript prop changes, reset the form
  useEffect(() => {
    reset({
      title: manuscript.title,
      abstract: manuscript.abstract ?? "",
      keywords: manuscript.keywords ?? "",
      authors: formatAuthors(manuscript.authors) || "",
      category_ids: manuscript.categories?.map(c => c.id) || [],
    })
    setStatus((manuscript.status as ManuscriptStatus) || "submitted")
    setEditorNotes(
      (manuscript as Manuscript & { decision_comments?: string }).decision_comments || "",
    )
    setFile(null)
    setError(null)
    setFieldErrors({})
  }, [manuscript, reset])

  const getFieldError = (field: string) =>
    fieldErrors[field]?.[0] ?? ""

  const onSubmit = async (data: ManuscriptFormData) => {
    setError(null)
    setFieldErrors({})
    setUploadProgress(0)

    const formData = new FormData()
    formData.append("title", data.title)
    if (data.abstract) formData.append("abstract", data.abstract)
    if (data.keywords) formData.append("keywords", data.keywords)
    if (data.authors) formData.append("authors", data.authors)
    if (data.category_ids && data.category_ids.length > 0) {
      data.category_ids.forEach((catId) => {
        formData.append("category_ids[]", String(catId))
      })
    }

    // Optional file – only if user selected a replacement
    if (file) {
      formData.append("file", file)
    }

    // Admin can also adjust workflow-related fields
    if (variant === "super-admin") {
      if (status) {
        formData.append("status", status)
      }
      if (editorNotes) {
        formData.append("decision_comments", editorNotes)
      }
    }

    try {
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + 10, 90))
      }, 200)

      await trigger(formData)

      clearInterval(progressInterval)
      setUploadProgress(100)

      toast({
        title: "Manuscript Updated",
        description: "Changes saved successfully.",
      })

      // Refresh any manuscript lists / detail pages
      mutate((key) => typeof key === "string" && key.startsWith("/manuscripts"))

      if (redirectTo) {
        router.push(redirectTo)
      }
    } catch (err) {
      const apiError = err as ApiError

      setError(apiError.message || "Failed to update manuscript. Please try again.")
      setUploadProgress(0)

      const errorData = apiError as ApiError & { errors?: Record<string, string[]> }
      const errorsObj = errorData.errors
      if (errorsObj && typeof errorsObj === "object") {
        setFieldErrors(errorsObj)
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    const allowedMimeTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]

    const ext = selectedFile.name.split(".").pop()?.toLowerCase()

    const isAllowedType =
      allowedMimeTypes.includes(selectedFile.type) ||
      ["pdf", "doc", "docx"].includes(ext || "")

    if (!isAllowedType) {
      setError("File must be a PDF, DOC, or DOCX.")
      setFile(null)
      return
    }

    // Backend limit: max:20480 KB = 20 MB
    const maxBytes = 20 * 1024 * 1024
    if (selectedFile.size > maxBytes) {
      setError("File size must be less than 20MB.")
      setFile(null)
      return
    }

    setFile(selectedFile)
    setError(null)
  }

  const shouldShowAdminFields = variant === "super-admin"

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          placeholder="Enter manuscript title"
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

      {/* Categories */}
      <div className="space-y-3">
        <Label>Categories</Label>
        <div className="flex flex-wrap gap-4 border rounded-md p-4">
          {JOURNAL_CATEGORIES.map((cat) => (
            <div key={cat.id} className="flex items-center space-x-2">
              <Checkbox
                id={`cat-${cat.id}`}
                checked={watch("category_ids")?.includes(cat.id)}
                onCheckedChange={(checked) => {
                  const current = watch("category_ids") || []
                  if (checked) {
                    setValue("category_ids", [...current, cat.id])
                  } else {
                    setValue("category_ids", current.filter((id) => id !== cat.id))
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
      </div>

      {/* Abstract */}
      <div className="space-y-2">
        <Label htmlFor="abstract">Abstract</Label>
        <Textarea
          id="abstract"
          placeholder="Enter abstract (optional)"
          rows={6}
          {...register("abstract")}
          disabled={isMutating}
        />
        {errors.abstract && (
          <p className="text-sm text-destructive">
            {errors.abstract.message}
          </p>
        )}
        {getFieldError("abstract") && (
          <p className="text-xs text-destructive">
            {getFieldError("abstract")}
          </p>
        )}
      </div>

      {/* Keywords */}
      <div className="space-y-2">
        <Label htmlFor="keywords">Keywords</Label>
        <Input
          id="keywords"
          placeholder="e.g. finance, Malawi, economic growth"
          {...register("keywords")}
          disabled={isMutating}
        />
        <p className="text-xs text-muted-foreground">
          Separate with commas. Max 255 characters.
        </p>
        {errors.keywords && (
          <p className="text-sm text-destructive">
            {errors.keywords.message}
          </p>
        )}
        {getFieldError("keywords") && (
          <p className="text-xs text-destructive">
            {getFieldError("keywords")}
          </p>
        )}
      </div>

      {/* Authors */}
      <div className="space-y-2">
        <Label htmlFor="authors">Authors</Label>
        <Textarea
          id="authors"
          placeholder="List authors and affiliations (optional)"
          rows={4}
          {...register("authors")}
          disabled={isMutating}
        />
        {errors.authors && (
          <p className="text-sm text-destructive">
            {errors.authors.message}
          </p>
        )}
        {getFieldError("authors") && (
          <p className="text-xs text-destructive">
            {getFieldError("authors")}
          </p>
        )}
      </div>

      {/* Admin-only workflow fields */}
      {shouldShowAdminFields && (
        <>
          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={status}
              disabled={isMutating}
              onValueChange={(value) => setStatus(value as ManuscriptStatus)}
            >
              <SelectTrigger id="status" className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {getFieldError("status") && (
              <p className="text-xs text-destructive">
                {getFieldError("status")}
              </p>
            )}
          </div>

          {/* Editorial notes / decision_comments */}
          <div className="space-y-2">
            <Label htmlFor="editorNotes">Editorial Notes</Label>
            <Textarea
              id="editorNotes"
              rows={4}
              placeholder="Internal notes or decision comments"
              value={editorNotes}
              onChange={(e) => setEditorNotes(e.target.value)}
              disabled={isMutating}
            />
            {getFieldError("decision_comments") && (
              <p className="text-xs text-destructive">
                {getFieldError("decision_comments")}
              </p>
            )}
          </div>
        </>
      )}

      {/* File upload (optional replacement) */}
      <div className="space-y-2">
        <Label htmlFor="file">Replace Manuscript File</Label>
        <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
          <input
            id="file"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
            disabled={isMutating}
          />
          <label htmlFor="file" className="cursor-pointer block">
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
                <p>Click to upload a new file</p>
                <p className="text-sm mt-1">
                  Leave this empty to keep the current file.
                </p>
              </div>
            )}
          </label>
        </div>
        {getFieldError("file") && (
          <p className="text-xs text-destructive">
            {getFieldError("file")}
          </p>
        )}
      </div>

      {/* Upload progress */}
      {uploadProgress > 0 && uploadProgress < 100 && (
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-200"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}

      <Button type="submit" className="w-full" disabled={isMutating}>
        {isMutating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Save Changes
      </Button>
    </form>
  )
}
