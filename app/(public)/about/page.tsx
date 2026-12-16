/**
 * @file app/(public)/about/page.tsx
 * @description About page - Organization information and mission
 */

import { Metadata } from "next"
import { AboutHeroSection } from "@/components/public/about/hero-section"
import { MissionVisionSection } from "@/components/public/about/mission-vision-section"
import { CoreValuesSection } from "@/components/public/about/core-values-section"
import { AboutAndFundingSection } from "@/components/public/homepage/about"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("About the Journal", "Learn about the Malawi Journal of Applied Sciences and Innovation (MJASI) at MUBAS.", "/about")

export default function AboutPage() {
    return (
        <main className="bg-white">
            {/* Hero Section */}
            <AboutHeroSection />

            <div className="flex flex-col">
                {/* Mission & Vision */}
                <MissionVisionSection />

                {/* Core Values */}
                <CoreValuesSection />

                {/* About & Funding */}
                <AboutAndFundingSection />
            </div>
        </main>
    )
}