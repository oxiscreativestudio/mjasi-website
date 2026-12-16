'use client'

/**
 * @file components/public/about/core-values-section.tsx
 * @description Core values section for about page
 */

import { ContentSection } from "@/components/shared"
import { Shield, Award, Users, TrendingUp } from "lucide-react"
import { MUBAS_COLORS } from "@/lib/constants"

interface ValueProps {
    icon: React.ReactNode
    title: string
    description: string
    color: string
}

function ValueItem({ icon, title, description }: ValueProps) {
    return (
        <div className="group bg-white border border-gray-100 p-8 transition-all duration-500">
            <div className="mb-6 flex justify-between items-start">
                <div className="w-14 h-14 bg-mubas-neutral flex items-center justify-center text-mubas-dark-blue group-hover:bg-mubas-process-blue group-hover:text-white transition-colors duration-500">
                    {icon}
                </div>
                <div className="text-[10px] font-bold text-gray-300 group-hover:text-mubas-process-blue transition-colors duration-500 uppercase tracking-[0.3em]">
                    Standard
                </div>
            </div>
            <h4 className="font-bold mb-3 text-xl font-bold text-mubas-dark-blue">{title}</h4>
            <p className="text-gray-500 leading-relaxed text-sm">{description}</p>
        </div>
    )
}

export function CoreValuesSection() {
    return (
        <ContentSection paddingSize="large" bgClass="bg-mubas-neutral" id="core-values">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-0.5 w-12 bg-mubas-process-blue" />
                    <span className="text-xs font-bold text-mubas-process-blue uppercase tracking-[0.2em]">Our Foundation</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-mubas-dark-blue mb-4">
                    The Pillars of <span className="italic">MJASI</span> Excellence
                </h2>
                <p className="text-gray-600 max-w-2xl leading-relaxed">
                    These fundamental principles guide every editorial decision, ensuring that our publication remains a trusted and impactful resource for the global academic community.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <ValueItem
                    icon={<Shield className="h-6 w-6 stroke-1" />}
                    title="Integrity"
                    description="Maintaining highest standards of academic integrity and ethical conduct in all publications."
                    color={MUBAS_COLORS.procesBlue}
                />

                <ValueItem
                    icon={<Award className="h-6 w-6 stroke-1" />}
                    title="Excellence"
                    description="Committed to publishing only the highest quality research that advances field knowledge."
                    color={MUBAS_COLORS.primaryDark}
                />

                <ValueItem
                    icon={<Users className="h-6 w-6 stroke-1" />}
                    title="Inclusivity"
                    description="Supporting diverse voices and perspectives from across the globe, especially African research."
                    color={MUBAS_COLORS.gold}
                />

                <ValueItem
                    icon={<TrendingUp className="h-6 w-6 stroke-1" />}
                    title="Impact"
                    description="Creating meaningful contributions to both scholarly knowledge and societal advancement."
                    color={MUBAS_COLORS.procesBlue}
                />
            </div>
        </ContentSection>
    )
}
