"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"

import { RequireRole } from "@/components/require-role"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useToast } from "@/hooks/use-toast"
import { useUser, useAssignUserRoles } from "@/hooks/use-api"
import { ArrowLeft, Loader2, AlertCircle, Shield } from "@/components/ui/icons"
import type { ApiError } from "@/lib/api"
import type { UserRole } from "@/lib/types"
import { mutate } from "swr"

type PageProps = {
  params: Promise<{ id: string }>
}

const availableRoles: { value: UserRole; label: string }[] = [
  { value: "author", label: "Author" },
  { value: "reviewer", label: "Reviewer" },
  { value: "editor", label: "Editor" },
  { value: "super-admin", label: "Super Admin" },
]

export default function ManageUserRolesPage({ params }: PageProps) {
  const { id } = use(params)
  const { toast } = useToast()

  const { data: user, isLoading } = useUser(id)
  const { trigger: assignRoles, isMutating } = useAssignUserRoles(id)

  const [roles, setRoles] = useState<UserRole[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      setRoles((user.roles as UserRole[] | undefined) ?? [])
    }
  }, [user])

  const toggleRole = (role: UserRole) => {
    setRoles((prev) => {
      const current = prev ?? []
      return current.includes(role)
        ? current.filter((r) => r !== role)
        : [...current, role]
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!roles || roles.length === 0) {
      setError("Please select at least one role")
      return
    }

    setError(null)

    try {
      await assignRoles(roles)
      toast({
        title: "Roles Updated",
        description: "User roles have been updated successfully.",
      })
      mutate((key) => typeof key === "string" && key.includes("/users"))
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || "Failed to update roles")
    }
  }

  if (isLoading) {
    return (
      <RequireRole roles={["super-admin"]}>
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </RequireRole>
    )
  }

  if (!user) {
    return (
      <RequireRole roles={["super-admin"]}>
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold">User not found</h2>
          <Button asChild className="mt-4">
            <Link href="/dashboard/super-admin/users">Back to Users</Link>
          </Button>
        </div>
      </RequireRole>
    )
  }

  return (
    <RequireRole roles={["super-admin"]}>
      <div className="space-y-6 max-w-lg">
        <Link
          href={`/dashboard/super-admin/users/${id}`}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to User
        </Link>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Manage Roles
            </CardTitle>
            <CardDescription>
              Adjust system roles for <span className="font-medium">{user.name}</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label>Roles *</Label>
                <p className="text-xs text-muted-foreground mb-2">
                  Assign at least one role. Roles control what this user can do in
                  the system.
                </p>
                <div className="space-y-2">
                  {availableRoles.map((role) => (
                    <div key={role.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={role.value}
                        checked={roles?.includes(role.value) ?? false}
                        onCheckedChange={() => toggleRole(role.value)}
                        disabled={isMutating}
                      />
                      <Label
                        htmlFor={role.value}
                        className="font-normal cursor-pointer"
                      >
                        {role.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  asChild
                  disabled={isMutating}
                >
                  <Link href={`/dashboard/super-admin/users/${id}`}>
                    Cancel
                  </Link>
                </Button>
                <Button type="submit" disabled={isMutating}>
                  {isMutating && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Save Roles
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
