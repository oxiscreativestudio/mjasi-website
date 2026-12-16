"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { useUpdateUser, useAssignUserRoles } from "@/hooks/use-api"
import { toast } from "sonner"
import { Loader2 } from "@/components/ui/icons"
import { User } from "@/lib/types"

const editUserSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
})

type EditUserFormValues = z.infer<typeof editUserSchema>

interface EditUserDialogProps {
    user: User | null
    open: boolean
    onOpenChange: (open: boolean) => void
    onSuccess: () => void
}

const AVAILABLE_ROLES = [
    { id: "author", label: "Author" },
    { id: "reviewer", label: "Reviewer" },
    { id: "editor", label: "Editor" },
    { id: "associate_editor", label: "Associate Editor" },
    { id: "managing_editor", label: "Managing Editor" },
    { id: "chief_editor", label: "Chief Editor" },
]

export function EditUserDialog({ user, open, onOpenChange, onSuccess }: EditUserDialogProps) {
    const [selectedRoles, setSelectedRoles] = useState<string[]>([])

    const { trigger: updateUser, isMutating: isUpdatingUser } = useUpdateUser(user?.id || 0)
    const { trigger: assignRoles, isMutating: isAssigningRoles } = useAssignUserRoles(user?.id || 0)

    const form = useForm<EditUserFormValues>({
        resolver: zodResolver(editUserSchema),
        defaultValues: {
            name: "",
            email: "",
        },
    })

    useEffect(() => {
        if (user) {
            form.reset({
                name: user.name,
                email: user.email,
            })
            setSelectedRoles(user.roles)
        }
    }, [user, form])

    async function onSubmit(values: EditUserFormValues) {
        if (!user) return

        try {
            // Update user details
            await updateUser(values)

            // Update roles if they changed
            const rolesChanged =
                selectedRoles.length !== user.roles.length ||
                selectedRoles.some(r => !user.roles.includes(r as any))

            if (rolesChanged) {
                await assignRoles(selectedRoles)
            }

            toast.success("User updated successfully")
            onSuccess()
            onOpenChange(false)
        } catch (error: any) {
            toast.error(error?.message || "Failed to update user")
        }
    }

    const toggleRole = (roleId: string) => {
        setSelectedRoles(prev =>
            prev.includes(roleId)
                ? prev.filter(r => r !== roleId)
                : [...prev, roleId]
        )
    }

    const isMutating = isUpdatingUser || isAssigningRoles

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit User</DialogTitle>
                    <DialogDescription>
                        Modify user details and manage system roles.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-4">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Full Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="John Doe" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email Address</FormLabel>
                                        <FormControl>
                                            <Input type="email" placeholder="john@example.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="space-y-4">
                            <FormLabel>User Roles</FormLabel>
                            <div className="grid grid-cols-2 gap-4">
                                {AVAILABLE_ROLES.map((role) => (
                                    <div key={role.id} className="flex items-center space-x-2">
                                        <Checkbox
                                            id={`role-${role.id}`}
                                            checked={selectedRoles.includes(role.id)}
                                            onCheckedChange={() => toggleRole(role.id)}
                                        />
                                        <label
                                            htmlFor={`role-${role.id}`}
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 capitalize"
                                        >
                                            {role.label}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                                disabled={isMutating}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isMutating}>
                                {isMutating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
