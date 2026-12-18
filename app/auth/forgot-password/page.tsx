"use client"

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { useForgotPassword } from '@/hooks/use-api'
import { useToast } from '@/hooks/use-toast'
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import { JournalIdentity } from "@/components/shared/journal-identity"
import { SITE_CONFIG } from "@/lib/constants"

export default function ForgotPasswordPage() {
    const router = useRouter()
    const { trigger, isMutating } = useForgotPassword()
    const { toast } = useToast()
    const [email, setEmail] = useState('')

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        try {
            await trigger({ email })
            toast({ title: 'Password reset email sent', description: 'Check your inbox for instructions.' })
            router.push('/auth/forgot-password/sent')
        } catch (err: any) {
            toast({ title: 'Error', description: err?.message || 'Unable to send password reset email', variant: 'destructive' })
        }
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
                                <p className="text-gray-300">Reset your password securely and get back to managing submissions.</p>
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
                                <h1 className="text-xl text-mubas-dark-blue leading-[100%] font-bold">Reset password</h1>
                                <p className="text-gray-500 text-base">Enter your account email to receive a reset link</p>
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
                                            className="mt-1 block w-full rounded border px-3 py-2"
                                        />
                                    </label>

                                    <div>
                                        <button
                                            type="submit"
                                            className="inline-flex items-center px-4 py-2 bg-[#1782c5] text-white rounded"
                                            disabled={isMutating}
                                        >
                                            {isMutating ? 'Sending…' : 'Send reset link'}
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
