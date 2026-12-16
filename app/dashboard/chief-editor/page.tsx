"use client"

import { RequireRole } from "@/components/require-role"
import { ChiefEditorDashboard } from "@/components/dashboard/editor/chief-dashboard"

export default function ChiefEditorPage() {
    return (
        <RequireRole roles={["chief_editor", "super-admin"]}>
            <ChiefEditorDashboard />
        </RequireRole>
    )
}
