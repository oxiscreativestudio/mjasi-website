"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { normalizeRoleName, roleDisplayName, roleToDashboardPath } from "@/lib/role-utils"

interface RequireRoleProps {
  roles: string[]
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function RequireRole({ roles, children, fallback }: RequireRoleProps) {
  const { user, isLoading, hasRole } = useAuth()
  const router = useRouter()
  const normalize = (r: string) => normalizeRoleName(r)

  const displayName = (role: string) => roleDisplayName(role)
  const roleToPath = (role: string) => roleToDashboardPath(role)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login")
    }
  }, [isLoading, user, router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  if (!hasRole(roles)) {
    if (fallback) {
      return <>{fallback}</>
    }
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Access Denied</h2>
        <p className="text-muted-foreground">You do not have permission to access this page.</p>
      </div>
    )
  }

  // Enforce activeRole: user must have the required role AND it must be the currently active role
  if (typeof window !== 'undefined') {
    const activeRole = window.localStorage.getItem('activeRole')
    if (!activeRole || !roles.map((r) => normalize(r)).includes(normalize(activeRole))) {
      const allowed = roles
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Permission Denied</h2>
          <p className="text-muted-foreground mb-4">Your active role does not allow access to this page. Switch to one of the roles below to continue.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            {allowed.map((r) => (
              <Button
                key={r}
                onClick={() => {
                  window.localStorage.setItem('activeRole', r)
                  router.push(roleToPath(r))
                }}
                variant="outline"
              >
                Switch to {displayName(r)}
              </Button>
            ))}
          </div>
        </div>
      )
    }
  }

  return <>{children}</>
}
