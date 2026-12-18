/**
 * @file lib/constants.ts
 * @description Centralized constants for the MJASI application
 * Includes colors, routes, labels, and other static values
 */

// Import styles for constants
import { CONTAINER_CLASSES } from "@/lib/styles"

export { CONTAINER_CLASSES }

export const JOURNAL_CATEGORIES = [
    { id: 1, name: "Applied Sciences", slug: "applied-sciences" },
    { id: 2, name: "Health & Environmental Sciences", slug: "health-environmental-sciences" },
    { id: 3, name: "Technology & Engineering", slug: "technology-engineering" },
]

// ============= BRANDING COLORS =============
export const MUBAS_COLORS = {
    primaryDark: "#25215d",    // Primary brand dark blue
    procesBlue: "#1782c5",     // Process blue (secondary)
    gold: "#edd899",            // Gold accent
    white: "#ffffff",
    black: "#000000",
} as const

export const TAILWIND_COLORS = {
    gray: {
        50: "#f9fafb",
        100: "#f3f4f6",
        200: "#e5e7eb",
        300: "#d1d5db",
        400: "#9ca3af",
        500: "#6b7280",
        600: "#4b5563",
        700: "#374151",
        800: "#1f2937",
        900: "#111827",
    },
} as const

// ============= ROUTES =============
export const PUBLIC_ROUTES = {
    HOME: "/",
    ARTICLES: "/articles",
    ISSUES: "/issues",
    ABOUT: "/about",
    APPLY: "/apply",
    SUPPORT: "/support",
    EDITORIAL_TEAM: "/editorial-team",
    VOLUNTEERS: "/volunteers",
    SEARCH_JOURNALS: "/search/journals",
    SEARCH_ARTICLES: "/search/articles",
    SEARCH_ISSUES: "/search/issues",
    SUBMIT: "/submit",
    AUTHOR_GUIDELINES: "/author-guidelines",
    POLICIES: "/policies",
} as const

export const AUTH_ROUTES = {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    FORGOT_PASSWORD: "/auth/forgot-password",
} as const

export const DASHBOARD_ROUTES = {
    DASHBOARD: "/dashboard",
    AUTHOR: "/dashboard/author",
    REVIEWER: "/dashboard/reviewer",
    EDITOR: "/dashboard/editor",
    SUPER_ADMIN: "/dashboard/super-admin",
    SUPER_ADMIN_USERS: "/dashboard/super-admin/users",
    SUPER_ADMIN_SETTINGS: "/dashboard/super-admin/settings",
} as const

// ============= TEXT LABELS =============
export const LABELS = {
    // Navigation
    NAV_HOME: "Home",
    NAV_ARTICLES: "Articles",
    NAV_ISSUES: "Issues",
    NAV_ABOUT: "About",
    NAV_APPLY: "Apply",
    NAV_SUPPORT: "Support",
    NAV_SEARCH: "Search",

    // Buttons
    BTN_SUBMIT: "Submit",
    BTN_SEARCH: "Search",
    BTN_LEARN_MORE: "Learn more",
    BTN_VIEW_MORE: "View more",
    BTN_LOGIN: "Login",
    BTN_REGISTER: "Register",
    BTN_LOGOUT: "Logout",
    BTN_CANCEL: "Cancel",
    BTN_SAVE: "Save",
    BTN_DELETE: "Delete",

    // Common
    LOADING: "Loading...",
    ERROR: "Error",
    SUCCESS: "Success",
    EMPTY_STATE: "No results found",
} as const

// ============= PAGINATION =============
export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 50,
    PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
    MAX_VISIBLE_PAGES: 5,
} as const

// ============= ROLES =============
export const USER_ROLES = {
    AUTHOR: "author",
    REVIEWER: "reviewer",
    CHIEF_EDITOR: "chief_editor",
    ASSOCIATE_EDITOR: "associate_editor",
    MANAGING_EDITOR: "managing_editor",
    MANAGING_DIRECTOR: "managing_director",
    SUPER_ADMIN: "super-admin",
} as const

// ============= NEWS TYPES =============
export const NEWS_TYPES = {
    NEWS: "news",
    ANNOUNCEMENT: "announcement",
} as const

// ============= MANUSCRIPT STATUS =============
export const MANUSCRIPT_STATUS = {
    DRAFT: "draft",
    SUBMITTED: "submitted",
    UNDER_REVIEW: "under_review",
    REVISION_REQUESTED: "revision_requested",
    REJECTED: "rejected",
    ACCEPTED: "accepted",
    PUBLISHED: "published",
} as const

// ============= API ENDPOINTS =============
export const API_ENDPOINTS = {
    // Public
    PUBLIC_ISSUES: "/issues/published",
    PUBLIC_ARTICLES: "/articles",
    PUBLIC_JOURNALS: "/journals",

    // Auth
    AUTH_LOGIN: "/auth/login",
    AUTH_REGISTER: "/auth/register",

    // Dashboard
    AUTHOR_STATS: "/author/stats",
    REVIEWER_STATS: "/reviewer/stats",
    EDITOR_STATS: "/editor/stats",
    ADMIN_STATS: "/admin/stats",

    // Users
    USERS: "/users",
    ADMIN_USERS: "/admin/users",
} as const

// ============= METADATA =============
export const SITE_CONFIG = {
    NAME: "Malawi Journal of Applied Sciences and Innovation",
    SHORT_NAME: "MJASI",
    PUBLISHER: "Malawi University of Business and Applied Sciences",
    PUBLISHER_SHORT: "MUBAS",
    ISSN_ONLINE: "2522-6878",
    ISSN_PRINT: "2311-7982",
    PUBLISHER_STATEMENT: "Published by Malawi University of Business and Applied Sciences. ISSN 2522-6878 (Online), ISSN 2311-7982 (Print)",
    DESCRIPTION: "An international, peer-reviewed, open-access journal publishing original research and review articles across applied sciences.",
    KEYWORDS: ["applied sciences", "innovation", "research", "peer review", "open access"],
    DOMAIN: "mjasi.mw",
} as const

export const SOCIAL_LINKS = [
    {
        name: "Facebook",
        label: "Follow MUBAS on Facebook",
        href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "https://www.facebook.com/mubasmw",
        key: "facebook",
    },
    {
        name: "X",
        label: "Follow MUBAS on X",
        href: process.env.NEXT_PUBLIC_SOCIAL_X || "https://x.com/mubasmw",
        key: "x",
    },
    {
        name: "LinkedIn",
        label: "Follow MUBAS on LinkedIn",
        href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "https://www.linkedin.com/company/mubasmw",
        key: "linkedin",
    },
    {
        name: "YouTube",
        label: "Subscribe to MUBAS on YouTube",
        href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "https://www.youtube.com/@mubasmw",
        key: "youtube",
    },
] as const
