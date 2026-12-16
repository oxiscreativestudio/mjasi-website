"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { PageLoader } from "@/components/ui/loading-spinner"

export default function DashboardPage() {
  const { user, isLoading, hasRole } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      // Redirect to the appropriate dashboard based on role priority
      if (hasRole("super-admin")) {
        router.replace("/dashboard/super-admin")
      } else if (hasRole("reviewer")) {
        router.replace("/dashboard/reviewer")
      } else if (hasRole("chief_editor")) {
        router.replace("/dashboard/chief-editor")
      } else if (hasRole("associate_editor")) {
        router.replace("/dashboard/associate-editor")
      } else if (hasRole("managing_editor")) {
        router.replace("/dashboard/managing-editor")
      } else {
        router.replace("/dashboard/author")
      }
    }
  }, [user, isLoading, hasRole, router])

  return <PageLoader />
}
