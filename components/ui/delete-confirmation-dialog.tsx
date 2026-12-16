"use client"

import { useState } from "react"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { AlertTriangle, Loader2 } from "@/components/ui/icons"
import { toast } from "sonner"

interface DeleteConfirmationDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onConfirm: () => Promise<void>
    title?: string
    description?: string
    itemName?: string
    itemCount?: number
    isDeleting?: boolean
}

export function DeleteConfirmationDialog({
    open,
    onOpenChange,
    onConfirm,
    title,
    description,
    itemName,
    itemCount = 1,
    isDeleting = false,
}: DeleteConfirmationDialogProps) {
    const [loading, setLoading] = useState(false)

    const handleConfirm = async () => {
        setLoading(true)
        try {
            await onConfirm()
            onOpenChange(false)
            toast.success(
                itemCount > 1
                    ? `Successfully deleted ${itemCount} items`
                    : `Successfully deleted ${itemName || "item"}`
            )
        } catch (error: any) {
            toast.error(error?.message || "Failed to delete. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    const defaultTitle = itemCount > 1 ? "Delete Multiple Items?" : "Delete Item?"
    const defaultDescription =
        itemCount > 1
            ? `Are you sure you want to delete ${itemCount} items? This action cannot be undone.`
            : `Are you sure you want to delete ${itemName || "this item"}? This action cannot be undone.`

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="w-12 h-12 flex items-center justify-center rounded-full"
                            style={{ backgroundColor: "#fef3c7" }}
                        >
                            <AlertTriangle className="h-6 w-6" style={{ color: "#92400e" }} />
                        </div>
                        <AlertDialogTitle className="text-xl" style={{ color: "#25215d" }}>
                            {title || defaultTitle}
                        </AlertDialogTitle>
                    </div>
                    <AlertDialogDescription className="text-base">
                        {description || defaultDescription}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={loading || isDeleting}>
                        Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                        onClick={(e) => {
                            e.preventDefault()
                            handleConfirm()
                        }}
                        disabled={loading || isDeleting}
                        className="bg-red-600 hover:bg-red-700 text-white"
                    >
                        {loading || isDeleting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            "Delete"
                        )}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
