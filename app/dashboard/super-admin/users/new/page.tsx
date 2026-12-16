"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Loader2, AlertCircle } from "@/components/ui/icons"
import { mutate } from "swr"

import { useAdminCreateUser } from "@/hooks/use-api"
import type { ApiError } from "@/lib/api"
import type { UserRole } from "@/lib/types"

const availableRoles: { value: UserRole; label: string }[] = [
  { value: "author", label: "Author" },
  { value: "reviewer", label: "Reviewer" },
  { value: "chief_editor", label: "Chief Editor" },
  { value: "managing_editor", label: "Managing Editor" },
  { value: "associate_editor", label: "Associate Editor" },
  { value: "super-admin", label: "Super Admin" },
]

export default function CreateUserPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { trigger, isMutating } = useAdminCreateUser()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [roles, setRoles] = useState<UserRole[]>(["author"])
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})

  const toggleRole = (role: UserRole) => {
    setRoles((prev) =>
      prev.includes(role)
        ? prev.filter((r) => r !== role)
        : [...prev, role]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !email || !password) {
      setError("Please fill in all required fields.")
      setFieldErrors({})
      return
    }

    if (roles.length === 0) {
      setError("Please select at least one role.")
      setFieldErrors({})
      return
    }

    setError(null)
    setFieldErrors({})

    try {
      await trigger({ name, email, password, roles })

      toast({
        title: "User Created",
        description: "The new user has been created successfully.",
      })

      // Refresh any /users SWR queries
      mutate((key) => typeof key === "string" && key.includes("/users"))

      router.push("/dashboard/super-admin/users")
    } catch (err) {
      const apiError = err as ApiError

      // Generic message
      setError(apiError.message || "Failed to create user")

      // If backend sends validation errors { errors: { field: [msg] } }
      const errorsObj = (apiError as any).errors
      if (errorsObj && typeof errorsObj === "object") {
        setFieldErrors(errorsObj as Record<string, string[]>)
      }
    }
  }

  // Helper to show first error under each field
  const getFieldError = (field: string) =>
    fieldErrors[field]?.[0] ?? ""

  return (
    <RequireRole roles={["super-admin"]}>
      <div className="space-y-6 max-w-lg">
        <Link
          href="/dashboard/super-admin/users"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Users
        </Link>

        <Card>
          <CardHeader>
            <CardTitle>Create New User</CardTitle>
            <CardDescription>
              Add a new user to the system and assign roles.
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

              {/* Name */}
              <div className="space-y-1">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isMutating}
                />
                {getFieldError("name") && (
                  <p className="text-xs text-destructive">
                    {getFieldError("name")}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isMutating}
                />
                {getFieldError("email") && (
                  <p className="text-xs text-destructive">
                    {getFieldError("email")}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1">
                <Label htmlFor="password">Password *</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isMutating}
                />
                {getFieldError("password") && (
                  <p className="text-xs text-destructive">
                    {getFieldError("password")}
                  </p>
                )}
              </div>

              {/* Roles */}
              <div className="space-y-2">
                <Label>Roles *</Label>
                <p className="text-xs text-muted-foreground">
                  Assign at least one role. Roles control what this user can do in the system.
                </p>
                <div className="space-y-2">
                  {availableRoles.map((role) => (
                    <div
                      key={role.value}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={role.value}
                        checked={roles.includes(role.value)}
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
                {getFieldError("roles") && (
                  <p className="text-xs text-destructive">
                    {getFieldError("roles")}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isMutating}
              >
                {isMutating && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Create User
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
