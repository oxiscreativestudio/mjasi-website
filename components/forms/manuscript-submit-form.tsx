// components/forms/manuscript-submit-form.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { mutate } from "swr"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Loader2,
  Upload,
  AlertCircle,
  FileText,
  X,
  UserPlus,
  Users,
  FileUp,
  ChevronDown,
  Info
} from "@/components/ui/icons"
import { FormField } from "./form-field"

import { useSubmitManuscript, useAuthors } from "@/hooks/use-api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import type { ApiError } from "@/lib/api"
import { manuscriptSubmitSchema, type ManuscriptFormData } from "@/lib/validations/schemas"
import { sanitizeData } from "@/lib/sanitization"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { JOURNAL_CATEGORIES } from "@/lib/constants"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Moved to @/lib/validations/schemas

export function ManuscriptSubmitForm() {
  const router = useRouter()
  const { toast } = useToast()
  const { trigger, isMutating } = useSubmitManuscript()
  const { data: authorsResponse, isLoading: isLoadingUsers } = useAuthors()
  const users = authorsResponse?.data || []

  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [uploadProgress, setUploadProgress] = useState(0)
  const [selectedAuthors, setSelectedAuthors] = useState<Array<{ id: number, name: string, email: string }>>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [contributors, setContributors] = useState<Array<{
    name: string
    email?: string
    affiliation?: string
    role: "co-author" | "contributor" | "editor"
  }>>([])
  const [newContributor, setNewContributor] = useState<{
    name: string
    email: string
    affiliation: string
    role: "co-author" | "contributor" | "editor"
  }>({ name: "", email: "", affiliation: "", role: "co-author" })
  const [activeTab, setActiveTab] = useState("authors")

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ManuscriptFormData>({
    resolver: zodResolver(manuscriptSubmitSchema),
    defaultValues: {
      author_ids: [],
      contributors: [],
      // @ts-ignore
      category_ids: [],
      // @ts-ignore
      manuscript_type: undefined
    }
  })

  const filteredUsers = users.filter(
    user =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const addAuthor = (user: { id: number, name: string, email: string }) => {
    if (!selectedAuthors.some(a => a.id === user.id)) {
      const newAuthors = [...selectedAuthors, user]
      setSelectedAuthors(newAuthors)
      setValue('author_ids', newAuthors.map(a => a.id))
      setSearchQuery("")
    }
  }

  const removeAuthor = (userId: number) => {
    const newAuthors = selectedAuthors.filter(a => a.id !== userId)
    setSelectedAuthors(newAuthors)
    setValue('author_ids', newAuthors.map(a => a.id))
  }

  const addContributor = (contributor: {
    name: string
    email?: string
    affiliation?: string
    role: "co-author" | "contributor" | "editor"
  }) => {
    setContributors(prev => [...prev, contributor])
    setValue('contributors', [...contributors, contributor])
  }

  const removeContributor = (index: number) => {
    const newContributors = [...contributors]
    newContributors.splice(index, 1)
    setContributors(newContributors)
    setValue('contributors', newContributors)
  }

  const onSubmit = async (rawData: ManuscriptFormData) => {
    const data = sanitizeData(rawData)
    if (!file) {
      setError("Please upload a manuscript file (PDF, DOC, or DOCX).")
      return
    }

    // All clear - backend handles default author if none selected

    setError(null)
    setFieldErrors({})
    setUploadProgress(0)

    const formData = new FormData()
    formData.append("title", data.title)
    if (data.category_ids && data.category_ids.length > 0) {
      data.category_ids.forEach((catId) => {
        formData.append("category_ids[]", String(catId))
      })
    }
    formData.append("manuscript_type", data.manuscript_type)
    if (data.abstract) formData.append("abstract", data.abstract)
    if (data.keywords) formData.append("keywords", data.keywords)
    selectedAuthors.forEach(author => formData.append("author_ids[]", author.id.toString()))

    contributors.forEach((c, i) => {
      formData.append(`contributors[${i}][name]`, c.name)
      formData.append(`contributors[${i}][email]`, c.email || "")
      formData.append(`contributors[${i}][affiliation]`, c.affiliation || "")
      formData.append(`contributors[${i}][role]`, c.role)
    })

    formData.append("file", file)

    try {
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90))
      }, 200)

      await trigger(formData)

      clearInterval(progressInterval)
      setUploadProgress(100)

      toast({
        title: "Manuscript Submitted",
        description: "Your manuscript has been submitted successfully.",
      })

      mutate((key) => typeof key === "string" && key.startsWith("/manuscripts"))
      router.push("/dashboard/author/manuscripts")
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || "Failed to submit manuscript. Please try again.")
      setUploadProgress(0)

      const errorsObj = (apiError as any).errors
      if (errorsObj && typeof errorsObj === "object") {
        setFieldErrors(errorsObj as Record<string, string[]>)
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

    const maxBytes = 20 * 1024 * 1024
    if (selectedFile.size > maxBytes) {
      setError("File size must be less than 20MB.")
      setFile(null)
      return
    }

    setFile(selectedFile)
    setError(null)
  }

  const getFieldError = (field: string) =>
    fieldErrors[field]?.[0] || ""

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Manuscript Details Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Manuscript Details
          </CardTitle>
          <CardDescription>
            Enter the basic information about your manuscript
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <FormField
            label="Title"
            error={errors.title?.message}
            required
            description="Give your manuscript a clear, descriptive title."
          >
            <Input
              id="title"
              placeholder="Enter manuscript title"
              {...register("title")}
              disabled={isMutating}
              className="h-12 text-base"
            />
          </FormField>

          <div className="grid gap-6 md:grid-cols-2">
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
              {errors.category_ids && (
                <p className="text-sm text-destructive">{errors.category_ids.message}</p>
              )}
            </div>

            <FormField
              label="Manuscript Type"
              error={errors.manuscript_type?.message}
              required
            >
              <Select
                onValueChange={(val) => setValue("manuscript_type", val as any)}
                disabled={isMutating}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Original Research Article",
                    "Review Article",
                    "Book Review",
                    "Policy Brief",
                    "Commentaries",
                    "Letter to Editor",
                    "Letter from the Editor"
                  ].map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
          </div>

          <FormField
            label="Abstract"
            error={errors.abstract?.message}
            required
            description="Provide a concise summary of your manuscript (minimum 50 characters)."
          >
            <Textarea
              id="abstract"
              placeholder="Provide a concise summary of your manuscript"
              rows={5}
              {...register("abstract")}
              disabled={isMutating}
              className="resize-none"
            />
          </FormField>

          <FormField
            label="Keywords"
            error={errors.keywords?.message}
            required
            description="Separate keywords with commas. Maximum 255 characters."
          >
            <Input
              id="keywords"
              placeholder="e.g. machine learning, clinical trials, data analysis"
              {...register("keywords")}
              disabled={isMutating}
            />
          </FormField>
        </CardContent>
      </Card>

      {/* Authors & Contributors Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Authors & Contributors
          </CardTitle>
          <CardDescription>
            Add authors from the system or external contributors
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="authors" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                System Authors ({selectedAuthors.length})
              </TabsTrigger>
              <TabsTrigger value="external" className="flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                External Contributors ({contributors.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="authors" className="space-y-4 pt-4">
              {selectedAuthors.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedAuthors.map(author => (
                    <Badge key={author.id} variant="secondary" className="gap-2 pl-3 pr-2 py-1.5">
                      <div className="flex flex-col">
                        <span className="font-medium">{author.name}</span>
                        <span className="text-xs text-muted-foreground">{author.email}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAuthor(author.id)}
                        className="ml-1 hover:text-destructive transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}

              <div className="space-y-2">
                <Label>Search and Add Authors</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full justify-between h-11"
                      disabled={isMutating || isLoadingUsers}
                    >
                      <span className="text-muted-foreground">
                        {isLoadingUsers ? "Loading users..." : "Search authors by name or email"}
                      </span>
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[20em] p-0 shadow-none bg-gray-50" align="start">
                    <Command>
                      <CommandInput
                        placeholder="Search users..."
                        value={searchQuery}
                        onValueChange={setSearchQuery}
                      />
                      <CommandEmpty>No users found</CommandEmpty>
                      <CommandGroup className="max-h-60 overflow-auto">
                        {filteredUsers.map((user) => (
                          <CommandItem
                            key={user.id}
                            onSelect={() => addAuthor(user)}
                            className="cursor-pointer py-3"
                          >
                            <div className="flex flex-col">
                              <p className="font-medium">{user.name}</p>
                              <p className="text-xs text-muted-foreground">{user.email}</p>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>
                {errors.author_ids && (
                  <p className="text-sm text-destructive">
                    {errors.author_ids.message}
                  </p>
                )}
              </div>
            </TabsContent>

            <TabsContent value="external" className="space-y-4 pt-4">
              {contributors.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-medium">Added Contributors</h4>
                  <div className="grid gap-3 md:grid-cols-2">
                    {contributors.map((contributor, index) => (
                      <div key={index} className="border rounded-lg p-4 space-y-2 hover:border-primary/50 transition-colors">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{contributor.name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {contributor.role}
                              </Badge>
                              {contributor.email && (
                                <span className="text-xs text-muted-foreground truncate">
                                  {contributor.email}
                                </span>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeContributor(index)}
                            className="text-destructive hover:text-destructive/80"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        {contributor.affiliation && (
                          <p className="text-sm text-muted-foreground">
                            {contributor.affiliation}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Add New Contributor</h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contributor-name">Name *</Label>
                    <Input
                      id="contributor-name"
                      value={newContributor.name}
                      onChange={(e) => setNewContributor(prev => ({ ...prev, name: e.target.value }))}
                      disabled={isMutating}
                      placeholder="Full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contributor-email">Email</Label>
                    <Input
                      id="contributor-email"
                      type="email"
                      value={newContributor.email}
                      onChange={(e) => setNewContributor(prev => ({ ...prev, email: e.target.value }))}
                      disabled={isMutating}
                      placeholder="email@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contributor-role">Role</Label>
                    <Select
                      value={newContributor.role}
                      onValueChange={(value: "co-author" | "contributor" | "editor") =>
                        setNewContributor(prev => ({ ...prev, role: value }))
                      }
                      disabled={isMutating}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="co-author">Co-Author</SelectItem>
                        <SelectItem value="contributor">Contributor</SelectItem>
                        <SelectItem value="editor">Editor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contributor-affiliation">Affiliation</Label>
                    <Input
                      id="contributor-affiliation"
                      value={newContributor.affiliation}
                      onChange={(e) => setNewContributor(prev => ({ ...prev, affiliation: e.target.value }))}
                      disabled={isMutating}
                      placeholder="University, Organization, etc."
                    />
                  </div>
                </div>
                <Button
                  type="button"
                  onClick={() => {
                    if (newContributor.name.trim()) {
                      addContributor({
                        name: newContributor.name,
                        email: newContributor.email || undefined,
                        affiliation: newContributor.affiliation || undefined,
                        role: newContributor.role
                      })
                      setNewContributor({ name: "", email: "", affiliation: "", role: "co-author" })
                    }
                  }}
                  disabled={!newContributor.name.trim() || isMutating}
                  className="w-full"
                >
                  Add Contributor
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* File Upload Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileUp className="h-5 w-5" />
            Manuscript File
          </CardTitle>
          <CardDescription>
            Upload your manuscript file in PDF, DOC, or DOCX format
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label className="text-base">Upload File *</Label>
            <div className="relative">
              <input
                id="file-upload"
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx"
                disabled={isMutating}
              />
              <label
                htmlFor="file-upload"
                className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-all hover:border-primary hover:bg-accent/50 ${file ? "border-primary/50 bg-primary/5" : "border-muted-foreground/25"
                  }`}
              >
                {file ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="rounded-full bg-primary/10 p-3">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {(file.size / 1024 / 1024).toFixed(2)} MB • {file.type}
                      </p>
                    </div>
                    <Button type="button" variant="outline" size="sm">
                      Change File
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="rounded-full bg-muted p-3">
                      <Upload className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">Click to upload or drag and drop</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        PDF, DOC, or DOCX (max 20MB)
                      </p>
                    </div>
                  </div>
                )}
              </label>
            </div>
            {getFieldError("file") && (
              <p className="text-sm text-destructive">
                {getFieldError("file")}
              </p>
            )}
          </div>

          {uploadProgress > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Submission Section */}
      <div className="sticky bottom-6 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4 rounded-lg border shadow-lg">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <Info className="h-4 w-4" />
              You can add co-authors or external contributors if necessary.
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isMutating}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isMutating || (!file)}
              className="min-w-[180px]"
              size="lg"
            >
              {isMutating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <FileUp className="mr-2 h-4 w-4" />
                  Submit Manuscript
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </form>
  )
}