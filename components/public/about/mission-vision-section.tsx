'use client'

/**
 * @file components/public/about/mission-vision-section.tsx
 * @description Mission and vision section for about page
 */

import { ContentSection, FeatureCard } from "@/components/shared"
import { Target, Zap, Globe } from "lucide-react"
import { MUBAS_COLORS } from "@/lib/constants"
import { GRID_CLASSES as GRID } from "@/lib/styles"

export function MissionVisionSection() {
    return (
        <ContentSection paddingSize="large" bgClass="bg-white" borderBottom={false} id="mission-vision">
            <div className="container mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                    <div>
                        <h2 className="text-3xl lg:text-4xl font-[600] text-mubas-dark-blue mb-4 leading-[110%] tracking-tight">
                            The Malawi Journal of Applied Sciences and Innovation  <span className="text-mubas-process-blue">(MJASI)</span>.
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            is an international, peer-reviewed, open-access journal of MUBAS, publishing original research and review articles across applied sciences.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-mubas-gold/5 rounded-full blur-3xl" />
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-mubas-process-blue/5 rounded-full blur-3xl" />
                        <div className="border border-gray-100 p-8 bg-mubas-neutral relative z-10">
                            <p className="text-mubas-dark-blue font-medium tracking-tight text-lg leading-relaxed">
                                "MJASI disseminates well-written, high-quality findings from applied scientific research and supports scholarship with relevance in Malawi, Africa, and the wider world."
                            </p>
                            <div className="mt-6 flex items-center gap-3">
                                <div className="h-0.5 w-8 bg-mubas-process-blue" />
                                <span className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest">Editorial Board</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={GRID.cols2}>
                    <FeatureCard
                        icon={<Target className="h-10 w-10 stroke-1" />}
                        iconBgColor={MUBAS_COLORS.procesBlue}
                        title="Our Mission"
                        items={[
                            "Publish rigorous peer-reviewed research",
                            "Support African scholarship globally",
                            "Advance applied scientific research",
                            "Ensure open and equitable access",
                        ]}
                        linkColor={MUBAS_COLORS.procesBlue}
                        className="p-4"
                    />

                    <FeatureCard
                        icon={<Zap className="h-10 w-10 stroke-1" />}
                        iconBgColor={MUBAS_COLORS.primaryDark}
                        title="Our Vision"
                        items={[
                            "Become a leading academic journal",
                            "Foster international collaboration",
                            "Drive innovation in research",
                            "Create sustainable impact",
                        ]}
                        linkColor={MUBAS_COLORS.primaryDark}
                        className="p-4"
                    />
                </div>
            </div>
        </ContentSection>
    )
}
