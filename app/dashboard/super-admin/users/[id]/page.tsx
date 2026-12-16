"use client"

import { use, useState } from "react"
import Image from "next/image"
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
import { LoadingSpinner } from "@/components/ui/loading-spinner"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useUser, useAdminDeleteUser, useAdminDeactivateUser, useAdminReactivateUser } from "@/hooks/use-api"
import { ArrowLeft, Mail, User as UserIcon, Shield, Trash2, Edit, ShieldCheck, UserCheck, UserX } from "@/components/ui/icons"
import type { UserRole } from "@/lib/types"
import { mutate } from "swr"

type PageProps = {
  params: Promise<{ id: string }>
}

function formatDate(dateStr?: string | null) {
  if (!dateStr) return "N/A"
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return "N/A"
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

const roleLabel: Record<string, string> = {
  author: "Author",
  reviewer: "Reviewer",
  editor: "Editor",
  "super-admin": "Super Admin",
  admin: "Super Admin",
}

export default function ViewUserPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const { toast } = useToast()

  const { data: user, isLoading, mutate: refreshUser } = useUser(id)
  const { trigger: deleteUser, isMutating: isDeleting } = useAdminDeleteUser(id)
  const { trigger: deactivateUser, isMutating: isDeactivating } = useAdminDeactivateUser(id)
  const { trigger: reactivateUser, isMutating: isReactivating } = useAdminReactivateUser(id)
  const [deactivateOpen, setDeactivateOpen] = useState(false)
  const [reactivateOpen, setReactivateOpen] = useState(false)
  const [deactivationReason, setDeactivationReason] = useState("")

  const handleDeactivate = async () => {
    const reason = deactivationReason.trim()
    if (!reason) {
      toast({
        title: "Deactivation cancelled",
        description: "A deactivation reason is required.",
        variant: "destructive",
      })
      return
    }

    try {
      await deactivateUser({ reason })
      toast({
        title: "User deactivated",
        description: "The account is now inactive and login access has been blocked.",
      })
      setDeactivateOpen(false)
      setDeactivationReason("")
      await refreshUser()
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to deactivate user"
      toast({
        title: "Deactivation failed",
        description: message,
        variant: "destructive",
      })
    }
  }

  const handleReactivate = async () => {
    try {
      await reactivateUser()
      toast({
        title: "User reactivated",
        description: "The account is active again and can log in.",
      })
      setReactivateOpen(false)
      await refreshUser()
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to reactivate user"
      toast({
        title: "Reactivation failed",
        description: message,
        variant: "destructive",
      })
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
      const message = err instanceof Error ? err.message : "Failed to delete user"
      toast({
        title: "Delete failed",
        description: message,
        variant: "destructive",
      })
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
        <div className="space-y-4 py-12 text-center">
          <h2 className="text-xl font-semibold">User not found</h2>
          <Button asChild>
            <Link href="/dashboard/super-admin/users">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Users
            </Link>
          </Button>
        </div>
      </RequireRole>
    )
  }

  const roles = (user.roles as UserRole[] | undefined) ?? []
  const status = user.status ?? (user.is_active === false ? "inactive" : "active")
  const isInactive = (user.is_active ?? true) === false || status.toLowerCase() === "inactive"

  return (
    <RequireRole roles={["super-admin"]}>
      <div className="space-y-6 max-w-3xl">
        <Link
          href="/dashboard/super-admin/users"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Users
        </Link>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden">
                {user.avatar ? (
                  <Image
                    src={user.avatar}
                    alt={user.name}
                    width={56}
                    height={56}
                    unoptimized
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <UserIcon className="h-7 w-7 text-gray-500" />
                )}
              </div>
              <div>
                <CardTitle className="text-xl">{user.name}</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <Mail className="h-3 w-3" />
                  <span>{user.email}</span>
                </CardDescription>
              </div>
            </div>

            <div className="flex flex-col gap-2 items-end">
              <div className="flex flex-wrap gap-2 justify-end">
                {roles.length === 0 ? (
                  <span className="px-2 py-1 text-xs font-medium rounded bg-gray-200 text-gray-700 uppercase">
                    No role
                  </span>
                ) : (
                  roles.map((r) => (
                    <span
                      key={r}
                      className="px-2 py-1 text-xs font-medium rounded bg-indigo-50 text-indigo-700 uppercase"
                    >
                      {roleLabel[r] ?? r}
                    </span>
                  ))
                )}
              </div>
              <span className={`text-xs font-medium capitalize px-2 py-1 rounded-full ${isInactive ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                {isInactive ? "Inactive" : "Active"}
              </span>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div>
                <p className="font-semibold text-foreground mb-1">Metadata</p>
                <p>
                  <span className="font-medium">ID:</span> {user.id}
                </p>
                <p>
                  <span className="font-medium">Created:</span>{" "}
                  {formatDate(user.created_at)}
                </p>
                <p>
                  <span className="font-medium">Last updated:</span>{" "}
                  {formatDate(user.updated_at)}
                </p>
                <p>
                  <span className="font-medium">Last login:</span>{" "}
                  {formatDate(user.last_login_at)}
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">
                  Permissions
                </p>
                <p>
                  <Shield className="inline-block h-3 w-3 mr-1" />
                  Roles determine what this user can do in the system. Use{" "}
                  <span className="font-medium">Manage roles</span> to adjust
                  access.
                </p>
              </div>
            </div>

            {isInactive && (
              <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <p className="font-semibold">Account deactivation</p>
                <p className="mt-1">{user.deactivation_reason || "No deactivation reason recorded."}</p>
                {user.deactivated_at && (
                  <p className="mt-2 text-xs text-red-700">Deactivated on {formatDate(user.deactivated_at)}</p>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href={`/dashboard/super-admin/users/${user.id}/edit`}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit details
                </Link>
              </Button>

              <Button asChild variant="outline">
                <Link href={`/dashboard/super-admin/users/${user.id}/roles`}>
                  <ShieldCheck className="h-4 w-4 mr-2" />
                  Manage roles
                </Link>
              </Button>

              {!isInactive ? (
                <Button
                  type="button"
                  variant="outline"
                  disabled={isDeactivating}
                  onClick={() => {
                    setDeactivationReason("")
                    setDeactivateOpen(true)
                  }}
                >
                  <UserX className="h-4 w-4 mr-2" />
                  {isDeactivating ? "Deactivating..." : "Deactivate"}
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  disabled={isReactivating}
                  onClick={() => setReactivateOpen(true)}
                >
                  <UserCheck className="h-4 w-4 mr-2" />
                  {isReactivating ? "Reactivating..." : "Reactivate"}
                </Button>
              )}

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    type="button"
                    variant="destructive"
                    disabled={isDeleting}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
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
                      Delete User
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={deactivateOpen} onOpenChange={setDeactivateOpen}>
        <DialogContent className="sm:max-w-[520px] border-0 shadow-2xl">
          <DialogHeader className="space-y-4">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: "#fef3c7" }}
            >
              <UserX className="h-6 w-6" style={{ color: "#92400e" }} />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold" style={{ color: "#25215d" }}>
                Deactivate user
              </DialogTitle>
              <DialogDescription className="mt-2 text-base text-slate-600">
                This will block {user.name} from logging in and revoke access to the system until they are reactivated.
              </DialogDescription>
            </div>
          </DialogHeader>

          <div className="space-y-2 pt-2">
            <label className="text-sm font-medium text-slate-700">Reason for deactivation</label>
            <Textarea
              value={deactivationReason}
              onChange={(event) => setDeactivationReason(event.target.value)}
              placeholder="e.g. Inactive account requested by department head"
              rows={4}
              className="resize-none"
            />
          </div>

          <DialogFooter className="pt-4">
            <Button variant="outline" onClick={() => setDeactivateOpen(false)} disabled={isDeactivating}>
              Cancel
            </Button>
            <Button
              onClick={handleDeactivate}
              disabled={isDeactivating || !deactivationReason.trim()}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {isDeactivating ? "Deactivating..." : "Confirm Deactivation"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={reactivateOpen} onOpenChange={setReactivateOpen}>
        <DialogContent className="sm:max-w-[440px] border-0 shadow-2xl">
          <DialogHeader className="space-y-4">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: "#dcfce7" }}
            >
              <UserCheck className="h-6 w-6" style={{ color: "#166534" }} />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold" style={{ color: "#25215d" }}>
                Reactivate user
              </DialogTitle>
              <DialogDescription className="mt-2 text-base text-slate-600">
                Restore access for {user.name} so they can log in and resume their role in the system.
              </DialogDescription>
            </div>
          </DialogHeader>

          <DialogFooter className="pt-4">
            <Button variant="outline" onClick={() => setReactivateOpen(false)} disabled={isReactivating}>
              Cancel
            </Button>
            <Button
              onClick={handleReactivate}
              disabled={isReactivating}
              className="bg-emerald-600 text-white hover:bg-emerald-700"
            >
              {isReactivating ? "Reactivating..." : "Confirm Reactivation"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </RequireRole>
  )
}
