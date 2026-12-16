"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCreateNews, useUpdateNews, useUploadNewsImage } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import type { NewsItem, NewsType } from "@/lib/types"
import { Loader2, Upload, X, ImageIcon } from "@/components/ui/icons"
import Image from "next/image"

interface NewsFormProps {
    /** If provided, the form is in edit mode */
    newsItem?: NewsItem
    /** Called with the saved item on success */
    onSuccess?: (item: NewsItem) => void
}

export function NewsForm({ newsItem, onSuccess }: NewsFormProps) {
    const router = useRouter()
    const { toast } = useToast()
    const isEditing = !!newsItem

    const { trigger: createNews, isMutating: isCreating } = useCreateNews()
    const { trigger: updateNews, isMutating: isUpdating } = useUpdateNews(newsItem?.id ?? 0)
    const { trigger: uploadImage, isMutating: isUploading } = useUploadNewsImage()
    const isSaving = isCreating || isUpdating

    // Form state
    const [title, setTitle] = useState(newsItem?.title ?? "")
    const [type, setType] = useState<NewsType>(newsItem?.type ?? "news")
    const [excerpt, setExcerpt] = useState(newsItem?.excerpt ?? "")
    const [content, setContent] = useState(newsItem?.content ?? "")
    const [status, setStatus] = useState(newsItem?.status ?? "draft")
    const [isFeatured, setIsFeatured] = useState(newsItem?.is_featured ?? false)
    const [publishedAt, setPublishedAt] = useState(
        newsItem?.published_at ? newsItem.published_at.slice(0, 16) : ""
    )

    // Image state:
    //   coverImagePath — the file_path string sent to the API
    //   coverPreview   — the display URL (upload url or existing cover_image)
    //   imageCleared   — user explicitly removed the image
    const [coverImagePath, setCoverImagePath] = useState<string | null>(null)
    const [coverPreview, setCoverPreview] = useState<string | null>(newsItem?.cover_image_url ?? null)
    const [imageCleared, setImageCleared] = useState(false)

    async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (!file) return

        // Show a local object URL immediately as a preview while uploading
        const localPreview = URL.createObjectURL(file)
        setCoverPreview(localPreview)
        setCoverImagePath(null)
        setImageCleared(false)

        try {
            const response = await uploadImage(file)
            // Use the server url for the final preview and store file_path for submission
            setCoverPreview(response.url)
            setCoverImagePath(response.file_path)
        } catch (err: unknown) {
            // Roll back preview on failure
            setCoverPreview(newsItem?.cover_image_url ?? null)
            setCoverImagePath(null)
            const msg = err instanceof Error ? err.message : "Could not upload the image. Please try again."
            toast({ title: "Image upload failed", description: msg, variant: "destructive" })
        } finally {
            // Revoke the temporary blob URL to free memory
            URL.revokeObjectURL(localPreview)
        }
        // Reset the input so the same file can be re-selected if needed
        e.target.value = ""
    }

    function clearImage() {
        setCoverPreview(null)
        setCoverImagePath(null)
        setImageCleared(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        try {
            // Determine the cover_image value to send:
            //   - null  → user explicitly cleared it (backend will delete old file)
            //   - string → newly uploaded or unchanged path
            //   - undefined → don't touch it (only on edit when nothing changed)
            let cover_image: string | null | undefined

            if (imageCleared) {
                cover_image = null
            } else if (coverImagePath) {
                cover_image = coverImagePath
            } else if (isEditing) {
                // No change — omit the field so backend doesn't touch the image
                cover_image = undefined
            } else {
                cover_image = null
            }

            const payload = {
                title,
                type,
                excerpt: excerpt || undefined,
                content: content || undefined,
                status,
                is_featured: isFeatured,
                published_at: publishedAt || undefined,
                cover_image,
            }

            let result: NewsItem
            if (isEditing) {
                result = await updateNews(payload) as NewsItem
            } else {
                result = await createNews(payload) as NewsItem
            }

            toast({
                title: isEditing ? "News updated" : "News created",
                description: `"${result.title}" has been ${isEditing ? "updated" : "created"} successfully.`,
            })
            onSuccess?.(result)
            router.push("/dashboard/managing-editor/news")
        } catch (err: unknown) {
            const msg = (err as { errors?: Record<string, string[]>; message?: string })?.errors
                ? Object.values((err as { errors: Record<string, string[]> }).errors).flat().join(", ")
                : err instanceof Error ? err.message : "An unexpected error occurred."
            toast({ title: "Save failed", description: msg, variant: "destructive" })
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto">
            {/* Cover Image */}
            <div className="space-y-2">
                <Label>Cover Image</Label>

                {coverPreview ? (
                    <div className="relative w-full aspect-video overflow-hidden border border-gray-200 bg-gray-50">
                        {/* Dim and show spinner while upload is in progress */}
                        <Image
                            src={coverPreview}
                            alt="Cover preview"
                            fill
                            sizes="(max-width: 768px) 100vw, 800px"
                            className={`w-full h-full object-cover transition-opacity ${isUploading ? "opacity-40" : "opacity-100"}`}
                        />
                        {isUploading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/10">
                                <Loader2 className="h-8 w-8 animate-spin text-white drop-shadow" />
                                <span className="text-xs text-white font-medium drop-shadow">Uploading…</span>
                            </div>
                        )}
                        {!isUploading && (
                            <>
                                {/* Replace button */}
                                <label className="absolute bottom-2 left-2 flex items-center gap-1.5 px-3 py-1.5 bg-white/90 rounded text-xs font-medium cursor-pointer shadow hover:bg-white transition-colors">
                                    <ImageIcon className="h-3.5 w-3.5" />
                                    Change
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </label>
                                {/* Remove button */}
                                <button
                                    type="button"
                                    onClick={clearImage}
                                    className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-full shadow hover:bg-red-50 transition-colors"
                                    title="Remove image"
                                >
                                    <X className="h-4 w-4 text-red-500" />
                                </button>
                            </>
                        )}
                    </div>
                ) : (
                    <label className="flex flex-col items-center justify-center w-full aspect-video border-2 border-dashed border-gray-300 bg-gray-50 cursor-pointer hover:border-blue-400 transition-colors">
                        {isUploading ? (
                            <>
                                <Loader2 className="h-8 w-8 animate-spin text-gray-400 mb-2" />
                                <span className="text-sm text-gray-500">Uploading…</span>
                            </>
                        ) : (
                            <>
                                <Upload className="h-8 w-8 text-gray-400 mb-2" />
                                <span className="text-sm text-gray-500">Click to upload a cover image</span>
                                <span className="text-xs text-gray-400 mt-1">PNG, JPG, WebP up to 10 MB</span>
                            </>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                            disabled={isUploading}
                        />
                    </label>
                )}
            </div>

            {/* Title */}
            <div className="space-y-2">
                <Label htmlFor="news-title">
                    Title <span className="text-red-500">*</span>
                </Label>
                <Input
                    id="news-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter the title..."
                    required
                    className="rounded-none"
                />
            </div>

            {/* Type & Status row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="news-type">
                        Type <span className="text-red-500">*</span>
                    </Label>
                    <Select value={type} onValueChange={(v) => setType(v as NewsType)}>
                        <SelectTrigger id="news-type" className="rounded-none">
                            <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="news">📰 News</SelectItem>
                            <SelectItem value="announcement">📢 Announcement</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="news-status">Status</Label>
                    <Select value={status} onValueChange={setStatus}>
                        <SelectTrigger id="news-status" className="rounded-none">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="published">Published</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Publish date */}
            <div className="space-y-2">
                <Label htmlFor="news-published-at">Publish Date (leave blank to publish now)</Label>
                <Input
                    id="news-published-at"
                    type="datetime-local"
                    value={publishedAt}
                    onChange={(e) => setPublishedAt(e.target.value)}
                    className="rounded-none"
                />
            </div>

            {/* Excerpt */}
            <div className="space-y-2">
                <Label htmlFor="news-excerpt">Excerpt</Label>
                <Textarea
                    id="news-excerpt"
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="A short summary shown in listings..."
                    rows={3}
                    className="rounded-none resize-none"
                />
            </div>

            {/* Content */}
            <div className="space-y-2">
                <Label htmlFor="news-content">Content</Label>
                <Textarea
                    id="news-content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Full content of the news item..."
                    rows={10}
                    className="rounded-none resize-none"
                />
            </div>

            {/* Featured */}
            <div className="flex items-center gap-3">
                <Checkbox
                    id="news-featured"
                    checked={isFeatured}
                    onCheckedChange={(v) => setIsFeatured(v === true)}
                />
                <Label htmlFor="news-featured" className="cursor-pointer">
                    Feature this item on the homepage
                </Label>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <Button
                    type="submit"
                    disabled={isSaving || isUploading}
                    className="rounded-none bg-mubas-dark-blue hover:bg-mubas-process-blue"
                >
                    {isSaving ? (
                        <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Saving…
                        </>
                    ) : isEditing ? "Update Item" : "Create Item"}
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    className="rounded-none"
                    onClick={() => router.back()}
                    disabled={isSaving || isUploading}
                >
                    Cancel
                </Button>
                {isUploading && (
                    <span className="text-sm text-gray-500 flex items-center gap-1.5">
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Uploading image…
                    </span>
                )}
            </div>
        </form>
    )
}
