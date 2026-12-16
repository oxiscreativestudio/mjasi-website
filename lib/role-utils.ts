export const ROLE_DISPLAY: Record<string, string> = {
    "super-admin": "Super Admin",
    chief_editor: "Chief Editor",
    managing_editor: "Managing Editor",
    associate_editor: "Associate Editor",
    author: "Author",
    reviewer: "Reviewer",
    editorial_board: "Editorial Board",
}

const ROLE_ALIASES: Record<string, string> = {
    "super admin": "super-admin",
    "super_admin": "super-admin",
    "super-admin": "super-admin",
    admin: "super-admin",
    "chief editor": "chief_editor",
    "chief-editor": "chief_editor",
    "chief_editor": "chief_editor",
    "managing editor": "managing_editor",
    "managing-editor": "managing_editor",
    "managing_editor": "managing_editor",
    "associate editor": "associate_editor",
    "associate-editor": "associate_editor",
    "associate_editor": "associate_editor",
    "author": "author",
    "reviewer": "reviewer",
    "editorial board": "editorial_board",
    "editorial-board": "editorial_board",
    "editorial_board": "editorial_board",
    "editor": "associate_editor",
    "editors": "associate_editor",
    "managing_director": "managing_editor",
}

export function normalizeRoleName(role: string | null | undefined): string {
    if (!role) return ""

    const raw = role.toString().trim().toLowerCase()
    const normalized = raw
        .replace(/[-\s]+/g, "_")
        .replace(/[^a-z0-9_]/g, "_")
        .replace(/_+/g, "_")
        .replace(/^_+|_+$/g, "")

    if (ROLE_ALIASES[raw]) return ROLE_ALIASES[raw]
    if (ROLE_ALIASES[normalized]) return ROLE_ALIASES[normalized]

    return normalized
}

export function rolesIncludeRole(
    roles: Array<string | null | undefined> | undefined,
    targetRole: string | null | undefined
): boolean {
    const normalizedTarget = normalizeRoleName(targetRole)
    if (!normalizedTarget) return false

    return (roles ?? []).some((role) => normalizeRoleName(role) === normalizedTarget)
}

export function roleDisplayName(role: string | null | undefined): string {
    const normalized = normalizeRoleName(role)
    return ROLE_DISPLAY[normalized] || (normalized ? normalized.replace(/[_-]+/g, " ").replace(/\b\w/g, (char) => char.toUpperCase()) : "Role")
}

export function boardMemberRoleLabel(position: string | null | undefined, section: string): string {
    if (position?.trim()) return position.trim()

    switch (section.trim().toLowerCase().replace(/[\s-]+/g, "_")) {
        case "editors":
            return "Editor"
        case "editorial_board":
            return "Editorial Board Member"
        default:
            return "Editorial Team Member"
    }
}

export function activeRoleHeaderValue(role: string | null | undefined): string {
    const normalized = normalizeRoleName(role)
    return normalized ? normalized.replace(/-/g, "_") : ""
}

export function roleToDashboardPath(role: string | null | undefined): string {
    const normalized = normalizeRoleName(role)

    switch (normalized) {
        case "super-admin":
            return "/dashboard/super-admin"
        case "chief_editor":
            return "/dashboard/chief-editor"
        case "managing_editor":
            return "/dashboard/managing-editor"
        case "associate_editor":
            return "/dashboard/associate-editor"
        case "reviewer":
            return "/dashboard/reviewer"
        case "author":
        default:
            return "/dashboard/author"
    }
}
