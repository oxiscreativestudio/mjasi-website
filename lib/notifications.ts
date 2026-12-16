import type { Notification } from "@/lib/types"

export function normalizeNotificationData(notification: Notification | null | undefined) {
    const payload = notification?.data ?? {}

    const review =
        (payload.review as Notification["data"]["review"] | undefined) ??
        (payload.review_id
            ? {
                id: payload.review_id,
                status: payload.status ?? payload.invitation_status ?? null,
                invitation_status: payload.invitation_status ?? payload.status ?? null,
                due_at: payload.due_at ?? null,
                assigned_at: payload.assigned_at ?? null,
                reviewer_name: payload.reviewer_name ?? null,
            }
            : null)

    const manuscript =
        (payload.manuscript as Notification["data"]["manuscript"] | undefined) ??
        (payload.manuscript_id
            ? {
                id: payload.manuscript_id,
                title: payload.manuscript_title ?? payload.title ?? "Untitled Manuscript",
            }
            : null)

    const assignedBy: { id?: number | string | null; name?: string; email?: string } =
        typeof payload.assigned_by === "object" && payload.assigned_by !== null
            ? (payload.assigned_by as { id?: number | string; name?: string; email?: string })
            : {
                id: typeof payload.assigned_by_id === "number" || typeof payload.assigned_by_id === "string"
                    ? payload.assigned_by_id
                    : null,
                name: typeof payload.assigned_by === "string" ? payload.assigned_by : "Editor",
                email: typeof payload.assigned_by_email === "string" ? payload.assigned_by_email : "",
            }

    const reviewerName = (typeof payload.reviewer_name === "string" ? payload.reviewer_name : review?.reviewer_name) ?? "Reviewer"
    const manuscriptTitle = manuscript?.title ?? (typeof payload.manuscript_title === "string" ? payload.manuscript_title : "Manuscript")
    const reviewStatus =
        (typeof review?.invitation_status === "string" ? review.invitation_status : undefined) ??
        (typeof review?.status === "string" ? review.status : undefined) ??
        (typeof payload.invitation_status === "string" ? payload.invitation_status : undefined) ??
        (typeof payload.status === "string" ? payload.status : undefined) ??
        "invited"
    const dueAt = typeof review?.due_at === "string" ? review.due_at : typeof payload.due_at === "string" ? payload.due_at : null

    return {
        payload,
        review,
        manuscript,
        assignedBy,
        reviewerName,
        manuscriptTitle,
        reviewStatus,
        dueAt,
    }
}

export function isReviewAssignmentNotification(notification: Notification | null | undefined) {
    const type = notification?.type || ""
    const payload = notification?.data ?? {}

    return Boolean(
        payload.review ||
        payload.review_id ||
        payload.manuscript ||
        payload.manuscript_id ||
        type.includes("ReviewAssigned") ||
        type.includes("ReviewAssignment")
    )
}

export function getReviewAssignmentLinks(notification: Notification | null | undefined, userRoles: string[] = []) {
    const { review, manuscript } = normalizeNotificationData(notification)

    const activeRole =
        typeof window !== "undefined" ? window.localStorage.getItem("activeRole") : null

    const fallbackRole = userRoles.find((role) => role && role !== "author") || "reviewer"
    const selectedRole = activeRole || fallbackRole

    const roleMap: Record<string, string> = {
        "super-admin": "super-admin",
        admin: "super-admin",
        chief_editor: "chief-editor",
        chiefeditor: "chief-editor",
        editor: "editor",
        managing_editor: "managing-editor",
        managingeditor: "managing-editor",
        associate_editor: "associate-editor",
        associateeditor: "associate-editor",
        reviewer: "reviewer",
        author: "author",
    }

    const mappedRole = roleMap[selectedRole] || "reviewer"

    return {
        review: review?.id ? `/dashboard/${mappedRole}/reviews/${review.id}` : null,
        manuscript: manuscript?.id ? `/dashboard/${mappedRole}/manuscripts/${manuscript.id}` : null,
    }
}
