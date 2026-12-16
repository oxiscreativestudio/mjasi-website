"use client"

import React from "react"
import { Label } from "@/components/ui/label"
import { AlertCircle } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

interface FormFieldProps {
    label?: string
    error?: string
    children: React.ReactNode
    className?: string
    required?: boolean
    description?: string
}

export function FormField({
    label,
    error,
    children,
    className,
    required,
    description,
}: FormFieldProps) {
    return (
        <div className={cn("space-y-2 w-full group", className)}>
            <div className="flex items-center justify-between">
                {label && (
                    <Label
                        className={cn(
                            "text-sm font-bold uppercase tracking-wider transition-colors",
                            error ? "text-destructive" : "text-[#25215d] group-focus-within:text-mubas-process-blue"
                        )}
                    >
                        {label}
                        {required && <span className="ml-1 text-destructive">*</span>}
                    </Label>
                )}
                {error && (
                    <div className="flex items-center gap-1.5 animate-in fade-in slide-in-from-right-1 duration-200">
                        <AlertCircle className="h-3.5 w-3.5 text-destructive" />
                        <span className="text-[10px] font-bold text-destructive uppercase tracking-tight">
                            {error}
                        </span>
                    </div>
                )}
            </div>

            <div className="relative">
                {children}
            </div>

            {description && !error && (
                <p className="text-[11px] text-gray-500 font-medium leading-relaxed italic">
                    {description}
                </p>
            )}
        </div>
    )
}
