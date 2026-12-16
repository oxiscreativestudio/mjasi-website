"use client"

import { RequireRole } from "@/components/require-role"
import { useAuth } from "@/contexts/auth-context"
import { ChiefEditorDashboard } from "@/components/dashboard/editor/chief-dashboard"
import { ManagingEditorDashboard } from "@/components/dashboard/editor/managing-dashboard"
import { AssociateEditorDashboard } from "@/components/dashboard/editor/associate-dashboard"

export default function EditorDashboardPage() {
  const { hasRole } = useAuth()

  // Determine which dashboard to show based on specific roles
  // Order matters: More specific or higher privileage first if a user has multiple roles?
  // Actually, usually roles are exclusive or hierarchical.
  // Admin should see Chief view (full oversight).

  if (hasRole("managing_editor")) {
    return (
      <RequireRole roles={["managing_editor", "super-admin"]}>
        <ManagingEditorDashboard />
      </RequireRole>
    )
  }

  if (hasRole("associate_editor")) {
    return (
      <RequireRole roles={["associate_editor", "super-admin"]}>
        <AssociateEditorDashboard />
      </RequireRole>
    )
  }

  // Default to Chief Editor view for 'chief_editor', 'super-admin', or generic 'editor'
  return (
    <RequireRole roles={["chief_editor", "super-admin"]}>
      <ChiefEditorDashboard />
    </RequireRole>
  )
}
