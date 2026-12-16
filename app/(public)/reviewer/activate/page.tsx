"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useActivateReviewer } from "@/hooks/use-api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, AlertCircle, Loader2, Eye, EyeOff } from "@/components/ui/icons"
import Link from "next/link"

const activationSchema = z.object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
    message: "Passwords don't match",
    path: ["password_confirmation"]
})

type ActivationFormData = z.infer<typeof activationSchema>

function ActivationContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [activationSuccess, setActivationSuccess] = useState(false)
    const [activationError, setActivationError] = useState<string | null>(null)

    const userId = searchParams.get("user")
    const signature = searchParams.get("signature")
    const expires = searchParams.get("expires")

    const { trigger: activateReviewer, isMutating } = useActivateReviewer(userId || "")

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<ActivationFormData>({
        resolver: zodResolver(activationSchema)
    })

    useEffect(() => {
        if (!userId || !signature || !expires) {
            setActivationError("Invalid activation link. Please contact support.")
        }
    }, [userId, signature, expires])

    const onSubmit = async (data: ActivationFormData) => {
        try {
            setActivationError(null)

            // The signed URL parameters are explicitly sent in the payload
            await activateReviewer({
                password: data.password,
                password_confirmation: data.password_confirmation,
                user: userId,
                expires: expires,
                signature: signature
            })

            setActivationSuccess(true)

            // Redirect to login after 3 seconds
            setTimeout(() => {
                router.push("/auth/login")
            }, 3000)
        } catch (error: any) {
            setActivationError(error?.message || "Failed to activate account. The link may have expired.")
        }
    }

    if (activationSuccess) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <Card className="w-full max-w-md border-green-200 bg-green-50">
                    <CardContent className="pt-8 pb-8">
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle2 className="h-10 w-10 text-green-600" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-green-900 mb-2">Account Activated!</h3>
                                <p className="text-green-800">
                                    Your reviewer account has been successfully activated. You can now log in to access the dashboard.
                                </p>
                            </div>
                            <div className="pt-4">
                                <p className="text-sm text-green-700 mb-4">Redirecting to login page...</p>
                                <Button asChild className="bg-mubas-process-blue hover:bg-blue-600">
                                    <Link href="/auth/login">Go to Login</Link>
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold text-mubas-dark-blue">Activate Your Reviewer Account</CardTitle>
                    <CardDescription>
                        Set your password to complete the activation process
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {activationError && (
                        <Alert variant="destructive" className="mb-6">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>{activationError}</AlertDescription>
                        </Alert>
                    )}

                    {!activationError && (
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="password">Password *</Label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        {...register("password")}
                                        className="pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="text-sm text-red-600">{errors.password.message}</p>
                                )}
                                <p className="text-xs text-gray-500">Minimum 8 characters</p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password_confirmation">Confirm Password *</Label>
                                <div className="relative">
                                    <Input
                                        id="password_confirmation"
                                        type={showConfirmPassword ? "text" : "password"}
                                        {...register("password_confirmation")}
                                        className="pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                    >
                                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                                {errors.password_confirmation && (
                                    <p className="text-sm text-red-600">{errors.password_confirmation.message}</p>
                                )}
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-mubas-process-blue hover:bg-blue-600"
                                disabled={isMutating}
                            >
                                {isMutating ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Activating...
                                    </>
                                ) : (
                                    "Activate Account"
                                )}
                            </Button>
                        </form>
                    )}

                    <div className="mt-6 text-center text-sm text-gray-600">
                        <p>
                            Need help?{" "}
                            <Link href="/contact" className="text-mubas-process-blue hover:underline">
                                Contact Support
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default function ActivatePage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-mubas-process-blue" />
            </div>
        }>
            <ActivationContent />
        </Suspense>
    )
}
