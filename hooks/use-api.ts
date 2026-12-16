"use client"

import useSWR from "swr"
import useSWRMutation from "swr/mutation"

import { useAuth } from "@/contexts/auth-context"
import { api } from "@/lib/api"
import type {
  ActivityItem,
  AdminStats,
  Article,
  Category,
  EditorialBoardMember,
  Issue,
  Manuscript,
  NewsItem,
  Notification,
  PaginatedResponse,
  Review,
  User,
} from "@/lib/types"

// Temporary until you add a real AdminSettings type in lib/types
type AdminSettings = Record<string, unknown>

// -----------------------------------------------------------------------------
// Core helpers
// -----------------------------------------------------------------------------

const fetcher = <T,>(url: string): Promise<T> => api.get<T>(url)

const buildQueryString = (
  params: Record<string, string | number | boolean | null | undefined>
) => {
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return
    searchParams.set(key, String(value))
  })
  const query = searchParams.toString()
  return query ? `?${query}` : ""
}

// -----------------------------------------------------------------------------
// Manuscripts  (matches api/manuscripts*, api/manuscripts/{id}/assign-reviewers, decision)
// -----------------------------------------------------------------------------

export function useManuscripts(params?: {
  status?: string
  q?: string
  page?: number
  type?: string
  issue_id?: number
  assigned_editor_id?: number
  per_page?: number
}) {
  const query = buildQueryString({
    status: params?.status,
    q: params?.q,
    page: params?.page,
    type: params?.type,
    issue_id: params?.issue_id,
    assigned_editor_id: params?.assigned_editor_id,
    per_page: params?.per_page,
  })

  return useSWR<PaginatedResponse<Manuscript>>(`/manuscripts${query}`, fetcher)
}

export function useManuscript(id: number | string | undefined) {
  return useSWR<Manuscript>(id ? `/manuscripts/${id}` : null, fetcher)
}

// -----------------------------------------------------------------------------
// Reviews (matches api/reviews*, filtered via query params)
// -----------------------------------------------------------------------------

export function useReviews(params?: {
  status?: string
  decision?: string
  invitation_status?: string
  q?: string
  page?: number
  reviewer_id?: number
  assigned_editor_id?: number
  manuscript_id?: number
  per_page?: number
}) {
  const query = buildQueryString({
    status: params?.status,
    decision: params?.decision,
    invitation_status: params?.invitation_status,
    q: params?.q,
    page: params?.page,
    reviewer_id: params?.reviewer_id,
    assigned_editor_id: params?.assigned_editor_id,
    manuscript_id: params?.manuscript_id,
    per_page: params?.per_page,
  })

  return useSWR<PaginatedResponse<Review>>(`/reviews${query}`, fetcher)
}

export function useReview(id: number | string | undefined) {
  return useSWR<Review>(id ? `/reviews/${id}` : null, fetcher)
}

// Reviewer dashboard: index filtered by reviewer_id (current user)
export function useReviewerAssignments() {
  const { user } = useAuth()
  const reviewerId = user?.id

  const endpoint = reviewerId
    ? `/reviews${buildQueryString({ reviewer_id: reviewerId })}`
    : null

  return useSWR<PaginatedResponse<Review>>(endpoint, fetcher)
}

// -----------------------------------------------------------------------------
// Issues (matches api/issues*, api/issues/published)
// Backend handles role-aware visibility.
// -----------------------------------------------------------------------------

export function useIssues(params?: {
  status?: string
  q?: string
  page?: number
  per_page?: number
}) {
  const query = buildQueryString({
    status: params?.status,
    q: params?.q,
    page: params?.page,
    per_page: params?.per_page,
  })

  return useSWR<PaginatedResponse<Issue>>(`/issues${query}`, fetcher)
}

export function useIssue(slugOrId?: string | number) {
  const { data, error, isLoading } = useSWR<Issue | { data: Issue }>(
    slugOrId ? `/issues/${slugOrId}` : null,
    fetcher
  )

  // Handle both { data: Issue } (Resource) and Issue (Direct) responses
  const issueData = data && "data" in data ? data.data : data

  return {
    issue: issueData ?? null,
    isLoading,
    error,
  }
}

// Public-only list of published issues (api/issues/published)
export function usePublicIssues(params?: {
  year?: number
  page?: number
  per_page?: number
}) {
  const query = buildQueryString({
    year: params?.year,
    page: params?.page,
    per_page: params?.per_page,
  })

  return useSWR<PaginatedResponse<Issue>>(`/issues/published${query}`, fetcher)
}

// -----------------------------------------------------------------------------
// Articles (matches api/articles*)
// -----------------------------------------------------------------------------

export function usePublicArticles(params?: {
  issue_id?: number
  q?: string
  page?: number
  per_page?: number
  category?: string
  category_id?: number
}) {
  const query = buildQueryString({
    issue_id: params?.issue_id,
    q: params?.q,
    page: params?.page,
    per_page: params?.per_page,
    category: params?.category,
    category_id: params?.category_id,
  })

  // ArticleController@index should filter by published status internally or via query
  return useSWR<PaginatedResponse<Article>>(`/articles${query}`, fetcher)
}

export function usePublicArticle(idOrSlug: number | string | undefined) {
  return useSWR<Article>(idOrSlug ? `/articles/${idOrSlug}` : null, fetcher)
}

/**
 * List all categories.
 */
export function useCategories() {
  return useSWR<Category[]>("/categories", fetcher)
}

// -----------------------------------------------------------------------------
// News (matches api/news*)
// -----------------------------------------------------------------------------

export function useNews(params?: { page?: number; per_page?: number; type?: string; status?: string }) {
  const query = buildQueryString({
    page: params?.page,
    per_page: params?.per_page,
    type: params?.type,
    status: params?.status,
  })

  return useSWR<PaginatedResponse<NewsItem>>(`/news${query}`, fetcher)
}

export function useNewsItem(slugOrId: string | number | undefined) {
  return useSWR<NewsItem>(slugOrId ? `/news/${slugOrId}` : null, fetcher)
}

/**
 * Upload a news cover image before creating/updating news.
 * Preferred: POST /upload/image
 * Legacy aliases: POST /news/upload-image, POST /news/upload/*
 *
 * Backend accepts 'image' or 'cover' as the file field, and optionally 'type'
 * for directory organisation (news/2026/02/...).
 *
 * Returns flat { file_path, url } for easy consumption by the form.
 * Send file_path as cover_image in create/update payloads.
 */
export function useUploadNewsImage() {
  return useSWRMutation(
    "/upload/image",
    async (url: string, { arg }: { arg: File }) => {
      const formData = new FormData()
      formData.append("file", arg)
      formData.append("type", "news")
      const raw = await api.post<import("@/lib/types").UploadNewsImageResponse>(url, formData)
      // Unwrap nested data so callers get { file_path, url } directly
      return {
        file_path: raw.data.file_path,
        url: raw.data.url,
      } satisfies import("@/lib/types").UploadImageResult
    }
  )
}

export function useCreateNews() {
  // POST /news — cover_image is now a string path, not a File
  return useSWRMutation(
    "/news",
    async (url: string, { arg }: { arg: import("@/lib/types").CreateNewsPayload }) => {
      return api.post<NewsItem>(url, {
        title: arg.title,
        type: arg.type,
        excerpt: arg.excerpt ?? undefined,
        content: arg.content ?? undefined,
        status: arg.status ?? "draft",
        is_featured: arg.is_featured ?? false,
        published_at: arg.published_at ?? undefined,
        cover_image: arg.cover_image ?? null,
      })
    }
  )
}

export function useUpdateNews(id: number | string) {
  // PUT /news/{id} — cover_image is now a string path or null to remove
  return useSWRMutation(
    `/news/${id}`,
    async (url: string, { arg }: { arg: import("@/lib/types").UpdateNewsPayload }) => {
      // Build a clean JSON body, including explicit null for cover_image removal
      const body: Record<string, unknown> = {}
      if (arg.title !== undefined) body.title = arg.title
      if (arg.type !== undefined) body.type = arg.type
      if (arg.excerpt !== undefined) body.excerpt = arg.excerpt ?? ""
      if (arg.content !== undefined) body.content = arg.content ?? ""
      if (arg.status !== undefined) body.status = arg.status
      if (arg.is_featured !== undefined) body.is_featured = arg.is_featured
      if (arg.published_at !== undefined) body.published_at = arg.published_at ?? null
      if (arg.cover_image !== undefined) body.cover_image = arg.cover_image ?? null
      return api.put<NewsItem>(url, body)
    }
  )
}

export function useDeleteNews(id: number | string) {
  // DELETE /news/{id}
  return useSWRMutation(`/news/${id}`, async (url: string) => api.delete(url))
}

export function usePublishNews(id: number | string) {
  // POST /news/{id}/publish
  return useSWRMutation(
    `/news/${id}/publish`,
    async (url: string) => api.post<NewsItem>(url, {})
  )
}

// -----------------------------------------------------------------------------
// Users (matches api/users*, api/users/{user}/roles)
// -----------------------------------------------------------------------------

export type UserFilters = {
  role?: string
  q?: string
  page?: number
  status?: string
  per_page?: number
}

export function useUsers(params?: UserFilters) {
  const query = buildQueryString({
    role: params?.role,
    search: params?.q, // 👈 Laravel controller expects `search`
    page: params?.page,
    status: params?.status,
    per_page: params?.per_page,
  })

  return useSWR<PaginatedResponse<User>>(`/users${query}`, fetcher)
}

export function useBoardMembers() {
  return useSWR<EditorialBoardMember[]>("/board-members", fetcher)
}



export function useAuthors(params?: UserFilters) {
  const query = buildQueryString({
    role: params?.role,
    search: params?.q, // 👈 Laravel controller expects `search`
    page: params?.page,
    status: params?.status,
    per_page: params?.per_page,
  })

  return useSWR<PaginatedResponse<User>>(`/authors${query}`, fetcher)
}

export function useReviewers(params?: UserFilters) {
  const query = buildQueryString({
    role: params?.role,
    search: params?.q, // 👈 Laravel controller expects `search`
    page: params?.page,
    status: params?.status,
    per_page: params?.per_page,
  })

  return useSWR<PaginatedResponse<User>>(`/reviewers${query}`, fetcher)
}

export function useUser(id: number | string | undefined) {
  return useSWR<User>(id ? `/users/${id}` : null, fetcher)
}

// Mutations for users
export function useCreateUser() {
  // POST /users
  return useSWRMutation(
    "/users",
    async (
      url: string,
      { arg }: { arg: Partial<User> & { password?: string; roles?: string[] } }
    ) => api.post<User>(url, arg)
  )
}

export function useUpdateUser(id: number | string) {
  // PUT /users/{user}
  return useSWRMutation(
    `/users/${id}`,
    async (url: string, { arg }: { arg: Partial<User> & { roles?: string[] } }) =>
      api.put<User>(url, arg)
  )
}

export function useDeleteUser(id: number | string) {
  // DELETE /users/{user}
  return useSWRMutation(`/users/${id}`, async (url: string) => api.delete(url))
}

export function useDeactivateUser(id: number | string) {
  return useSWRMutation(
    `/users/${id}/deactivate`,
    async (url: string, { arg }: { arg: { reason: string } }) =>
      api.post<{ message: string; user: User }>(url, { reason: arg.reason })
  )
}

export function useReactivateUser(id: number | string) {
  return useSWRMutation(
    `/users/${id}/reactivate`,
    async (url: string) => api.post<{ message: string; user: User }>(url, {})
  )
}

export function useAssignUserRoles(id: number | string) {
  // POST /users/{user}/roles   { roles: string[] }
  return useSWRMutation(
    `/users/${id}/roles`,
    async (url: string, { arg }: { arg: string[] }) =>
      api.post<User>(url, { roles: arg })
  )
}

// -----------------------------------------------------------------------------
// Password reset
// -----------------------------------------------------------------------------

export function useForgotPassword() {
  return useSWRMutation(
    "/auth/forgot-password",
    async (url: string, { arg }: { arg: { email: string } }) => {
      return api.post(url, { email: arg.email })
    }
  )
}

// Admin aliases for user mutations (handy for semantics in components)
export function useAdminCreateUser() {
  return useCreateUser()
}

export function useAdminUpdateUser(id: number | string) {
  return useUpdateUser(id)
}

export function useAdminDeleteUser(id: number | string) {
  return useDeleteUser(id)
}

export function useAdminDeactivateUser(id: number | string) {
  return useDeactivateUser(id)
}

export function useAdminReactivateUser(id: number | string) {
  return useReactivateUser(id)
}

export function useAdminAssignUserRoles(id: number | string) {
  return useAssignUserRoles(id)
}

// -----------------------------------------------------------------------------
// Admin dashboards (reuse core hooks, match api/admin/stats, api/admin/settings)
// -----------------------------------------------------------------------------

export function useAdminUsers(params?: UserFilters) {
  return useUsers(params)
}

export function useAdminManuscripts(params?: {
  status?: string
  q?: string
  page?: number
  type?: string
  issue_id?: number
  per_page?: number
}) {
  return useManuscripts(params)
}

export function useAdminIssues(params?: {
  status?: string
  q?: string
  page?: number
  per_page?: number
}) {
  return useIssues(params)
}

export function useAdminReviews(params?: {
  status?: string
  decision?: string
  q?: string
  page?: number
  per_page?: number
}) {
  return useReviews(params)
}

// api/admin/stats
export function useAdminStats() {
  return useSWR<AdminStats>("/admin/stats", fetcher)
}

// api/admin/activity
export function useAdminActivity(limit: number = 5) {
  return useSWR<ActivityItem[]>(`/admin/activity?limit=${limit}`, fetcher)
}

// api/admin/settings (GET/PUT)
export function useAdminSettings() {
  return useSWR<AdminSettings>("/admin/settings", fetcher)
}

export function useUpdateAdminSettings() {
  return useSWRMutation(
    "/admin/settings",
    async (url: string, { arg }: { arg: Partial<AdminSettings> }) =>
      api.put<AdminSettings>(url, arg)
  )
}

// -----------------------------------------------------------------------------
// Mutation helpers (match HTTP verbs & routes)
// -----------------------------------------------------------------------------

// Manuscripts ------------------------------------------------------------------
export function useSubmitManuscript() {
  // POST api/manuscripts
  return useSWRMutation(
    "/manuscripts",
    async (url: string, { arg }: { arg: FormData }) => {
      // If arg has 'category_ids' that isn't already handled (FormData doesn't do arrays well natively without loop)
      // The user code often stringifies it. We assume 'arg' coming in is already prepared FormData.
      return api.post<Manuscript>(url, arg)
    }
  )
}

export function useUpdateManuscript(id: number | string) {
  // PUT api/manuscripts/{id}
  return useSWRMutation(
    `/manuscripts/${id}`,
    async (url: string, { arg }: { arg: FormData }) =>
      api.put<Manuscript>(url, arg)
  )
}

export function useAssignReviewers(id: number | string) {
  // POST api/manuscripts/{id}/assign-reviewers
  return useSWRMutation(
    `/manuscripts/${id}/assign-reviewers`,
    async (url: string, { arg }: { arg: { reviewer_ids: number[] } }) =>
      api.post(url, arg)
  )
}

export function useAssignEditor(id: number | string) {
  // POST api/manuscripts/{id}/assign-editor
  // arg: { editor_id: number }
  return useSWRMutation(
    `/manuscripts/${id}/assign-editor`,
    async (url: string, { arg }: { arg: { editor_id: number } }) =>
      api.post(url, arg)
  )
}

export function useUnassignEditor(id: number | string) {
  // POST api/manuscripts/{id}/unassign-editor
  return useSWRMutation(
    `/manuscripts/${id}/unassign-editor`,
    async (url: string) => api.post(url, {})
  )
}

/**
 * Auth actions -----------------------------------------------------------------
 */
export function useSetPassword() {
  // POST /api/auth/set-password
  return useSWRMutation(
    "/auth/set-password",
    async (url: string, { arg }: { arg: import("@/lib/types").SetPasswordPayload }) =>
      api.post<{ message: string; access_token: string; user: User }>(url, arg)
  )
}

export function useManuscriptDecision(id: number | string) {
  // POST api/manuscripts/{id}/decision
  return useSWRMutation(
    `/manuscripts/${id}/decision`,
    async (
      url: string,
      { arg }: { arg: { decision: string; editor_comments?: string } }
    ) => api.post(url, arg)
  )
}

// Reviews ----------------------------------------------------------------------
export function useSubmitReview(reviewId: number | string) {
  // PUT api/reviews/{reviewId}
  return useSWRMutation(
    `/reviews/${reviewId}`,
    async (
      url: string,
      {
        arg,
      }: {
        arg:
          | { comments_to_author: string; comments_to_editor?: string; recommendation: string; scores?: Record<string, number>; attachments?: File[] }
          | { decision: string; comments: string }
      }
    ) => {
      const formData = new FormData()
      formData.append("_method", "PUT") // method spoofing for Laravel if needed, though usually SWRMutation PUT works. Laravel sometimes needs POST + _method=PUT for FormData.

      const isDecisionUpdate = "decision" in arg
      formData.append("comments_to_author", isDecisionUpdate ? arg.comments : arg.comments_to_author)
      formData.append("recommendation", isDecisionUpdate ? arg.decision : arg.recommendation)

      if (!isDecisionUpdate && arg.comments_to_editor) {
        formData.append("comments_to_editor", arg.comments_to_editor)
      }

      if (!isDecisionUpdate && arg.scores) {
        Object.entries(arg.scores).forEach(([key, value]) => {
          // Laravel validation: scores.* => numeric
          // We'll send as array of values if keys aren't important, OR as object
          // The request rules say: 'scores' => ['sometimes', 'nullable', 'array']
          // 'scores.*' => ['numeric']
          // If we prioritize just sending values:
          formData.append(`scores[${key}]`, String(value))
        })
      }

      if (!isDecisionUpdate && arg.attachments && arg.attachments.length > 0) {
        arg.attachments.forEach((file) => {
          formData.append("attachment_files[]", file)
        })
      }

      // We use POST with _method=PUT because standard PUT requests with FormData are often dropped by PHP/Laravel
      return api.post<Review>(url, formData)
    }
  )
}

export function useAcceptReviewInvitation(reviewId: number | string) {
  // POST api/reviews/{reviewId}/accept
  return useSWRMutation(
    `/reviews/${reviewId}/accept`,
    async (url: string) => api.post<Review>(url, {})
  )
}

export function useDeclineReviewInvitation(reviewId: number | string) {
  // POST api/reviews/{reviewId}/decline
  // arg: { decline_reason?: string }
  return useSWRMutation(
    `/reviews/${reviewId}/decline`,
    async (url: string, { arg }: { arg: { decline_reason?: string } }) =>
      api.post<Review>(url, arg)
  )
}

export function useDeclineAndRecommendReview(reviewId: number | string) {
  // POST api/reviews/{reviewId}/decline-recommend
  // arg: { recommend_name: string; recommend_email: string; decline_reason?: string }
  return useSWRMutation(
    `/reviews/${reviewId}/decline-recommend`,
    async (
      url: string,
      { arg }: { arg: { recommend_name: string; recommend_email: string; decline_reason?: string } }
    ) => api.post<Review>(url, arg)
  )
}

export function useAssignRecommendedReviewer(reviewId: number | string) {
  // POST api/reviews/{reviewId}/assign-recommended
  // Creates a NEW review/invite for the recommended person
  return useSWRMutation(
    `/reviews/${reviewId}/assign-recommended`,
    async (url: string) => api.post<Review>(url, {})
  )
}

// Delete a review (unassign reviewer) --------------------------------------
export function useDeleteReview(reviewId: number | string) {
  // DELETE api/reviews/{reviewId}
  return useSWRMutation(`/reviews/${reviewId}`, async (url: string) => api.delete(url))
}

// Reset all reviewers for a manuscript (remove all assigned reviews)
export function useResetReviewers(manuscriptId: number | string) {
  // POST api/manuscripts/{id}/reset-reviewers  (backend should implement)
  return useSWRMutation(
    `/manuscripts/${manuscriptId}/reset-reviewers`,
    async (url: string) => api.post(url, {})
  )
}

// Issues -----------------------------------------------------------------------

// For issues, you’re using FormData in the IssueForm (cover image upload), so
// type the arguments as FormData to match that usage.

export function useCreateIssue() {
  // POST api/issues
  return useSWRMutation(
    "/issues",
    async (url: string, { arg }: { arg: FormData }) =>
      api.post<Issue>(url, arg)
  )
}

export function useUpdateIssue(id: number | string) {
  // PUT api/issues/{id}
  return useSWRMutation(
    `/issues/${id}`,
    async (url: string, { arg }: { arg: FormData | { status: string } }) =>
      api.put<Issue>(url, arg)
  )
}

export function useDeleteIssue(id: number | string) {
  // DELETE api/issues/{id}
  return useSWRMutation(`/issues/${id}`, async (url: string) => api.delete(url))
}

// -----------------------------------------------------------------------------
// Types for payloads
// -----------------------------------------------------------------------------

export interface CreateArticlePayload {
  issue_id?: number
  manuscript_id: number

  title: string
  abstract?: string
  slug?: string
  doi?: string
  authors?: string
  keywords?: string
  page_start?: number
  page_end?: number

  /**
   * ISO datetime string (e.g. "2025-12-05T14:30")
   * - omit or leave undefined to "publish now" (backend uses now())
   * - set to future datetime to schedule
   */
  published_at?: string

  /**
   * Final article PDF file — required by StoreArticleRequest
   */
  pdf: File
  category_ids?: number[]
}

export interface UpdateArticlePayload {
  issue_id?: number | null
  manuscript_id?: number | null

  title?: string
  abstract?: string
  slug?: string
  doi?: string | null
  authors?: string | null
  keywords?: string | null
  page_start?: number | null
  page_end?: number | null

  /**
   * Set to:
   * - undefined → don't change
   * - ISO string → update publish time
   * - null / empty → clear publish time (unpublish)
   */
  published_at?: string | null

  /**
   * New PDF to replace the existing one
   */
  pdf?: File | null
  category_ids?: number[]
}

// -----------------------------------------------------------------------------
// Query hooks
// -----------------------------------------------------------------------------

/**
 * List articles.
 * - For guests / non-managers: backend returns only published articles.
 * - For editors/admins: can filter by issue/manuscript and see scheduled/unpublished.
 */
export function useArticles(params?: {
  q?: string
  issue_id?: number
  manuscript_id?: number
  page?: number
  per_page?: number
}) {
  const searchParams = new URLSearchParams()

  if (params?.q) searchParams.set("q", params.q)
  if (params?.issue_id) searchParams.set("issue_id", String(params.issue_id))
  if (params?.manuscript_id) searchParams.set("manuscript_id", String(params.manuscript_id))
  if (params?.page) searchParams.set("page", String(params.page))
  if (params?.per_page) searchParams.set("per_page", String(params.per_page))

  const query = searchParams.toString()
  const url = `/articles${query ? `?${query}` : ""}`

  return useSWR<PaginatedResponse<Article>>(url, fetcher)
}

/**
 * Get a single article by slug (public/article detail).
 * Uses GET /articles/{article:slug}
 */
export function useArticle(slug?: string) {
  const key = slug ? `/articles/${slug}` : null
  return useSWR<Article>(key, fetcher)
}

/**
 * Get an article by ID (for admin/editor dashboards).
 * Uses GET /articles/{article:slug} so this is only safe if your slug == id
 * OR you add a dedicated admin route by id.
 *
 * If you don't have a by-id route, you can remove this, or wire it later.
 */
export function useArticleById(id?: number | string) {
  // If you later add a GET /admin/articles/{id} route, switch to that here.
  const key = id ? `/articles/${id}` : null
  return useSWR<Article>(key, fetcher)
}

// -----------------------------------------------------------------------------
// Mutation hooks
// -----------------------------------------------------------------------------

/**
 * Create an article from an accepted manuscript.
 * POST /articles
 */
export function useCreateArticle() {
  return useSWRMutation(
    "/articles",
    async (url: string, { arg }: { arg: CreateArticlePayload }) => {
      const formData = new FormData()

      // Required
      formData.append("manuscript_id", String(arg.manuscript_id))
      formData.append("title", arg.title)
      formData.append("pdf", arg.pdf)

      // Optional issue
      if (arg.issue_id != null) {
        formData.append("issue_id", String(arg.issue_id))
      }

      // Optional metadata
      if (arg.abstract) formData.append("abstract", arg.abstract)
      if (arg.slug) formData.append("slug", arg.slug)
      if (arg.doi) formData.append("doi", arg.doi)
      if (arg.authors) formData.append("authors", arg.authors)
      if (arg.keywords) formData.append("keywords", arg.keywords)

      if (arg.page_start != null) {
        formData.append("page_start", String(arg.page_start))
      }
      if (arg.page_end != null) {
        formData.append("page_end", String(arg.page_end))
      }

      if (arg.published_at) {
        // For "schedule" case; omit for "publish now"
        formData.append("published_at", arg.published_at)
      }

      if (arg.category_ids && arg.category_ids.length > 0) {
        arg.category_ids.forEach((catId) => {
          formData.append("category_ids[]", String(catId))
        })
      }

      return api.post<Article>(url, formData)
    },
  )
}

/**
 * Update article metadata / PDF.
 * PUT /articles/{article}
 */
export function useUpdateArticle(id: number | string) {
  return useSWRMutation(
    `/articles/${id}`,
    async (url: string, { arg }: { arg: UpdateArticlePayload }) => {
      const formData = new FormData()

      if (arg.issue_id !== undefined) {
        if (arg.issue_id === null) {
          // Laravel treats empty string as "null" if nullable
          formData.append("issue_id", "")
        } else {
          formData.append("issue_id", String(arg.issue_id))
        }
      }

      if (arg.manuscript_id !== undefined) {
        if (arg.manuscript_id === null) {
          formData.append("manuscript_id", "")
        } else {
          formData.append("manuscript_id", String(arg.manuscript_id))
        }
      }

      if (arg.title !== undefined) formData.append("title", arg.title)
      if (arg.abstract !== undefined) formData.append("abstract", arg.abstract)
      if (arg.slug !== undefined) formData.append("slug", arg.slug)

      if (arg.doi !== undefined) {
        formData.append("doi", arg.doi ?? "")
      }

      if (arg.authors !== undefined) {
        formData.append("authors", arg.authors ?? "")
      }

      if (arg.keywords !== undefined) {
        formData.append("keywords", arg.keywords ?? "")
      }

      if (arg.page_start !== undefined) {
        if (arg.page_start === null) {
          formData.append("page_start", "")
        } else {
          formData.append("page_start", String(arg.page_start))
        }
      }

      if (arg.page_end !== undefined) {
        if (arg.page_end === null) {
          formData.append("page_end", "")
        } else {
          formData.append("page_end", String(arg.page_end))
        }
      }

      if (arg.published_at !== undefined) {
        // null or "" → clear; value → set; undefined → don't send
        formData.append("published_at", arg.published_at ?? "")
      }

      if (arg.pdf) {
        formData.append("pdf", arg.pdf)
      }

      if (arg.category_ids && arg.category_ids.length > 0) {
        arg.category_ids.forEach((catId) => {
          formData.append("category_ids[]", String(catId))
        })
      }

      return api.put<Article>(url, formData)
    },
  )
}

/**
 * Delete an article.
 * DELETE /articles/{article}
 */
export function useDeleteArticle() {
  return useSWRMutation(
    "/articles",
    async (_url: string, { arg }: { arg: { articleId: number | string } }) => {
      return api.delete(`/articles/${arg.articleId}`)
    },
  )
}

// -----------------------------------------------------------------------------
// Convenience aliases for your existing naming
// -----------------------------------------------------------------------------

export function useAddArticleToIssue() {
  return useSWRMutation(
    "/issues",
    async (_url: string, { arg }: { arg: { issue_id: number; manuscript_id: number } }) =>
      api.post<Article>(`/issues/${arg.issue_id}/articles`, { manuscript_id: arg.manuscript_id })
  )
}

/**
 * Old name: useRemoveArticleFromIssue
 */
export const useRemoveArticleFromIssue = useDeleteArticle

// Manuscripts ------------------------------------------------------------------

/**
 * Make a final decision on a manuscript based on completed reviews.
 * POST api/manuscripts/{manuscript}/decision-from-reviews
 */
export function useManuscriptDecisionFromReviews(
  id: number | string
) {
  return useSWRMutation(
    `/manuscripts/${id}/decision-from-reviews`,
    async (
      url: string,
      {
        arg,
      }: {
        arg: {
          decision: string
          editor_comments?: string
        }
      }
    ) => api.post<Manuscript>(url, arg)
  )
}

// -----------------------------------------------------------------------------
// Profile Management
// -----------------------------------------------------------------------------

/**
 * Get current user profile
 * GET /profile
 */
export function useProfile() {
  return useSWR<User>("/profile", fetcher)
}

/**
 * Update profile information
 * PUT /profile
 */
export function useUpdateProfile() {
  return useSWRMutation(
    "/profile",
    async (url: string, { arg }: { arg: Partial<User> & { password?: string; password_confirmation?: string; category_ids?: number[] } }) =>
      api.put<User>(url, arg)
  )
}

/**
 * Upload profile photo
 * POST /profile/photo
 */
export function useUploadProfilePhoto() {
  return useSWRMutation(
    "/profile/photo",
    async (url: string, { arg }: { arg: FormData }) =>
      api.post<User>(url, arg)
  )
}

/**
 * Remove profile photo
 * DELETE /profile/photo
 */
export function useRemoveProfilePhoto() {
  return useSWRMutation(
    "/profile/photo",
    async (url: string) => api.delete<User>(url)
  )
}

/**
 * Change password
 * Wraps useUpdateProfile logic or calls PUT /profile directly if preferred for semantics
 * BUT User controller handles password update in updateProfile.
 * So we can reuse the same endpoint.
 */
export function useChangePassword() {
  return useSWRMutation(
    "/profile",
    async (
      url: string,
      {
        arg,
      }: {
        arg: {
          password: string
        }
      }
    ) => api.put(url, arg) // Simplification: Controller expects 'password' key
  )
}

/**
 * Change email address
 * Wraps useUpdateProfile logic
 */
export function useChangeEmail() {
  return useSWRMutation(
    "/profile",
    async (
      url: string,
      { arg }: { arg: { email: string } }
    ) => api.put(url, arg)
  )
}

/**
 * Resend verification email
 * POST /email/verification-notification
 */
export function useResendVerificationEmail() {
  return useSWRMutation(
    "/auth/resend-verification",
    async (url: string, { arg: email }: { arg: string }) => api.post(url, { email })
  )
}

// -----------------------------------------------------------------------------
// Manuscripts (continued)
// -----------------------------------------------------------------------------



// Notifications Hook
export function useNotifications(params?: { per_page?: number; page?: number }) {
  const query = buildQueryString({
    page: params?.page,
    per_page: params?.per_page,
  })
  // NOTE: Laravel paginate() returns standard PaginatedResponse structure we handle
  return useSWR<PaginatedResponse<Notification> | Notification[]>(`/notifications${query}`, fetcher)
}

export function useMarkNotificationRead() {
  return useSWRMutation(
    `/notifications`,
    async (url: string, { arg: id }: { arg: string }) => api.patch(`${url}/${id}/read`, {})
  )
}

export function useMarkAllNotificationsRead() {
  return useSWRMutation(
    `/notifications/mark-all-read`,
    async (url: string) => api.post(url, {})
  )
}

export function useDeleteNotification() {
  return useSWRMutation(
    `/notifications`,
    async (url: string, { arg: id }: { arg: string }) => api.delete(`${url}/${id}`)
  )
}

// -----------------------------------------------------------------------------
// Download Hooks (Secure/Authenticated)
// -----------------------------------------------------------------------------

/**
 * Hook to download an article PDF via authenticated route.
 */
export function useDownloadArticle() {
  return useSWRMutation(
    "/articles",
    async (_url, { arg: { articleId, filename } }: { arg: { articleId: number | string; filename?: string } }) => {
      return api.download(`/articles/${articleId}/download`, filename)
    }
  )
}

/**
 * Hook to download a manuscript file via authenticated route.
 */
export function useDownloadManuscript() {
  return useSWRMutation(
    "/manuscripts",
    async (_url, { arg: { manuscriptId, filename } }: { arg: { manuscriptId: number | string; filename?: string } }) => {
      return api.download(`/manuscripts/${manuscriptId}/download`, filename)
    }
  )
}

/**
 * Hook to download a news cover image.
 */
export function useDownloadNewsCover() {
  return useSWRMutation(
    "/news",
    async (_url, { arg: { newsId, filename } }: { arg: { newsId: number | string; filename?: string } }) => {
      return api.download(`/news/${newsId}/cover/download`, filename)
    }
  )
}

/**
 * Hook to download a review attachment.
 */
export function useDownloadReviewAttachment() {
  return useSWRMutation(
    "/reviews",
    async (_url, { arg: { reviewId, filename } }: { arg: { reviewId: number | string; filename: string } }) => {
      return api.download(`/reviews/${reviewId}/attachments/${filename}`, filename)
    }
  )
}

/**
 * Hook to download a full issue PDF.
 */
export function useDownloadIssue() {
  return useSWRMutation(
    "/issues",
    async (_url, { arg: { issueId, filename } }: { arg: { issueId: number | string; filename?: string } }) => {
      return api.download(`/issues/${issueId}/download`, filename)
    }
  )
}

/**
 * Hook to download an issue cover image.
 */
export function useDownloadIssueCover() {
  return useSWRMutation(
    "/issues",
    async (_url, { arg: { issueId, filename } }: { arg: { issueId: number | string; filename?: string } }) => {
      return api.download(`/issues/${issueId}/cover/download`, filename)
    }
  )
}

// -----------------------------------------------------------------------------
// Bulk Deletion Hooks
// -----------------------------------------------------------------------------

interface BulkDeleteResponse {
  deleted: number[]
  failed: Array<{ id: number; error: string }>
}

/**
 * Bulk delete articles
 * POST /articles/bulk-delete
 */
export function useBulkDeleteArticles() {
  return useSWRMutation(
    "/articles/bulk-delete",
    async (url: string, { arg }: { arg: { ids: number[] } }) =>
      api.post<BulkDeleteResponse>(url, arg)
  )
}

/**
 * Bulk delete manuscripts
 * POST /manuscripts/bulk-delete
 */
export function useBulkDeleteManuscripts() {
  return useSWRMutation(
    "/manuscripts/bulk-delete",
    async (url: string, { arg }: { arg: { ids: number[] } }) =>
      api.post<BulkDeleteResponse>(url, arg)
  )
}

/**
 * Bulk delete reviews
 * POST /reviews/bulk-delete
 */
export function useBulkDeleteReviews() {
  return useSWRMutation(
    "/reviews/bulk-delete",
    async (url: string, { arg }: { arg: { ids: number[] } }) =>
      api.post<BulkDeleteResponse>(url, arg)
  )
}

/**
 * Bulk delete users
 * POST /users/bulk-delete
 */
export function useBulkDeleteUsers() {
  return useSWRMutation(
    "/users/bulk-delete",
    async (url: string, { arg }: { arg: { ids: number[] } }) =>
      api.post<BulkDeleteResponse>(url, arg)
  )
}

/**
 * Bulk delete issues
 * POST /issues/bulk-delete
 */
export function useBulkDeleteIssues() {
  return useSWRMutation(
    "/issues/bulk-delete",
    async (url: string, { arg }: { arg: { ids: number[] } }) =>
      api.post<BulkDeleteResponse>(url, arg)
  )
}

/**
 * Bulk delete news items
 * POST /news/bulk-delete
 */
export function useBulkDeleteNews() {
  return useSWRMutation(
    "/news/bulk-delete",
    async (url: string, { arg }: { arg: { ids: number[] } }) =>
      api.post<BulkDeleteResponse>(url, arg)
  )
}

// -----------------------------------------------------------------------------
// Reviewer Applications
// -----------------------------------------------------------------------------

/**
 * Submit a reviewer application (PUBLIC - no auth required)
 * POST /reviewer-applications
 */
export function useSubmitReviewerApplication() {
  return useSWRMutation(
    "/reviewer-applications",
    async (url: string, { arg }: { arg: import("@/lib/types").SubmitReviewerApplicationPayload }) => {
      const formData = new FormData()

      // Personal Information
      formData.append("full_name", arg.full_name)
      if (arg.academic_title) formData.append("academic_title", arg.academic_title)
      formData.append("institutional_email", arg.institutional_email)
      if (arg.alternative_email) formData.append("alternative_email", arg.alternative_email)
      formData.append("country", arg.country)
      if (arg.phone) formData.append("phone", arg.phone)

      // Professional Information
      formData.append("institution", arg.institution)
      formData.append("position", arg.position)
      if (arg.department) formData.append("department", arg.department)
      if (arg.years_experience) formData.append("years_experience", String(arg.years_experience))

      // Education
      formData.append("highest_degree", arg.highest_degree)
      formData.append("field_of_study", arg.field_of_study)
      formData.append("awarding_institution", arg.awarding_institution)
      formData.append("year_awarded", arg.year_awarded)

      // Research Profile
      formData.append("primary_research_area", arg.primary_research_area)
      if (arg.secondary_research_areas && Array.isArray(arg.secondary_research_areas)) {
        arg.secondary_research_areas.forEach((area) => {
          formData.append("secondary_research_areas[]", area)
        })
      }
      if (arg.keywords) formData.append("keywords", arg.keywords)
      if (arg.research_interests) formData.append("research_interests", arg.research_interests)

      // IDs
      if (arg.orcid) formData.append("orcid", arg.orcid)
      if (arg.google_scholar) formData.append("google_scholar", arg.google_scholar)
      if (arg.scopus_id) formData.append("scopus_id", arg.scopus_id)

      // Publications
      formData.append("publication_count", String(arg.publication_count || 0))
      if (arg.selected_publications) formData.append("selected_publications", arg.selected_publications)

      // Review Experience
      // Convert boolean to 1/0 for backend if needed, or string "true"/"false". Laravel usually handles "1"/"0" or "true"/"false" well.
      formData.append("previous_reviewing_experience", arg.previous_reviewing_experience ? "1" : "0")
      if (arg.journals_reviewed_for) formData.append("journals_reviewed_for", arg.journals_reviewed_for)
      if (arg.editorial_board_memberships) formData.append("editorial_board_memberships", arg.editorial_board_memberships)

      // CV
      formData.append("cv", arg.cv)

      // Agreements
      formData.append("ethics_confirm", arg.ethics_confirm ? "1" : "0")

      return api.post<import("@/lib/types").ReviewerApplication>(url, formData)
    }
  )
}
// End of reviewer application section

// -----------------------------------------------------------------------------
// Newsletter / Subscriptions
// -----------------------------------------------------------------------------

/**
 * Subscribe to the newsletter (PUBLIC)
 * POST /newsletter/subscribe
 */
export function useSubscribe() {
  return useSWRMutation(
    "/newsletter/subscribe",
    async (url: string, { arg }: { arg: { name: string; email: string; category_ids?: number[]; frequency?: string } }) =>
      api.post<{ message: string }>(url, arg)
  )
}


/**
 * Activate reviewer account (PUBLIC - signed URL)
 * POST /reviewer/activate/{user}
 */
export function useActivateReviewer(userId: number | string) {
  return useSWRMutation(
    `/reviewer/activate/${userId}`,
    async (url: string, { arg }: { arg: import("@/lib/types").ActivateReviewerPayload }) =>
      api.post<{ message: string; user: User }>(url, arg)
  )
}

/**
 * List all reviewer applications (ADMIN & CHIEF EDITOR)
 * GET /reviewer-applications
 */
export function useReviewerApplications(params?: {
  status?: string
  q?: string
  page?: number
  per_page?: number
}) {
  const query = buildQueryString({
    status: params?.status,
    q: params?.q,
    page: params?.page,
    per_page: params?.per_page,
  })

  return useSWR<PaginatedResponse<import("@/lib/types").ReviewerApplication>>(
    `/reviewer-applications${query}`,
    fetcher
  )
}

/**
 * Get a single reviewer application (ADMIN & CHIEF EDITOR)
 * GET /reviewer-applications/{id}
 */
export function useReviewerApplication(id: number | string | undefined) {
  return useSWR<import("@/lib/types").ReviewerApplication>(
    id ? `/reviewer-applications/${id}` : null,
    fetcher
  )
}

/**
 * Approve a reviewer application (ADMIN & CHIEF EDITOR)
 * POST /reviewer-applications/{id}/approve
 */
export function useApproveReviewerApplication(id: number | string) {
  return useSWRMutation(
    `/reviewer-applications/${id}/approve`,
    async (url: string) =>
      api.post<{ message: string; application: import("@/lib/types").ReviewerApplication }>(url, {})
  )
}

/**
 * Decline a reviewer application (ADMIN & CHIEF EDITOR)
 * POST /reviewer-applications/{id}/decline
 */
export function useDeclineReviewerApplication(id: number | string) {
  return useSWRMutation(
    `/reviewer-applications/${id}/decline`,
    async (url: string, { arg }: { arg: { decline_reason: string } }) =>
      api.post<{ message: string; application: import("@/lib/types").ReviewerApplication }>(url, arg)
  )
}
