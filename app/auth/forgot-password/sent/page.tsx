import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import { SITE_CONFIG } from "@/lib/constants"
import Link from 'next/link'

export default function ForgotPasswordSentPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-8 bg-gray-100">
            <div className="w-full max-w-md">
                <div className="flex flex-row w-full mr-auto bg-gradient-to-r from-white via-white via-white to-white lg:to-transparent mb-6">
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
                </div>

                <Card className="p-6">
                    <CardContent>
                        <h2 className="text-lg font-semibold mb-2">Check your email</h2>
                        <p className="text-sm text-gray-600 mb-4">
                            If an account exists for the email you provided, we have sent a password reset link. For security, the response does not reveal whether an account exists.
                        </p>

                        <div className="flex items-center gap-3">
                            <Link href="/auth/login" className="px-4 py-2 bg-[#1782c5] text-white rounded">Return to login</Link>
                            <Link href="/" className="px-4 py-2 border rounded">Back to site</Link>
                        </div>
                    </CardContent>
                </Card>

                <p className="mt-4 text-center text-[11px] leading-relaxed text-gray-500">
                    {SITE_CONFIG.PUBLISHER_STATEMENT}
                </p>
            </div>
        </div>
    )
}
