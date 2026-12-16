'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { useAuth } from '@/contexts/auth-context'
import { normalizeRoleName, roleDisplayName, roleToDashboardPath } from '@/lib/role-utils'

export function RoleSwitcher({ className }: { className?: string }) {
    const { user } = useAuth()
    const router = useRouter()
    const rawRoles = (user?.roles || []).map((r: string) => r)
    const roles = rawRoles
        .map((r) => normalizeRoleName(r))
        .filter(Boolean)
        .filter((r) => !(r === 'editorial_board' || r === 'editor'))

    const active = React.useMemo(() => {
        if (!roles.length) return ''

        if (typeof window !== 'undefined') {
            const saved = window.localStorage.getItem('activeRole')
            const normalizedSaved = saved ? normalizeRoleName(saved) : null
            if (normalizedSaved && roles.includes(normalizedSaved)) {
                return normalizedSaved
            }

            const defaultRole = roles[0]
            window.localStorage.setItem('activeRole', defaultRole)
            return defaultRole
        }

        return roles[0]
    }, [roles])

    const handleSelect = (role: string) => {
        const normalizedRole = normalizeRoleName(role)
        if (typeof window !== 'undefined') window.localStorage.setItem('activeRole', normalizedRole)
        router.push(roleToDashboardPath(normalizedRole))
    }

    if (!roles || roles.length <= 1) return null

    return (
        <div className={className}>
            <Select value={active ?? ''} onValueChange={(val: string) => handleSelect(val)}>
                <SelectTrigger size="sm" className="gap-2 w-fit">
                    <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent position="popper" className="w-56">
                    {roles.map((r: string) => (
                        <SelectItem key={r} value={r}>
                            {roleDisplayName(r)}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}
