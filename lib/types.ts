// Type definitions for the journal system

// ---------- Core user / roles ----------

export type UserRole = "author" | "reviewer" | "editor" | "super-admin" | "chief_editor" | "associate_editor" | "managing_editor" | "managing_director"

export interface Category {
  id: number
  name: string
  slug: string
}

export interface User {
  id: number
  name: string
  email: string
  roles: string[]
  status?: string
  is_active?: boolean
  deactivation_reason?: string | null
  deactivated_at?: string | null
  last_login_at?: string | null
  avatar?: string | null
  profile_photo_path?: string | null
  profile_photo_url?: string | null
  affiliation?: string | null
  orcid?: string | null
  bio?: string | null
  categories?: Category[]
  created_at?: string
  updated_at?: string
}

export interface EditorialBoardMember {
  id: number
  user_id: number | null
  section: string
  name: string
  position: string | null
  affiliation: string | null
  emails: string[] | null
  sort_order: number
  created_at?: string
  updated_at?: string
}

export interface SetPasswordPayload {
  email: string
  token: string
  password: string
  password_confirmation: string
}

// Small “reference” user as returned in resources (id, name, email)
export type BasicUserRef = Pick<User, "id" | "name" | "email">

// ---------- Issues / Articles / News ----------

export type IssueStatus = "draft" | "published" | "scheduled" | "archived"

export interface Issue {
  id: number
  title: string
  slug: string
  volume: number
  number: number
  year?: number
  theme?: string
  description?: string
  doi_prefix?: string
  issn_print?: string
  issn_online?: string
  publication_date?: string
  scheduled_release_date?: string
  status: IssueStatus | string
  is_special_issue?: boolean | number
  is_visible?: boolean | number
  article_count?: number
  articles_count?: number
  download_count?: number
  view_count?: number
  accepted_articles?: number
  pending_articles?: number
  editor_in_charge?: string | null
  cover_image?: string
  cover_image_url?: string
  full_issue_pdf_path?: string
  articles?: Article[]
  manuscripts?: Manuscript[]
  categories?: Category[]
  created_at: string
  updated_at: string
}

export interface ArticleAuthor {
  id: number
  name: string
  email?: string
  affiliation?: string | null
  role?: string
  order?: number
  type?: string
}

export interface Article {
  id: number
  issue_id: number
  manuscript_id?: number
  title: string
  abstract?: string
  slug: string
  doi?: string
  authors?: string | ArticleAuthor[]
  keywords?: string
  page_start?: number | null
  page_end?: number | null
  pdf_path?: string
  pdf_url?: string
  views_count?: number
  views?: number
  downloads_count?: number
  published_at?: string
  issue?: Issue
  manuscript?: Manuscript
  author?: User
  categories?: Category[]
  created_at: string
  updated_at: string
}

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
  published_at?: string // ISO string from datetime-local
  pdf: File             // required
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
  published_at?: string | null
  pdf?: File | null
  category_ids?: number[]
}


export type NewsType = "news" | "announcement"

export interface NewsItem {
  id: number
  title: string
  slug: string
  type: NewsType
  excerpt?: string
  content?: string
  cover_image?: string
  cover_image_url?: string
  status: string
  published_at?: string
  published_by_id?: number
  is_featured?: boolean
  view_count?: number
  created_at: string
  updated_at: string
}

export interface CreateNewsPayload {
  title: string
  type: NewsType
  excerpt?: string
  content?: string
  status?: string
  is_featured?: boolean
  published_at?: string
  cover_image?: string | null
}

export interface UpdateNewsPayload {
  title?: string
  type?: NewsType
  excerpt?: string
  content?: string
  status?: string
  is_featured?: boolean
  published_at?: string | null
  cover_image?: string | null
}

/** Raw response from POST /upload/image */
export interface UploadNewsImageResponse {
  success: boolean
  message?: string
  data: {
    path: string        // full storage path, e.g. uploads/news/2026/02/name-abc123.jpg
    file_path: string   // without 'uploads/' prefix, e.g. news/2026/02/name-abc123.jpg
    url: string         // full public URL for display
    filename: string
    size: number
    mime_type: string
    uploaded_at: string
  }
}

/** Flat shape exposed by useUploadNewsImage for easy consumption */
export interface UploadImageResult {
  file_path: string   // send this as cover_image in create/update payloads
  url: string         // use this for image previews
}

// ---------- Manuscripts / Reviews ----------

export type ManuscriptStatus =
  | "submitted"
  | "under_review"
  | "revision_required"
  | "accepted"
  | "rejected"
  | "published"

export type ReviewDecision = "accept" | "minor_revision" | "major_revision" | "reject"

// Small issue slice used inside ManuscriptResource
export type ManuscriptIssueRef = Pick<
  Issue,
  "id" | "title" | "slug" | "status" | "year" | "volume" | "number"
>

// Shape matching ManuscriptResource
export interface Manuscript {
  // DB-ish fields (some may not always be present in resources)
  id: number
  author_id?: number
  title: string
  abstract?: string | null
  keywords?: string | null
  authors?: string | unknown[] | null
  status: ManuscriptStatus | string
  doi?: string | null

  // New Fields
  category?: string | null // Keep strictly for legacy or string-based category if needed, but per specs we move to relation
  categories?: Category[]
  manuscript_type?: string | null
  assigned_editor_id?: number | null

  submitted_at?: string | null
  decision_at?: string | null

  // In the API resource, decision_by is a related user, not just an ID
  decision_by?: BasicUserRef | null
  decision_comments?: string | null

  issue_id?: number

  file_path?: string | null
  file_name?: string | null
  file_mime?: string | null
  file_size?: number | null

  created_at?: string | null
  updated_at?: string | null

  // Relations as returned by ManuscriptResource
  author?: BasicUserRef | null
  issue?: ManuscriptIssueRef | null
  assigned_editor?: BasicUserRef | null

  // Full review objects (ReviewResource)
  reviews?: Review[]
  // Alias from ManuscriptResource: same underlying reviews
  reviewer_assignments?: Review[]

  pdf_url?: string
}

// Small manuscript slice used inside ReviewResource
export type ReviewManuscriptRef = Pick<Manuscript, "id" | "title" | "status" | "assigned_editor_id" | "author" | "abstract" | "keywords" | "category" | "manuscript_type" | "file_name">

export type ReviewStatus = "invited" | "pending" | "in_progress" | "submitted" | "declined" | "cancelled" | "overdue"

export interface ReviewAttachment {
  filename: string
  original_name: string
  path: string
  mime?: string | null
  size?: number | null
  download_url?: string | null
}

// Now that Manuscript is declared, we can fully define Review
export interface Review {
  id: number

  // Status and recommendation
  status: ReviewStatus | string

  recommendation?: ReviewDecision | null

  /**
   * Alias for frontend convenience (from ReviewResource):
   * 'decision' mirrors 'recommendation'
   */
  decision?: ReviewDecision | null

  /**
   * Alias for whichever comments are visible to the current user,
   * based on role (author/editor/reviewer).
   */
  comments?: string | null

  round_number?: number | null
  review_type?: string | null

  assigned_at?: string | null
  due_at?: string | null
  submitted_at?: string | null
  invitation_status?: string | null

  scores?: Record<string, unknown> | null

  comments_to_author?: string | null
  comments_to_editor?: string | null
  attachments?: ReviewAttachment[] | null

  // Base DB-ish fields (may or may not be included in the resource)
  reviewer_id?: number
  manuscript_id?: number
  is_confidential?: boolean
  is_reopened?: boolean
  last_status_changed_at?: string | null

  // Decline with recommendation fields
  recommended_reviewer_name?: string | null
  recommended_reviewer_email?: string | null
  decline_reason?: string | null

  // Relations as returned by ReviewResource
  reviewer?: BasicUserRef | null
  manuscript?: ReviewManuscriptRef | null
  assigned_by_editor?: BasicUserRef | null

  created_at?: string | null
  updated_at?: string | null
}

// ---------- Shared / misc ----------

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
    from?: number | null
    to?: number | null
  }
}

export interface AuthResponse {
  user: User
  token: string
}

export interface AdminStats {
  total_users: number
  total_manuscripts: number
  total_articles: number
  total_issues: number
  total_reviewers: number

  // Raw counts by role/status
  users_by_role: Record<string, number>
  manuscripts_by_status: Record<string, number>
  review_metrics: {
    avg_review_time_days: number
    completion_rate: number
    overdue_reviews: number
    acceptance_rate: number
  }

  // Formatted arrays for display
  main_stats?: Array<{
    label: string
    value: number | string
    change: string
    trend: string
    icon: string
    color: string
    description: string
  }>

  user_roles_formatted?: Array<{
    role: string
    count: number
    percentage: string
    color: string
  }>

  manuscript_statuses_formatted?: Array<{
    status: string
    count: number
    percentage: string
    color: string
  }>

  review_performance?: Array<{
    metric: string
    value: string
    unit: string
    change: string
    trend: string
    icon: string
  }>
}

export interface ActivityItem {
  id: number
  action: string
  user: string
  time: string
  type: 'success' | 'info' | 'warning' | 'error'
  icon: string
}

export interface Notification {
  id: string
  type: string
  notifiable_type?: string
  notifiable_id?: number
  data: {
    type?: "info" | "success" | "warning" | "error"
    title?: string
    message?: string
    link?: string
    review_id?: number | string | null
    manuscript_id?: number | string | null
    manuscript_title?: string
    reviewer_id?: number | string | null
    reviewer_name?: string
    assigned_by?: string | { id?: number | string; name?: string; email?: string }
    invitation_status?: string
    status?: string
    due_at?: string
    assigned_at?: string
    review?: {
      id?: number | string
      status?: string
      invitation_status?: string
      due_at?: string
      assigned_at?: string
      reviewer_name?: string
    }
    manuscript?: {
      id?: number | string
      title?: string
      abstract?: string
      keywords?: string[] | string
      status?: string
    }
    [key: string]: unknown
  }
  read_at: string | null
  created_at: string
  updated_at?: string
}

// ---------- Reviewer Applications ----------

export type ReviewerApplicationStatus = "pending" | "approved" | "declined"

export interface ReviewerApplication {
  id: number

  // Personal Information
  full_name: string
  academic_title?: string | null
  institutional_email: string
  alternative_email?: string | null
  phone?: string | null
  country: string

  // Professional Information
  institution: string
  position: string
  department?: string | null
  years_experience?: number | null

  // Education
  highest_degree: string
  field_of_study: string
  awarding_institution: string
  year_awarded: string

  // Research Profile
  primary_research_area: string
  secondary_research_areas?: string[] | null // JSON in DB
  keywords?: string | null
  research_interests?: string | null // Still present in DB migration as 'research_interests'

  // IDs
  orcid?: string | null
  google_scholar?: string | null
  scopus_id?: string | null

  // Publications
  publication_count: number
  selected_publications?: string | null

  // Review Experience
  previous_reviewing_experience: boolean
  journals_reviewed_for?: string | null
  editorial_board_memberships?: string | null

  // CV
  cv_path: string

  // Agreements
  ethics_confirm?: boolean | null // Make optional/null to match DB potential nullability or just boolean


  // Status
  status: ReviewerApplicationStatus
  decline_reason?: string | null

  // Relations
  reviewed_by?: BasicUserRef | null
  reviewed_at?: string | null
  user?: User | null // If account created

  created_at: string
  updated_at: string
}

export interface SubmitReviewerApplicationPayload {
  // Personal Information
  full_name: string
  academic_title?: string
  institutional_email: string
  alternative_email?: string
  phone?: string
  country: string

  // Professional Information
  institution: string
  position: string
  department?: string
  years_experience?: number

  // Education
  highest_degree: string
  field_of_study: string
  awarding_institution: string
  year_awarded: string

  // Research Profile
  primary_research_area: string
  secondary_research_areas?: string[] // JSON in DB
  keywords?: string
  research_interests?: string

  // IDs
  orcid?: string
  google_scholar?: string
  scopus_id?: string

  // Publications
  publication_count: number
  selected_publications?: string

  // Review Experience
  previous_reviewing_experience: boolean
  journals_reviewed_for?: string
  editorial_board_memberships?: string

  // CV Upload (File)
  cv: File

  // Agreements
  ethics_confirm: boolean
}

export interface ActivateReviewerPayload {
  password: string
  password_confirmation: string
  user?: string | null
  expires?: string | null
  signature?: string | null
}
