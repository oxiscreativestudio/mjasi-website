"use client"

import { useMemo, useState } from "react"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
    Users,
    UserPlus,
    Search,
    MoreVertical,
    Mail,
    Filter,
    Edit,
    Trash
} from "@/components/ui/icons"
import { Input } from "@/components/ui/input"
import { useUsers } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Badge } from "@/components/ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { User } from "@/lib/types"
import { InviteUserDialog } from "@/components/dashboard/users/invite-user-dialog"
import { EditUserDialog } from "@/components/dashboard/users/edit-user-dialog"
import { toast } from "sonner"
import { api } from "@/lib/api"

export default function ChiefEditorUsersPage() {
    const [search, setSearch] = useState("")
    const [roleFilter, setRoleFilter] = useState("all")
    const [page, setPage] = useState(1)

    // Dialog states
    const [inviteDialogOpen, setInviteDialogOpen] = useState(false)
    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [selectedUser, setSelectedUser] = useState<User | null>(null)
    const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false)
    const [reactivateDialogOpen, setReactivateDialogOpen] = useState(false)
    const [selectedActionUser, setSelectedActionUser] = useState<User | null>(null)
    const [deactivationReason, setDeactivationReason] = useState("")

    // Fetch users
    const { data, isLoading, mutate } = useUsers({
        q: search || undefined,
        role: roleFilter === "all" ? undefined : roleFilter,
        page,
    })

    const meta = data?.meta
    const allUsers = useMemo(() => ((data?.data as User[]) ?? []), [data?.data])

    // Client-side filtering to ensure super-admins are NEVER shown or editable
    const filteredUsers = useMemo(() => {
        return allUsers.filter(user =>
            !user.roles.includes('super-admin')
        )
    }, [allUsers])

    const getRoleBadgeColor = (roles: string[]) => {
        if (roles.includes('chief_editor')) return "bg-purple-100 text-purple-800 border-purple-200"
        if (roles.includes('managing_editor')) return "bg-blue-100 text-blue-800 border-blue-200"
        if (roles.includes('editor')) return "bg-indigo-100 text-indigo-800 border-indigo-200"
        if (roles.includes('reviewer')) return "bg-yellow-100 text-yellow-800 border-yellow-200"
        return "bg-gray-100 text-gray-800 border-gray-200"
    }

    const handleDeactivateUser = async (user: User) => {
        const reason = deactivationReason.trim()
        if (!reason) {
            toast.error("Deactivation reason is required.")
            return
        }

        try {
            await api.post(`/users/${user.id}/deactivate`, { reason })
            toast.success("User deactivated successfully")
            setDeactivateDialogOpen(false)
            setDeactivationReason("")
            setSelectedActionUser(null)
            mutate()
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Failed to deactivate user"
            toast.error(message)
        }
    }

    const handleReactivateUser = async (user: User) => {
        try {
            await api.post(`/users/${user.id}/reactivate`, {})
            toast.success("User reactivated successfully")
            setReactivateDialogOpen(false)
            setSelectedActionUser(null)
            mutate()
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Failed to reactivate user"
            toast.error(message)
        }
    }

    return (
        <RequireRole roles={["chief_editor"]}>
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 flex items-center justify-center border border-mubas-process-blue bg-mubas-process-blue rounded-none">
                                <Users className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-mubas-dark-blue">
                                    User Management
                                </h1>
                                <p className="text-gray-600">
                                    Manage editors, reviewers, and authors.
                                </p>
                            </div>
                        </div>
                        <Button
                            className="rounded-none bg-mubas-process-blue text-white hover:bg-mubas-process-blue/90"
                            onClick={() => setInviteDialogOpen(true)}
                        >
                            <UserPlus className="h-4 w-4 mr-2" />
                            Invite User
                        </Button>
                    </div>
                </div>

                <Card className="rounded-none border-gray-200">
                    <CardHeader className="border-b border-gray-100">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg font-bold text-mubas-dark-blue">System Users</CardTitle>
                            <div className="text-sm text-gray-500">
                                {meta ? `${meta.total} users found` : 'Loading...'}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                        {/* Filters */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input
                                    placeholder="Search by name or email..."
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value)
                                        setPage(1)
                                    }}
                                    className="pl-9 mr-2"
                                />
                            </div>
                            <Select value={roleFilter} onValueChange={(val) => {
                                setRoleFilter(val)
                                setPage(1)
                            }}>
                                <SelectTrigger className="w-[200px]">
                                    <div className="flex items-center gap-2">
                                        <Filter className="h-4 w-4 text-gray-400" />
                                        <SelectValue placeholder="Filter by Role" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Roles</SelectItem>
                                    <SelectItem value="chief_editor">Chief Editors</SelectItem>
                                    <SelectItem value="managing_editor">Managing Editors</SelectItem>
                                    <SelectItem value="associate_editor">Associate Editors</SelectItem>
                                    <SelectItem value="editor">Editors</SelectItem>
                                    <SelectItem value="reviewer">Reviewers</SelectItem>
                                    <SelectItem value="author">Authors</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* List */}
                        {isLoading ? (
                            <div className="flex justify-center py-12">
                                <LoadingSpinner />
                            </div>
                        ) : filteredUsers.length === 0 ? (
                            <div className="text-center py-12 border border-dashed rounded-lg">
                                <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                                <h3 className="text-lg font-medium text-gray-900">No users found</h3>
                                <p className="text-gray-500">Try adjusting your search or filters</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredUsers.map((user) => (
                                    <div
                                        key={user.id}
                                        className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg hover:border-mubas-process-blue/30 transition-all hover:bg-mubas-process-blue/5"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-900">{user.name}</h4>
                                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                                    <Mail className="h-3 w-3" />
                                                    {user.email}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-6">
                                            <div className="flex flex-wrap gap-1 justify-end max-w-[200px]">
                                                {user.roles.map((role) => (
                                                    <Badge
                                                        key={role}
                                                        variant="outline"
                                                        className={`capitalize ${getRoleBadgeColor(user.roles)}`}
                                                    >
                                                        {role.replace('_', ' ')}
                                                    </Badge>
                                                ))}
                                            </div>

                                            <Badge variant={user.is_active === false || user.status === "inactive" ? "destructive" : "secondary"} className="capitalize">
                                                {user.is_active === false || user.status === "inactive" ? "Inactive" : "Active"}
                                            </Badge>

                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem onClick={() => {
                                                        setSelectedUser(user)
                                                        setEditDialogOpen(true)
                                                    }}>
                                                        <Edit className="h-4 w-4 mr-2" />
                                                        Edit User & Roles
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    {user.is_active === false || user.status === "inactive" ? (
                                                        <DropdownMenuItem onClick={() => {
                                                            setSelectedActionUser(user)
                                                            setReactivateDialogOpen(true)
                                                        }}>
                                                            <UserPlus className="h-4 w-4 mr-2" />
                                                            Reactivate User
                                                        </DropdownMenuItem>
                                                    ) : (
                                                        <DropdownMenuItem
                                                            className="text-red-600"
                                                            onClick={() => {
                                                                setSelectedActionUser(user)
                                                                setDeactivationReason("")
                                                                setDeactivateDialogOpen(true)
                                                            }}
                                                        >
                                                            <Trash className="h-4 w-4 mr-2" />
                                                            Deactivate User
                                                        </DropdownMenuItem>
                                                    )}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {meta && meta.last_page > 1 && (
                            <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-6">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={page <= 1}
                                >
                                    Previous
                                </Button>
                                <span className="text-sm text-gray-600 font-medium">
                                    Page {meta.current_page} of {meta.last_page}
                                </span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(p => Math.min(meta.last_page, p + 1))}
                                    disabled={page >= meta.last_page}
                                >
                                    Next
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <InviteUserDialog
                open={inviteDialogOpen}
                onOpenChange={setInviteDialogOpen}
                onSuccess={() => mutate()}
            />

            <EditUserDialog
                user={selectedUser}
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                onSuccess={() => mutate()}
            />

            <Dialog open={deactivateDialogOpen} onOpenChange={(open) => {
                setDeactivateDialogOpen(open)
                if (!open) {
                    setSelectedActionUser(null)
                    setDeactivationReason("")
                }
            }}>
                <DialogContent className="sm:max-w-[520px] border-0 shadow-2xl">
                    <DialogHeader className="space-y-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: "#fef3c7" }}>
                            <Trash className="h-6 w-6" style={{ color: "#92400e" }} />
                        </div>
                        <div>
                            <DialogTitle className="text-2xl font-bold" style={{ color: "#25215d" }}>
                                Deactivate user
                            </DialogTitle>
                            <DialogDescription className="mt-2 text-base text-slate-600">
                                This will suspend sign-in access for {selectedActionUser?.name || "this user"}. Please provide a clear reason for the change.
                            </DialogDescription>
                        </div>
                    </DialogHeader>

                    <div className="space-y-2 pt-2">
                        <label className="text-sm font-medium text-slate-700">Reason for deactivation</label>
                        <Textarea
                            value={deactivationReason}
                            onChange={(event) => setDeactivationReason(event.target.value)}
                            placeholder="e.g. Account inactive due to resignation"
                            rows={4}
                            className="resize-none"
                        />
                    </div>

                    <DialogFooter className="pt-4">
                        <Button variant="outline" onClick={() => setDeactivateDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            onClick={() => selectedActionUser && handleDeactivateUser(selectedActionUser)}
                            disabled={!selectedActionUser || !deactivationReason.trim()}
                            className="bg-red-600 text-white hover:bg-red-700"
                        >
                            Confirm Deactivation
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={reactivateDialogOpen} onOpenChange={(open) => {
                setReactivateDialogOpen(open)
                if (!open) setSelectedActionUser(null)
            }}>
                <DialogContent className="sm:max-w-[440px] border-0 shadow-2xl">
                    <DialogHeader className="space-y-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: "#dcfce7" }}>
                            <UserPlus className="h-6 w-6" style={{ color: "#166534" }} />
                        </div>
                        <div>
                            <DialogTitle className="text-2xl font-bold" style={{ color: "#25215d" }}>
                                Reactivate user
                            </DialogTitle>
                            <DialogDescription className="mt-2 text-base text-slate-600">
                                Restore access for {selectedActionUser?.name || "this user"} so they can log in again.
                            </DialogDescription>
                        </div>
                    </DialogHeader>

                    <DialogFooter className="pt-4">
                        <Button variant="outline" onClick={() => setReactivateDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            onClick={() => selectedActionUser && handleReactivateUser(selectedActionUser)}
                            disabled={!selectedActionUser}
                            className="bg-emerald-600 text-white hover:bg-emerald-700"
                        >
                            Confirm Reactivation
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </RequireRole>
    )
}
