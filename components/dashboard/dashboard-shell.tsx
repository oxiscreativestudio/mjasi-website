"use client"

import type React from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { DashboardTopNav } from "@/components/dashboard/top-nav"
import { PageLoader } from "@/components/ui/loading-spinner"

export function DashboardShell({ children }: { children: React.ReactNode }) {
    const { user, isLoading, isAuthenticated } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push("/auth/login")
        }
    }, [isLoading, isAuthenticated, router])

    if (isLoading) {
        return <PageLoader />
    }

    if (!user) {
        return null
    }

    return (
        <div className="authenticated-shell min-h-screen flex flex-col bg-mubas-neutral/60">
            <DashboardTopNav />
            <main className="flex-1 lg:w-[95%] mx-auto px-4 lg:px-8 py-8">
                {children}
            </main>
        </div>
    )
}
