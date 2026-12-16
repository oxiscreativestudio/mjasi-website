"use client"

import React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { MjasiLogo } from "@/components/shared/mjasi-logo"

export type UserGuideRole = 'associate-editor' | 'author' | 'chief-editor' | 'managing-editor' | 'reviewer' | 'super-admin'

interface UserGuideHeaderProps {
    role: UserGuideRole
    title: string
    className?: string
}

const roleStyles: Record<UserGuideRole, {
    bg: string,
    text: string,
    label: string,
    labelColor: string,
    breadcrumb: string,
    breadcrumbHover: string,
    breadcrumbCurrent: string,
    roleName: string,
    logoColor: 'primary' | 'white',
    watermarkColor: 'primary' | 'white'
}> = {
    'associate-editor': {
        bg: 'bg-black',
        text: 'text-[#edd899]',
        label: 'USER GUIDES',
        labelColor: 'text-white/60',
        breadcrumb: 'text-white/40',
        breadcrumbHover: 'hover:text-white',
        breadcrumbCurrent: 'text-white',
        roleName: 'ASSOCIATE EDITOR',
        logoColor: 'white',
        watermarkColor: 'white'
    },
    'author': {
        bg: 'bg-mubas-process-blue',
        text: 'text-white',
        label: 'USER GUIDES',
        labelColor: 'text-white/80',
        breadcrumb: 'text-white/40',
        breadcrumbHover: 'hover:text-white',
        breadcrumbCurrent: 'text-white',
        roleName: 'AUTHOR',
        logoColor: 'white',
        watermarkColor: 'white'
    },
    'chief-editor': {
        bg: 'bg-[#f3f4f6]',
        text: 'text-[#25215d]',
        label: 'USER GUIDES',
        labelColor: 'text-[#1782c5]',
        breadcrumb: 'text-gray-400',
        breadcrumbHover: 'hover:text-[#25215d]',
        breadcrumbCurrent: 'text-[#1782c5]',
        roleName: 'CHIEF EDITOR',
        logoColor: 'primary',
        watermarkColor: 'primary'
    },
    'managing-editor': {
        bg: 'bg-[#1782c5]',
        text: 'text-white',
        label: 'USER GUIDES',
        labelColor: 'text-[#25215d]',
        breadcrumb: 'text-white/60',
        breadcrumbHover: 'hover:text-white',
        breadcrumbCurrent: 'text-white',
        roleName: 'MANAGING EDITOR',
        logoColor: 'white',
        watermarkColor: 'white'
    },
    'reviewer': {
        bg: 'bg-[#25215d]',
        text: 'text-[#edd899]',
        label: 'USER GUIDES',
        labelColor: 'text-white',
        breadcrumb: 'text-white/40',
        breadcrumbHover: 'hover:text-[#edd899]',
        breadcrumbCurrent: 'text-white',
        roleName: 'REVIEWER',
        logoColor: 'white',
        watermarkColor: 'white'
    },
    'super-admin': {
        bg: 'bg-gray-900',
        text: 'text-white',
        label: 'SYSTEM GUIDES',
        labelColor: 'text-white/60',
        breadcrumb: 'text-white/30',
        breadcrumbHover: 'hover:text-white',
        breadcrumbCurrent: 'text-white',
        roleName: 'SUPER ADMINISTRATOR',
        logoColor: 'white',
        watermarkColor: 'white'
    }
}

export function UserGuideHeader({ role, title, className }: UserGuideHeaderProps) {
    const style = roleStyles[role]

    return (
        <div className={cn("relative w-full mx-auto overflow-hidden flex items-center px-12 lg:px-20 py-12 lg:py-8", style.bg, className)}>
            {/* Logo Section */}
            <div className="flex items-center gap-8 relative z-10 py-8">
                <MjasiLogo type="badge" color={style.logoColor} width={72} alt="MJASI badge logo" priority />

                <div className="flex flex-col max-w-sm">
                    <span className={cn("text-[11px] font-semibold tracking-[0.5em] mb-1", style.labelColor)}>
                        {style.label}
                    </span>
                    <h1 className={cn("text-2xl md:text-4xl font-[600] tracking-tight leading-none mb-3", style.text)}>
                        {title}
                    </h1>
                    <div className={cn("text-[11px] font-[500] tracking-[0.2em] flex items-center gap-2", style.breadcrumb)}>
                        <Link href="/dashboard" className={cn("transition-colors", style.breadcrumbHover)}>DASHBOARD</Link>
                        <span className="text-mubas-gold">▪</span>
                        <Link href={`/dashboard/${role}`} className={cn("transition-colors", style.breadcrumbHover)}>{style.roleName}</Link>
                        <span className="text-mubas-gold">▪</span>
                        <Link href={`/dashboard/${role}/user-guide`} className={style.breadcrumbCurrent}>USER GUIDE</Link>
                    </div>
                </div>
            </div>

            {/* Watermark Logo */}
            <div className="absolute right-[-20px] scale-150 bottom-[-20px] pointer-events-none select-none opacity-[0.07]">
                <MjasiLogo type="brandmark" color={style.watermarkColor} width={280} alt="" />
            </div>
        </div>
    )
}
