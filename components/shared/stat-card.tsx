'use client'

/**
 * @file components/shared/stat-card.tsx
 * @description Reusable stat card component for displaying key metrics
 */

import { ReactNode } from "react"

export interface StatCardProps {
    /** The large number/value */
    value: string | number

    /** Label for the stat */
    label: string

    /** Optional icon */
    icon?: ReactNode

    /** Icon background color */
    iconBgColor?: string

    /** Value text color */
    valueColor?: string

    /** Optional CSS class */
    className?: string
}

export function StatCard({
    value,
    label,
    icon,
    iconBgColor,
    valueColor = "#25215d",
    className = "",
}: StatCardProps) {
    return (
        <div className={`text-center ${className}`}>
            {icon && (
                <div className="flex justify-center mb-3">
                    {iconBgColor ? (
                        <div className="p-3 rounded-lg" style={{ backgroundColor: iconBgColor }}>
                            {icon}
                        </div>
                    ) : (
                        icon
                    )}
                </div>
            )}
            <div className="text-2xl lg:text-3xl font-bold mb-1" style={{ color: valueColor }}>
                {value}
            </div>
            <div className="text-sm text-gray-500">{label}</div>
        </div>
    )
}
