"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle, Calendar, Upload, X } from "@/components/ui/icons"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { mutate } from "swr"
import type { Issue } from "@/lib/types"
import { useCreateIssue, useUpdateIssue } from "@/hooks/use-api"
import { JOURNAL_CATEGORIES, SITE_CONFIG } from "@/lib/constants"

type Mode = "create" | "edit"

interface IssueFormProps {
  mode?: Mode
  issue?: Issue | null
  issueId?: number | string
  redirectTo?: string
}

// EXACTLY MATCHES YOUR LARAVEL BACKEND — THIS IS THE KEY
const VALID_STATUSES = [
  "draft",
  "open_for_submissions",
  "closed_for_submissions",
  "in_production",
  "published",
  "archived",
] as const

type Status = typeof VALID_STATUSES[number]

const STATUS_LABELS: Record<Status, string> = {
  draft: "Draft",
  open_for_submissions: "Open for Submissions",
  closed_for_submissions: "Closed for Submissions",
  in_production: "In Production",
  published: "Published",
  archived: "Archived",
}

export function IssueForm({
  mode = "create",
  issue,
  issueId,
  redirectTo = "/dashboard/super-admin/issues",
}: IssueFormProps) {
  const router = useRouter()
  const { toast } = useToast()

  // Form state
  const [title, setTitle] = useState("")
  const [slug, setSlug] = useState("")
  const [volume, setVolume] = useState("")
  const [number, setNumber] = useState("")
  const [year, setYear] = useState(new Date().getFullYear().toString())
  const [status, setStatus] = useState<Status>("draft")
  const [publicationDate, setPublicationDate] = useState("")
  const [scheduledFor, setScheduledFor] = useState("")
  const [description, setDescription] = useState("")
  const [theme, setTheme] = useState("")
  const [doiPrefix, setDoiPrefix] = useState("")
  const [issnPrint, setIssnPrint] = useState(mode === "create" ? SITE_CONFIG.ISSN_PRINT : "")
  const [issnOnline, setIssnOnline] = useState(mode === "create" ? SITE_CONFIG.ISSN_ONLINE : "")
  const [isSpecialIssue, setIsSpecialIssue] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [coverImage, setCoverImage] = useState<File | null>(null)
  const [coverPreview, setCoverPreview] = useState<string | null>(null)
  const [fullIssuePdfPath, setFullIssuePdfPath] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<number[]>([])
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<"basic" | "metadata" | "schedule">("basic")

  const { trigger: createIssue, isMutating: creating } = useCreateIssue()
  const { trigger: updateIssue, isMutating: updating } = useUpdateIssue(issueId?.toString() || "")
  const isMutating = creating || updating

  console.log("IssueForm props:", { mode, issue, issueId })

  // POPULATE FORM ON EDIT — WORKS PERFECTLY
  useEffect(() => {
    if (!issue) return

    setTitle(issue.title || "")
    setSlug(issue.slug || "")
    setVolume(issue.volume?.toString() || "")
    setNumber(issue.number?.toString() || "")
    setYear(issue.year?.toString() || new Date().getFullYear().toString())
    setStatus((issue.status as Status) || "draft")
    setPublicationDate(issue.publication_date?.split("T")[0] || "")
    setScheduledFor(issue.scheduled_release_date?.split("T")[0] || "")
    setDescription(issue.description || "")
    setTheme(issue.theme || "")
    setDoiPrefix(issue.doi_prefix || "")
    setIssnPrint(issue.issn_print || SITE_CONFIG.ISSN_PRINT)
    setIssnOnline(issue.issn_online || SITE_CONFIG.ISSN_ONLINE)
    setIsSpecialIssue(Boolean(issue.is_special_issue))
    setIsVisible(Boolean(issue.is_visible))
    setCoverPreview(issue.cover_image_url || null)
    setFullIssuePdfPath(issue.full_issue_pdf_path || "")
    setSelectedCategories(issue.categories?.map(c => c.id) || [])
  }, [issue])

  const generateSlug = () => {
    if (!title.trim()) return
    const generated = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
    setSlug(generated)
  }

  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "Too large", description: "Max 5MB", variant: "destructive" })
      return
    }
    if (!file.type.startsWith("image/")) {
      toast({ title: "Invalid file", description: "Please upload an image", variant: "destructive" })
      return
    }

    setCoverImage(file)
    const reader = new FileReader()
    reader.onloadend = () => setCoverPreview(reader.result as string)
    reader.readAsDataURL(file)
  }

  const removeCoverImage = () => {
    setCoverImage(null)
    setCoverPreview(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!title.trim() || !slug.trim() || !volume || !number) {
      setError("Title, Slug, Volume, and Number are required.")
      return
    }

    const formData = new FormData()
    formData.append("title", title.trim())
    formData.append("slug", slug.trim())
    formData.append("volume", volume)
    formData.append("number", number)
    formData.append("year", year)
    formData.append("status", status) // THIS IS NOW 100% CORRECT
    if (publicationDate) formData.append("publication_date", publicationDate)
    if (scheduledFor) formData.append("scheduled_release_date", scheduledFor)
    if (description) formData.append("description", description.trim())
    if (theme) formData.append("theme", theme.trim())
    if (doiPrefix) formData.append("doi_prefix", doiPrefix.trim())
    if (issnPrint) formData.append("issn_print", issnPrint.trim())
    if (issnOnline) formData.append("issn_online", issnOnline.trim())
    formData.append("is_special_issue", isSpecialIssue ? "1" : "0")
    formData.append("is_visible", isVisible ? "1" : "0")
    if (coverImage) formData.append("cover_image", coverImage)
    if (fullIssuePdfPath) formData.append("full_issue_pdf_path", fullIssuePdfPath.trim())
    if (selectedCategories.length > 0) {
      selectedCategories.forEach((catId) => {
        formData.append("category_ids[]", String(catId))
      })
    }

    try {
      if (mode === "create") {
        await createIssue(formData)
      } else {
        await updateIssue(formData)
      }

      toast({
        title: mode === "create" ? "Issue Created Successfully!" : "Changes Saved!",
        description: "Your journal issue is ready.",
      })

      mutate((key) => typeof key === "string" && key.includes("issues"))
      router.push(redirectTo)
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || "Failed to save issue"
      setError(msg)
      toast({ title: "Error", description: msg, variant: "destructive" })
    }
  }



  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}



      {/* Desktop Tabs */}
      <div className="hidden md:flex border-b">
        {(["basic", "metadata", "schedule"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === tab
              ? "border-[#1782c5] text-[#1782c5]"
              : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
          >
            {tab === "basic" && "Basic Information"}
            {tab === "metadata" && "Metadata"}
            {tab === "schedule" && "Schedule & Files"}
          </button>
        ))}
      </div>

      {/* Mobile Tab Selector */}
      <div className="md:hidden lg:hidden">
        <Select value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="basic">Basic Information</SelectItem>
            <SelectItem value="metadata">Metadata</SelectItem>
            <SelectItem value="schedule">Schedule & Files</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* TAB CONTENT */}
      <div className="space-y-8">
        {/* BASIC INFO */}
        {(activeTab === "basic" || window.innerWidth < 768) && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title">Issue Title *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={isMutating}
                  placeholder="e.g., Volume 15, Issue 1"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="slug">URL Slug *</Label>
                  <Button type="button" variant="ghost" size="sm" onClick={generateSlug} disabled={isMutating}>
                    Generate
                  </Button>
                </div>
                <Input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  disabled={isMutating}
                  placeholder="volume-15-issue-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Volume *</Label>
                <Input type="number" min="1" value={volume} onChange={(e) => setVolume(e.target.value)} disabled={isMutating} />
              </div>
              <div className="space-y-2 w-full">
                <Label>Number *</Label>
                <Input type="number" min="1" value={number} onChange={(e) => setNumber(e.target.value)} disabled={isMutating} />
              </div>
              <div className="space-y-2">
                <Label>Year</Label>
                <Input type="number" min="2000" max="2100" value={year} onChange={(e) => setYear(e.target.value)} disabled={isMutating} />
              </div>
              <div className="space-y-2 w-full">
                <Label>Status</Label>
                <Select value={status} onValueChange={(v) => setStatus(v as Status)} disabled={isMutating}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {VALID_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {STATUS_LABELS[s]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Theme</Label>
                <Input value={theme} onChange={(e) => setTheme(e.target.value)} disabled={isMutating} placeholder="e.g., Digital Transformation" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={isMutating}
                  placeholder="Short summary or editorial note..."
                />
              </div>
            </div>
          </div>
        )}

        {/* METADATA */}
        {(activeTab === "metadata" || window.innerWidth < 768) && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>DOI Prefix</Label>
                <Input value={doiPrefix} onChange={(e) => setDoiPrefix(e.target.value)} disabled={isMutating} placeholder="10.1234" />
              </div>
              <div className="space-y-2">
                <Label>ISSN (Print)</Label>
                <Input value={issnPrint} onChange={(e) => setIssnPrint(e.target.value)} disabled={isMutating} placeholder={SITE_CONFIG.ISSN_PRINT} />
              </div>
              <div className="space-y-2">
                <Label>ISSN (Online)</Label>
                <Input value={issnOnline} onChange={(e) => setIssnOnline(e.target.value)} disabled={isMutating} placeholder={SITE_CONFIG.ISSN_ONLINE} />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center justify-between p-5 border rounded-lg">
                <div>
                  <Label className="text-base">Special Issue</Label>
                  <p className="text-sm text-muted-foreground">Guest-edited or themed issue</p>
                </div>
                <Switch checked={isSpecialIssue} onCheckedChange={setIsSpecialIssue} disabled={isMutating} />
              </div>
              <div className="flex items-center justify-between p-5 border rounded-lg">
                <div>
                  <Label className="text-base">Publicly Visible</Label>
                  <p className="text-sm text-muted-foreground">Show on the journal website</p>
                </div>
                <Switch checked={isVisible} onCheckedChange={setIsVisible} disabled={isMutating} />
              </div>
            </div>

            <div className="space-y-4">
              <Label>Categories</Label>
              <div className="flex flex-wrap gap-4 border rounded-md p-4">
                {JOURNAL_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`cat-${cat.id}`}
                      checked={selectedCategories.includes(cat.id)}
                      onCheckedChange={(checked) => {
                        setSelectedCategories(prev =>
                          checked
                            ? [...prev, cat.id]
                            : prev.filter(id => id !== cat.id)
                        )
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
              <p className="text-xs text-muted-foreground">Assign this issue to specific research categories.</p>
            </div>
          </div>
        )}

        {/* SCHEDULE & FILES */}
        {(activeTab === "schedule" || window.innerWidth < 768) && (
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Publication Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input type="date" value={publicationDate} onChange={(e) => setPublicationDate(e.target.value)} disabled={isMutating} className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Scheduled Release Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input type="date" value={scheduledFor} onChange={(e) => setScheduledFor(e.target.value)} disabled={isMutating} className="pl-10" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Cover Image</Label>
              {coverPreview ? (
                <div className="relative max-w-md">
                  <Image src={coverPreview} alt="Issue cover preview" width={800} height={1000} className="w-full h-80 object-cover rounded-lg border" />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-3 right-3"
                    onClick={removeCoverImage}
                    disabled={isMutating}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                  <Upload className="w-12 h-12 text-gray-400 mb-4" />
                  <p className="text-sm font-medium">Click to upload cover image</p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG, GIF up to 5MB</p>
                  <input type="file" accept="image/*" onChange={handleCoverImageChange} disabled={isMutating} className="hidden" />
                </label>
              )}
            </div>

            <div className="space-y-2">
              <Label>Full Issue PDF Path</Label>
              <Input
                value={fullIssuePdfPath}
                onChange={(e) => setFullIssuePdfPath(e.target.value)}
                disabled={isMutating}
                placeholder="/storage/issues/volume-15-issue-1.pdf"
              />
            </div>
          </div>
        )}
      </div>

      {/* SUBMIT BUTTON */}
      <div className="flex justify-end pt-10 border-t">
        <Button type="submit" size="lg" disabled={isMutating} className="min-w-48">
          {isMutating && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
          {mode === "create" ? "Create Issue" : "Save Changes"}
        </Button>
      </div>
    </form>
  )
}