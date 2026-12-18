"use client"

import type React from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { DashboardTopNav } from "@/components/dashboard/top-nav"
import { PageLoader } from "@/components/ui/loading-spinner"
import { JournalIdentity } from "@/components/shared/journal-identity"
import { SITE_CONFIG } from "@/lib/constants"
import Link from "next/link"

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

    const currentYear = new Date().getFullYear()

    return (
        <div className="authenticated-shell min-h-screen flex flex-col bg-mubas-neutral/60">
            <DashboardTopNav />
            <main className="flex-1 w-full lg:w-[95%] mx-auto px-4 lg:px-8 py-8">
                {children}
            </main>
            <footer className="mt-auto border-t border-gray-200 bg-white">
                <div className="xl:w-[95%] mx-auto flex flex-col gap-4 px-4 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <JournalIdentity variant="compact" showPublisher />
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-500">
                        <span>© {currentYear} {SITE_CONFIG.PUBLISHER}</span>
                        <Link href="/" className="font-medium text-mubas-process-blue hover:underline">
                            Public Journal
                        </Link>
                        <Link href="/contact" className="font-medium text-mubas-dark-blue hover:text-mubas-process-blue">
                            Editorial Office
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
