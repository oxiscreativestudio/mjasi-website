"use client"

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle } from '@/components/ui/icons'
import Image from 'next/image'

interface UserGuideCompletionBannerProps {
    title?: string
    description?: string
    backHref?: string
    backLabel?: string
}

export function UserGuideCompletionBanner({
    title = "USER GUIDE COMPLETE",
    description = "By following these workflows and standards, you contribute meaningfully to a rigorous and respected peer-review process at the Malawi Journal of Applied Sciences and Innovation.",
    backHref = "/dashboard/associate-editor/user-guide",
    backLabel = "Back to Overview"
}: UserGuideCompletionBannerProps) {
    return (
        <div className="relative w-full bg-mubas-process-blue text-white p-12 overflow-hidden rounded-none mt-12">
            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">{title}</h3>
                <p className="text-sm font-medium text-white/90 mb-8 leading-relaxed">
                    {description}
                </p>
                <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-white text-white hover:bg-white hover:text-[#1782c5] px-10 py-6 text-sm font-bold transition-all transition-duration-300"
                >
                    <Link href={backHref}>{backLabel}</Link>
                </Button>
            </div>

            {/* Pattern/Watermark background */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 opacity-20 pointer-events-none">
                {/* CSS Pattern or a subtle image */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:40px_40px]"></div>
            </div>
        </div>
    )
}
