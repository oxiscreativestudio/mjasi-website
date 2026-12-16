/**
 * @file lib/helpers.ts
 * @description Utility functions for common operations
 * Eliminates code duplication across components
 */

/**
 * Format date string to readable format
 * @example formatDate("2025-11-20") => "Nov 20, 2025"
 */
export function formatDate(dateString: string | null | undefined): string {
    if (!dateString) return "N/A"

    const date = new Date(dateString)
    if (Number.isNaN(date.getTime())) return "N/A"

    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    })
}

/**
 * Format date with time
 * @example formatDateTime("2025-11-20T14:30:00") => "Nov 20, 2025 at 2:30 PM"
 */
export function formatDateTime(dateString: string): string {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    })
}

/**
 * Truncate text with ellipsis
 * @example truncateText("Long article title here", 30) => "Long article title here..."
 */
export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength) + "..."
}

/**
 * Capitalize first letter of string
 * @example capitalize("hello") => "Hello"
 */
export function capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1)
}

/**
 * Generate URL-safe slug from text
 * @example slugify("Hello World") => "hello-world"
 */
export function slugify(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
}

/**
 * Parse status to user-friendly label
 * @example parseStatus("under_review") => "Under Review"
 */
export function parseStatus(status: string): string {
    return status
        .split("_")
        .map(capitalize)
        .join(" ")
}

/**
 * Get color based on status
 * @example getStatusColor("published") => "#25215d"
 */
export function getStatusColor(status: string): string {
    const colorMap: Record<string, string> = {
        published: "#25215d",
        accepted: "#10b981",
        rejected: "#ef4444",
        draft: "#8b5cf6",
        submitted: "#f59e0b",
        under_review: "#3b82f6",
        revision_requested: "#f97316",
    }
    return colorMap[status] || "#6b7280"
}

/**
 * Build URL search parameters
 * @example buildQueryString({q: "test", page: 1}) => "q=test&page=1"
 */
export function buildQueryString(
    params: Record<string, string | number | boolean | undefined>
): string {
    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            searchParams.set(key, String(value))
        }
    })
    return searchParams.toString()
}

/**
 * Check if user has required role
 * @example hasRole(["author"], "author") => true
 */
export function hasRole(userRoles: string[], requiredRole: string): boolean {
    return userRoles.includes(requiredRole)
}

/**
 * Check if user has any of the required roles
 * @example hasAnyRole(["author"], ["super-admin", "editor"]) => false
 */
export function hasAnyRole(userRoles: string[], requiredRoles: string[]): boolean {
    return userRoles.some(role => requiredRoles.includes(role))
}

/**
 * Generate pagination array
 * @example generatePageNumbers(1, 10, 5) => [1, 2, 3, 4, 5]
 */
export function generatePageNumbers(
    currentPage: number,
    totalPages: number,
    maxVisible: number = 5
): number[] {
    if (totalPages <= maxVisible) {
        return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const half = Math.floor(maxVisible / 2)
    let start = Math.max(1, currentPage - half)
    const end = Math.min(totalPages, start + maxVisible - 1)

    if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1)
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
}

/**
 * Format number for display (e.g., 1000 => "1K")
 * @example formatNumber(1500) => "1.5K"
 */
export function formatNumber(num: number): string {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + "M"
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + "K"
    }
    return num.toString()
}

/**
 * Merge multiple className strings, filtering out falsy values
 * @example mergeClasses("p-4", isActive && "bg-blue-500") => "p-4 bg-blue-500"
 */
export function mergeClasses(...classes: (string | undefined | false)[]): string {
    return classes.filter(Boolean).join(" ")
}
/**
 * Format authors source (string or array of objects) to a single string
 * @example formatAuthors([{name: "John Doe"}, {name: "Jane Smith"}]) => "John Doe, Jane Smith"
 */
export function formatAuthors(authors: unknown): string {
    if (typeof authors === 'string') return authors
    if (Array.isArray(authors)) {
        return authors
            .map((author: unknown) => {
                if (typeof author === 'string') return author
                if (author && typeof author === 'object' && "name" in author && typeof author.name === "string") return author.name
                return ""
            })
            .filter(Boolean)
            .join(", ")
    }
    return ""
}
