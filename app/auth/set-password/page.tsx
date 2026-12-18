"use client"

import React, { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { useSetPassword } from '@/hooks/use-api'
import { useToast } from '@/hooks/use-toast'
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import { JournalIdentity } from "@/components/shared/journal-identity"
import { SITE_CONFIG } from "@/lib/constants"
import { useAuth } from '@/contexts/auth-context'

function SetPasswordForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const token = searchParams.get('token')
    const emailParam = searchParams.get('email')

    const { trigger, isMutating } = useSetPassword()
    const { toast } = useToast()
    const { setSession } = useAuth()

    const [email, setEmail] = useState(emailParam ?? '')
    const [password, setPassword] = useState('')
    const [passwordConfirm, setPasswordConfirm] = useState('')
    const [clientErrors, setClientErrors] = useState<string | null>(null)
    const [missing, setMissing] = useState(false)

    useEffect(() => {
        if (!token || !emailParam) {
            setMissing(true)
        }
    }, [token, emailParam])

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!token) return
        // Client-side validation: enforce minimum rules before sending
        const errors: string[] = []
        if (password.length < 8) errors.push('Password must be at least 8 characters.')
        if (!/[A-Z]/.test(password)) errors.push('Include at least one uppercase letter.')
        if (!/[0-9]/.test(password)) errors.push('Include at least one number.')
        if (password !== passwordConfirm) errors.push('Passwords do not match.')

        if (errors.length > 0) {
            setClientErrors(errors.join(' '))
            toast({ title: 'Validation error', description: errors.join(' '), variant: 'destructive' })
            return
        }

        try {
            const res = await trigger({ email, token, password, password_confirmation: passwordConfirm })
            // Expecting { token: string, user: User }
            if (res && (res as any).token && (res as any).user) {
                setSession((res as any).token, (res as any).user)
                toast({ title: 'Password updated', description: 'You are now signed in.' })
                router.push('/dashboard')
            } else {
                // Fallback: just show success and go to login
                toast({ title: 'Password updated', description: 'Please sign in with your new password.' })
                router.push('/auth/login')
            }
        } catch (err: any) {
            const message = err?.message || 'Unable to reset password'
            toast({ title: 'Error', description: message, variant: 'destructive' })
        }
    }

    if (missing) {
        return (
            <div className="min-h-screen flex items-center justify-center p-8 bg-gray-100">
                <div className="max-w-md w-full">
                    <Card className="p-6">
                        <CardContent>
                            <h2 className="text-lg font-semibold mb-2">Invalid reset link</h2>
                            <p className="text-sm text-gray-600 mb-4">The password reset link is missing required information. You can request a new link.</p>
                            <div>
                                <a href="/auth/forgot-password" className="text-[#1782c5] font-medium">Request a new reset link</a>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        )
    }

    function PasswordStrength({ password }: { password: string }) {
        const criteria = {
            length: password.length >= 8,
            upper: /[A-Z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
        }

        const passed = Object.values(criteria).filter(Boolean).length
        const width = Math.round((passed / Object.keys(criteria).length) * 100)

        const color = width >= 75 ? 'bg-green-500' : width >= 50 ? 'bg-yellow-400' : 'bg-red-400'

        return (
            <div className="space-y-2">
                <div className="w-full bg-gray-200 h-2 rounded overflow-hidden">
                    <div style={{ width: `${width}%` }} className={`${color} h-2`} />
                </div>
                <div className="flex gap-3 text-xs">
                    <span className={criteria.length ? 'text-green-600' : 'text-gray-400'}>8+ chars</span>
                    <span className={criteria.upper ? 'text-green-600' : 'text-gray-400'}>Uppercase</span>
                    <span className={criteria.number ? 'text-green-600' : 'text-gray-400'}>Number</span>
                    <span className={criteria.special ? 'text-green-600' : 'text-gray-400'}>Symbol</span>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <main className="flex-1 flex">
                <div
                    className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 text-white relative overflow-hidden"
                    style={{ backgroundColor: '#25215d' }}
                >
                    <div className="relative z-10 mt-auto">
                        <div className="space-y-8 max-w-lg">
                            <div className="space-y-4">
                                <h2 className="text-3xl font-bold">MJASI Portal</h2>
                                <p className="text-gray-300">Securely set a new password and continue managing your submissions.</p>
                            </div>
                            <div className="pt-6 border-t border-white/10">
                                <JournalIdentity variant="dark" showPublisher />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 flex items-center justify-center p-8 bg-gray-100">
                    <div className="w-full max-w-md">
                        <div className="flex flex-row w-full mr-auto bg-gradient-to-r from-white via-white via-white to-white lg:to-transparent">
                            <div className="w-fit p-5 bg-white">
                                <Logo
                                    brandName="mjasi"
                                    type="brandmark"
                                    variant="main"
                                    format="svg"
                                    width={180}
                                    height={40}
                                    alt="MJASI logo"
                                    className="flex h-10 w-10"
                                    priority
                                />
                            </div>
                            <div className="flex flex-col h-fit my-auto py-4 px-2">
                                <h1 className="text-xl text-mubas-dark-blue leading-[100%] font-bold">Set a new password</h1>
                                <p className="text-gray-500 text-base">Choose a strong password to secure your account</p>
                            </div>
                        </div>

                        <Card className="w-full bg-white border-none py-10 px-6">
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <label className="block">
                                        <span className="text-sm">Email</span>
                                        <input
                                            required
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="mt-1 block w-full rounded border px-3 py-2 bg-gray-50"
                                        />
                                    </label>

                                    <label className="block">
                                        <span className="text-sm">New password</span>
                                        <input
                                            required
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="mt-1 block w-full rounded border px-3 py-2"
                                        />
                                    </label>

                                    {/* Password strength meter */}
                                    <div className="text-sm text-gray-600">
                                        <PasswordStrength password={password} />
                                    </div>

                                    <label className="block">
                                        <span className="text-sm">Confirm password</span>
                                        <input
                                            required
                                            type="password"
                                            value={passwordConfirm}
                                            onChange={(e) => setPasswordConfirm(e.target.value)}
                                            className="mt-1 block w-full rounded border px-3 py-2"
                                        />
                                    </label>

                                    {clientErrors && (
                                        <div className="text-sm text-red-600">{clientErrors}</div>
                                    )}

                                    <div>
                                        <button
                                            type="submit"
                                            className="inline-flex items-center px-4 py-2 bg-[#1782c5] text-white rounded"
                                            disabled={isMutating}
                                        >
                                            {isMutating ? 'Resetting…' : 'Reset password'}
                                        </button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>

                        <p className="mt-4 text-center text-[11px] leading-relaxed text-gray-500 lg:hidden">
                            {SITE_CONFIG.PUBLISHER_STATEMENT}
                        </p>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default function SetPasswordPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-gray-100" />}>
            <SetPasswordForm />
        </Suspense>
    )
}
