"use client"

import React, { useMemo } from "react"
import { Progress } from "@/components/ui/progress"
import { ShieldCheck, ShieldAlert, Shield } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

interface PasswordStrengthProps {
    password?: string
    className?: string
}

export function PasswordStrength({ password = "", className }: PasswordStrengthProps) {
    const strengthData = useMemo(() => {
        if (!password) return { score: 0, label: "Empty", color: "bg-gray-200", icon: Shield }

        let score = 0
        if (password.length >= 8) score += 1
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1
        if (/[0-9]/.test(password)) score += 1
        if (/[^A-Za-z0-9]/.test(password)) score += 1

        const levels = [
            { label: "Very Weak", color: "bg-red-500", icon: ShieldAlert },
            { label: "Weak", color: "bg-orange-500", icon: ShieldAlert },
            { label: "Fair", color: "bg-yellow-500", icon: Shield },
            { label: "Good", color: "bg-blue-500", icon: ShieldCheck },
            { label: "Strong", color: "bg-green-500", icon: ShieldCheck },
        ]

        return { ...levels[score], score: (score + 1) * 20 }
    }, [password])

    const Icon = strengthData.icon

    return (
        <div className={cn("space-y-3 p-4 bg-gray-50/50 border rounded-none", className)}>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Icon className={cn("h-4 w-4", strengthData.color.replace("bg-", "text-"))} />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Password Strength: <span className={strengthData.color.replace("bg-", "text-")}>{strengthData.label}</span>
                    </span>
                </div>
                <span className="text-[10px] font-bold text-gray-400">{strengthData.score}%</span>
            </div>

            <Progress value={strengthData.score} className="h-1.5" indicatorClassName={strengthData.color} />

            <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
                <Requirement met={password.length >= 8} label="8+ chars" />
                <Requirement met={/[a-z]/.test(password) && /[A-Z]/.test(password)} label="Upper & Lower" />
                <Requirement met={/[0-9]/.test(password)} label="Numbers" />
                <Requirement met={/[^A-Za-z0-0]/.test(password)} label="Symbols" />
            </div>
        </div>
    )
}

function Requirement({ met, label }: { met: boolean; label: string }) {
    return (
        <div className="flex items-center gap-1.5">
            <div className={cn("h-1 w-1 rounded-full", met ? "bg-green-500" : "bg-gray-300")} />
            <span className={cn("text-[10px] font-medium leading-none", met ? "text-green-600" : "text-gray-400")}>
                {label}
            </span>
        </div>
    )
}
