"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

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
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useToast } from "@/hooks/use-toast"
import { useUser, useAdminUpdateUser, useAdminDeleteUser } from "@/hooks/use-api"
import { ArrowLeft, Loader2, AlertCircle, Trash2 } from "@/components/ui/icons"
import { mutate } from "swr"
import type { ApiError } from "@/lib/api"

type PageProps = {
  params: Promise<{ id: string }>
}

export default function EditUserPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const { toast } = useToast()

  const { data: user, isLoading } = useUser(id)
  const { trigger: updateUser, isMutating: isUpdating } = useAdminUpdateUser(id)
  const { trigger: deleteUser, isMutating: isDeleting } = useAdminDeleteUser(id)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      setName(user.name ?? "")
      setEmail(user.email ?? "")
    }
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !email) {
      setError("Please fill in all required fields")
      return
    }

    setError(null)

    try {
      await updateUser({ name, email })
      toast({
        title: "User Updated",
        description: "The user has been updated successfully.",
      })
      mutate((key) => typeof key === "string" && key.includes("/users"))
      router.push(`/dashboard/super-admin/users/${id}`)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || "Failed to update user")
    }
  }

  const handleDelete = async () => {
    try {
      await deleteUser()
      toast({
        title: "User Deleted",
        description: "The user has been deleted successfully.",
      })
      mutate((key) => typeof key === "string" && key.includes("/users"))
      router.push("/dashboard/super-admin/users")
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || "Failed to delete user")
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
            <CardTitle>Edit User</CardTitle>
            <CardDescription>Update user information</CardDescription>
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
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isUpdating}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isUpdating}
                />
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="flex-1" disabled={isUpdating}>
                  {isUpdating && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Save Changes
                </Button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      type="button"
                      variant="destructive"
                      disabled={isDeleting}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete User</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to delete this user? This action
                        cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleDelete}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
