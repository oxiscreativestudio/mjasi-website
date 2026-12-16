"use client"

import { RequireRole } from "@/components/require-role"
import { ManagingEditorDashboard } from "@/components/dashboard/editor/managing-dashboard"

export default function ManagingEditorPage() {
    return (
        <RequireRole roles={["managing_editor", "super-admin"]}>
            <ManagingEditorDashboard />
        </RequireRole>
    )
}
