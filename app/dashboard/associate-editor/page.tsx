"use client"

import { RequireRole } from "@/components/require-role"
import { AssociateEditorDashboard } from "@/components/dashboard/editor/associate-dashboard"

export default function AssociateEditorPage() {
    return (
        <RequireRole roles={["associate_editor", "super-admin"]}>
            <AssociateEditorDashboard />
        </RequireRole>
    )
}
