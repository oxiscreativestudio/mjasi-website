"use client"

import { useEffect, useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { useSetPassword } from "@/hooks/use-api"
import { toast } from "sonner"
import { Loader2, CheckCircle2, AlertCircle } from "@/components/ui/icons"
import { SITE_CONFIG } from "@/lib/constants"

const setPasswordSchema = z.object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
    message: "Passwords don't match",
    path: ["password_confirmation"],
})

type SetPasswordValues = z.infer<typeof setPasswordSchema>

function SetPasswordForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const { setSession } = useAuth()
    const { trigger: setPassword, isMutating } = useSetPassword()

    const [isSuccess, setIsSuccess] = useState(false)
    const token = searchParams.get("token")
    const email = searchParams.get("email")

    const form = useForm<SetPasswordValues>({
        resolver: zodResolver(setPasswordSchema),
        defaultValues: {
            password: "",
            password_confirmation: "",
        },
    })

    useEffect(() => {
        if (!token || !email) {
            toast.error("Invalid or missing set-password link. Please contact the administrator.")
        }
    }, [token, email])

    async function onSubmit(values: SetPasswordValues) {
        if (!token || !email) return

        try {
            const response = await setPassword({
                token,
                email,
                password: values.password,
                password_confirmation: values.password_confirmation,
            })

            setSession(response.access_token, response.user)
            setIsSuccess(true)
            toast.success("Password set successfully!")

            // Redirect to dashboard after a short delay
            setTimeout(() => {
                router.push("/dashboard")
            }, 2000)
        } catch (error: any) {
            toast.error(error?.message || "Failed to set password. Link might be expired.")
        }
    }

    if (!token || !email) {
        return (
            <Card className="w-full max-w-md mx-auto rounded-none border-red-200">
                <CardHeader className="text-center">
                    <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                    <CardTitle className="text-red-500">Invalid Link</CardTitle>
                    <CardDescription>
                        This password setup link is invalid or has expired. Please contact support to get a new invitation.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                    <Button variant="outline" onClick={() => router.push("/auth/login")} className="rounded-none">
                        Go to Login
                    </Button>
                </CardContent>
            </Card>
        )
    }

    if (isSuccess) {
        return (
            <Card className="w-full max-w-md mx-auto rounded-none border-green-200 bg-green-50/50">
                <CardHeader className="text-center">
                    <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <CardTitle className="text-green-600">Success!</CardTitle>
                    <CardDescription>
                        Your password has been set. Redirecting you to the dashboard...
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center pb-8 text-sm text-gray-500">
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Setting up your session
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="w-full max-w-md mx-auto rounded-none border-gray-200 shadow-xl">
            <CardHeader className="space-y-1 bg-mubas-dark-blue text-white py-8">
                <CardTitle className="text-2xl font-bold text-center">Set Your Password</CardTitle>
                <CardDescription className="text-blue-100 text-center">
                    Complete your account setup for the Malawi Journal of Applied Sciences and Innovation.
                </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="bg-blue-50 p-4 border border-blue-100 text-sm text-blue-800 mb-6">
                            Setting password for: <strong>{email}</strong>
                        </div>

                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>New Password</FormLabel>
                                    <FormControl>
                                        <Input type="password" placeholder="Min 8 characters" {...field} className="rounded-none" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password_confirmation"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Confirm Password</FormLabel>
                                    <FormControl>
                                        <Input type="password" placeholder="Confirm your password" {...field} className="rounded-none" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button
                            type="submit"
                            className="w-full rounded-none bg-mubas-process-blue hover:bg-mubas-dark-blue h-11"
                            disabled={isMutating}
                        >
                            {isMutating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Set Password & Log In
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
}

export default function SetPasswordPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4 bg-gray-50">
            <Suspense fallback={<Loader2 className="h-8 w-8 animate-spin text-mubas-process-blue" />}>
                <SetPasswordForm />
            </Suspense>
            <p className="max-w-md text-center text-[11px] leading-relaxed text-gray-500">
                {SITE_CONFIG.PUBLISHER_STATEMENT}
            </p>
        </div>
    )
}
