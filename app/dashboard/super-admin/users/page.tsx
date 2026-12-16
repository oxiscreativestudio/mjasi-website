"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"

import { RequireRole } from "@/components/require-role"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useAdminUsers, useAdminDeleteUser } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Users,
  Search,
  Filter,
  Plus,
  Mail,
  User,
  Shield,
  FileText,
  Eye,
  MoreVertical,
  Download,
  RefreshCw,
  CheckCircle,
  XCircle,
  Calendar,
  Edit,
  ShieldCheck,
  Trash2,
} from "@/components/ui/icons"
import { useToast } from "@/hooks/use-toast"

const roleOptions = [
  { value: "all", label: "All Roles", icon: Users, color: "#6b7280" },
  { value: "author", label: "Author", icon: User, color: "#1782c5" },
  { value: "reviewer", label: "Reviewer", icon: FileText, color: "#edd899" },
  { value: "chief_editor", label: "Editor", icon: FileText, color: "#25215d" },
  { value: "managing_editor", label: "Editor", icon: FileText, color: "#25215d" },
  { value: "associate_editor", label: "Editor", icon: FileText, color: "#25215d" },
  { value: "super-admin", label: "Super Admin", icon: Shield, color: "#1782c5" },
]

const statusOptions = [
  { value: "all", label: "All Status" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "pending", label: "Pending" },
]

// Small helper to format a date string nicely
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

// Colors for roles
const getRoleBadgeColor = (role: string) => {
  switch (role) {
    case "super-admin":
      return { bg: "#25215d", text: "white" }
    case "chief_editor":
      return { bg: "#1782c5", text: "white" }
    case "managing_editor":
      return { bg: "#edd899", text: "#25215d" }
    case "associate_editor":
      return { bg: "#085381ff", text: "white" }
    case "reviewer":
      return { bg: "#707070ff", text: "white" }
    case "author":
      return { bg: "#1782c5", text: "white" }
    default:
      return { bg: "#6b7280", text: "white" }
  }
}

const getStatusIcon = (status?: string) => {
  switch (status) {
    case "active":
      return <CheckCircle className="h-3 w-3 text-green-600" />
    case "inactive":
      return <XCircle className="h-3 w-3 text-red-600" />
    case "pending":
      return <Calendar className="h-3 w-3 text-yellow-600" />
    default:
      return null
  }
}

// Actions dropdown for each user row
type UserRowActionsProps = {
  user: any
  onChanged?: () => void
}

function UserRowActions({ user, onChanged }: UserRowActionsProps) {
  const router = useRouter()
  const { toast } = useToast()
  const { trigger: deleteUser, isMutating: deleting } = useAdminDeleteUser(
    user.id
  )

  const handleView = () => {
    router.push(`/dashboard/super-admin/users/${user.id}`)
  }

  const handleEdit = () => {
    router.push(`/dashboard/super-admin/users/${user.id}/edit`)
  }

  const handleManageRoles = () => {
    router.push(`/dashboard/super-admin/users/${user.id}/roles`)
  }

  const handleDelete = async () => {
    const confirmed = confirm(
      `Are you sure you want to delete "${user.name}"?\nThis action cannot be undone.`
    )
    if (!confirmed) return

    try {
      await deleteUser()
      toast({
        title: "User deleted",
        description: `${user.name} has been removed.`,
      })
      onChanged?.()
    } catch (err) {
      toast({
        title: "Delete failed",
        description: "Could not delete this user.",
        variant: "destructive",
      })
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="border-gray-300 hover:border-gray-400"
          disabled={deleting}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52 bg-gray-50">
        <DropdownMenuLabel>User Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleView}>
          <Eye className="mr-2 h-4 w-4" />
          <span>View profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleEdit}>
          <Edit className="mr-2 h-4 w-4" />
          <span>Edit user</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleManageRoles}>
          <ShieldCheck className="mr-2 h-4 w-4" />
          <span>Manage roles</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleDelete}
          className="text-red-600 focus:text-red-600"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          <span>{deleting ? "Deleting..." : "Delete user"}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default function AdminUsersPage() {
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [page, setPage] = useState(1)

  const {
    data: users,
    isLoading,
    error,
    mutate: refreshUsers,
  } = useAdminUsers({
    role: roleFilter === "all" ? undefined : roleFilter,
    status: statusFilter === "all" ? undefined : statusFilter,
    q: search || undefined,
    page,
    per_page: 20,
  })

  const userList = users?.data ?? []
  const meta = users?.meta

  // Derived stats all from DB data
  const { totalUsers, activeCount, pendingCount, todayCount } = useMemo(() => {
    const total = meta?.total ?? 0

    let active = 0
    let pending = 0
    let today = 0

    const todayDate = new Date().toDateString()

    userList.forEach((u: any) => {
      const status = (u.status as string | undefined)?.toLowerCase()

      if (status === "active") active += 1
      else if (status === "pending") pending += 1

      const createdAt = u.created_at ? new Date(u.created_at) : null
      if (createdAt && createdAt.toDateString() === todayDate) {
        today += 1
      }
    })

    return {
      totalUsers: total,
      activeCount: active,
      pendingCount: pending,
      todayCount: today,
    }
  }, [meta, userList])

  const filteredUsers = useMemo(() => {
    if (!statusFilter || statusFilter === "all") return userList
    return userList.filter(
      (u: any) =>
        (u.status as string | undefined)?.toLowerCase() === statusFilter
    )
  }, [userList, statusFilter])

  return (
    <RequireRole roles={["super-admin"]}>
      <div className="space-y-8">
        {/* Header */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center border border-mubas-process-blue bg-mubas-process-blue">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: "#25215d" }}>
                  User Management
                </h1>
                <p className="text-gray-600">
                  Manage system users, roles, and permissions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="border-gray-200 hover:bg-gray-50"
                onClick={() => refreshUsers()}
                disabled={isLoading}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button asChild className="font-bold tracking-wide border">
                <Link href="/dashboard/super-admin/users/new">
                  <Plus className="mr-2 h-5 w-5" />
                  Add User
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border border-white bg-white">
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Total Users
                  </div>
                  <div
                    className="text-3xl font-bold mt-2"
                    style={{ color: "#25215d" }}
                  >
                    {totalUsers}
                  </div>
                </div>
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ backgroundColor: "#25215d" }}
                >
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-white bg-white">
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Active Users
                  </div>
                  <div
                    className="text-3xl font-bold mt-2"
                    style={{ color: "#1782c5" }}
                  >
                    {activeCount}
                  </div>
                </div>
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ backgroundColor: "#1782c5" }}
                >
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-white bg-white">
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Pending
                  </div>
                  <div
                    className="text-3xl font-bold mt-2"
                    style={{ color: "#edd899" }}
                  >
                    {pendingCount}
                  </div>
                </div>
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ backgroundColor: "#edd899", color: "#25215d" }}
                >
                  <Calendar className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-white bg-white">
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    New Today
                  </div>
                  <div
                    className="text-3xl font-bold mt-2"
                    style={{ color: "#1782c5" }}
                  >
                    {todayCount}
                  </div>
                </div>
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ backgroundColor: "#1782c5" }}
                >
                  <User className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters & Controls */}
        <Card className="bg-white border border-gray-50">
          <CardHeader className="border-b border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle
                  className="text-lg font-bold"
                  style={{ color: "#25215d" }}
                >
                  User Directory
                </CardTitle>
                <CardDescription>
                  {meta
                    ? `${meta.total} users found • Page ${meta.current_page} of ${meta.last_page}`
                    : "Loading user directory..."}
                </CardDescription>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-200 hover:bg-gray-50"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            {/* Search & Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
              <div className="lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      setPage(1)
                    }}
                    className="pl-12 py-3 border border-gray-300"
                  />
                </div>
              </div>

              <div>
                <Select
                  value={roleFilter}
                  onValueChange={(value) => {
                    setRoleFilter(value)
                    setPage(1)
                  }}
                >
                  <SelectTrigger className="w-full border border-gray-300">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-500" />
                      <SelectValue placeholder="Filter by role" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {roleOptions.map((option) => {
                      const Icon = option.icon
                      return (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex items-center gap-2">
                            <div
                              className="w-4 h-4 flex items-center justify-center"
                              style={{ backgroundColor: option.color }}
                            >
                              <Icon className="h-3 w-3 text-white" />
                            </div>
                            {option.label}
                          </div>
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Select
                  value={statusFilter}
                  onValueChange={(value) => {
                    setStatusFilter(value)
                    setPage(1)
                  }}
                >
                  <SelectTrigger className="w-full border border-gray-300">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-500" />
                      <SelectValue placeholder="Filter by status" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Users Table */}
            {isLoading ? (
              <div className="flex justify-center py-16">
                <div className="text-center">
                  <LoadingSpinner className="mx-auto mb-4" />
                  <p className="text-gray-500">Loading users...</p>
                </div>
              </div>
            ) : error ? (
              <div className="text-center py-16 border border-gray-200">
                <p className="text-red-600 mb-2">Failed to load users.</p>
                <Button
                  variant="outline"
                  className="border-gray-300"
                  onClick={() => refreshUsers()}
                >
                  Try again
                </Button>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="text-center py-16 border border-gray-200">
                <Users className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No users found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search or filters
                </p>
                <Button
                  variant="outline"
                  className="border-gray-300"
                  onClick={() => {
                    setSearch("")
                    setRoleFilter("all")
                    setStatusFilter("all")
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className="border border-gray-200">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 bg-gray-50">
                  <div className="col-span-4 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    User
                  </div>
                  <div className="col-span-3 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Role & Status
                  </div>
                  <div className="col-span-3 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Last Active
                  </div>
                  <div className="col-span-2 font-medium text-sm text-gray-700 uppercase tracking-wide">
                    Actions
                  </div>
                </div>

                {/* Users List */}
                <div className="divide-y divide-gray-100">
                  {filteredUsers.map((user: any) => {
                    const roles: string[] = user.roles ?? []
                    const status: string = user.status ?? "active"
                    const lastActive =
                      user.last_login_at ??
                      user.updated_at ??
                      user.created_at ??
                      null

                    return (
                      <div
                        key={user.id}
                        className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-50 transition-colors"
                      >
                        {/* User info */}
                        <div className="col-span-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 border border-gray-300 overflow-hidden bg-gray-100 flex items-center justify-center">
                              {user.avatar ? (
                                <Image
                                  src={user.avatar}
                                  alt={user.name}
                                  width={40}
                                  height={40}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <User className="h-5 w-5 text-gray-500" />
                              )}
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">
                                {user.name}
                              </h4>
                              <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Mail className="h-3 w-3" />
                                <span>{user.email}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Roles + status */}
                        <div className="col-span-3">
                          <div className="flex flex-wrap gap-2 mb-2">
                            {roles.length === 0 ? (
                              <span className="px-2 py-1 text-xs font-medium tracking-wide uppercase bg-gray-200 text-gray-700">
                                No role
                              </span>
                            ) : (
                              roles.map((role) => {
                                const colors = getRoleBadgeColor(role)
                                return (
                                  <span
                                    key={role}
                                    className="px-2 py-1 text-xs font-medium tracking-wide uppercase"
                                    style={{
                                      backgroundColor: colors.bg,
                                      color: colors.text,
                                    }}
                                  >
                                    {role}
                                  </span>
                                )
                              })
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-sm">
                            {getStatusIcon(status)}
                            <span className="capitalize text-gray-600">
                              {status}
                            </span>
                          </div>
                        </div>

                        {/* Last active */}
                        <div className="col-span-3">
                          <div className="text-sm text-gray-600">
                            {formatDate(lastActive)}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="col-span-2">
                          <div className="flex items-center gap-2">
                            <Link href={`/dashboard/super-admin/users/${user.id}`}>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-gray-300 hover:border-gray-400"
                              >
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </Button>
                            </Link>

                            <UserRowActions
                              user={user}
                              onChanged={() => refreshUsers()}
                            />
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-8 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  Showing{" "}
                  {(meta.current_page - 1) * meta.per_page + 1} to{" "}
                  {Math.min(meta.current_page * meta.per_page, meta.total)} of{" "}
                  {meta.total} users
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(page - 1)}
                    disabled={page <= 1}
                    className="border-gray-300 disabled:opacity-50"
                  >
                    Previous
                  </Button>

                  <div className="flex items-center gap-1">
                    {Array.from(
                      { length: Math.min(5, meta.last_page) },
                      (_, i) => {
                        let pageNum
                        if (meta.last_page <= 5) {
                          pageNum = i + 1
                        } else if (page <= 3) {
                          pageNum = i + 1
                        } else if (page >= meta.last_page - 2) {
                          pageNum = meta.last_page - 4 + i
                        } else {
                          pageNum = page - 2 + i
                        }

                        return (
                          <Button
                            key={pageNum}
                            variant={page === pageNum ? "default" : "outline"}
                            size="sm"
                            onClick={() => setPage(pageNum)}
                            className={
                              page === pageNum
                                ? "border"
                                : "border-gray-300"
                            }
                            style={
                              page === pageNum
                                ? {
                                  backgroundColor: "#25215d",
                                  borderColor: "#25215d",
                                }
                                : {}
                            }
                          >
                            {pageNum}
                          </Button>
                        )
                      }
                    )}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(page + 1)}
                    disabled={page >= meta.last_page}
                    className="border-gray-300 disabled:opacity-50"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
