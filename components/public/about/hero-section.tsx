'use client'

/**
 * @file components/public/about/hero-section.tsx
 * @description About page hero section
 */

import { HeroSection } from "@/components/shared"
import { BookOpen } from "@/components/ui/icons"
import { MUBAS_COLORS } from "@/lib/constants"

export function AboutHeroSection() {
    return (
        <HeroSection
            badge="About MJASI"
            title="About the Journal"
            description="Learn about MJASI, its mission, and its commitment to advancing applied sciences and innovation."
            paddingSize="large"
        />
    )
}
