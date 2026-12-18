"use client"

import { Suspense, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, Loader2, ArrowRight } from "@/components/ui/icons"
import { SITE_CONFIG } from "@/lib/constants"

function VerifyContent() {
    const router = useRouter()
    const searchParams = useSearchParams()

    const success = searchParams.get("success") === "true"
    const message = searchParams.get("message")

    const [countdown, setCountdown] = useState(5)

    // Auto-redirect on success
    useEffect(() => {
        if (success) {
            const timer = setInterval(() => {
                setCountdown((prev) => prev - 1)
            }, 1000)

            const redirect = setTimeout(() => {
                router.push("/auth/login")
            }, 5000)

            return () => {
                clearInterval(timer)
                clearTimeout(redirect)
            }
        }
    }, [success, router])

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="mb-4 flex justify-center">
                        {success ? (
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                                <CheckCircle className="h-10 w-10 text-green-600" />
                            </div>
                        ) : (
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
                                <XCircle className="h-10 w-10 text-red-600" />
                            </div>
                        )}
                    </div>
                    <CardTitle className={`text-2xl ${success ? "text-green-700" : "text-red-700"}`}>
                        {success ? "Email Verified!" : "Verification Failed"}
                    </CardTitle>
                    <CardDescription className="text-base mt-2">
                        {message || (success
                            ? "Your email address has been successfully verified."
                            : "We couldn't verify your email address. The link may be invalid or expired.")}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {success ? (
                        <div className="text-center space-y-4">
                            <p className="text-sm text-gray-500">
                                Redirecting to login in {countdown} seconds...
                            </p>
                            <Button
                                className="w-full bg-[#25215d] hover:bg-[#1a1744]"
                                onClick={() => router.push("/auth/login")}
                            >
                                Continue to Login
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    ) : (
                        <div className="text-center">
                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => router.push("/auth/login")}
                            >
                                Back to Login
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
            <p className="max-w-md text-center text-[11px] leading-relaxed text-gray-500">
                {SITE_CONFIG.PUBLISHER_STATEMENT}
            </p>
        </div>
    )
}

export default function VerifyPage() {
    return (
        <Suspense fallback={
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <Loader2 className="h-10 w-10 animate-spin text-gray-400" />
            </div>
        }>
            <VerifyContent />
        </Suspense>
    )
}
