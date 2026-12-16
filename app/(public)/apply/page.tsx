/**
 * @file app/(public)/apply/page.tsx
 * @description Apply page - Career opportunities and team positions
 */

import { Metadata } from "next"
import { ApplyHeroSection } from "@/components/public/apply/hero-section"
import { ApplyOpportunitiesSection } from "@/components/public/apply/opportunities-section"
import { ApplyRequirementsSection } from "@/components/public/apply/requirements-section"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Apply to Join the Journal", "Explore opportunities to contribute to the Malawi Journal of Applied Sciences and Innovation editorial community at MUBAS.", "/apply")

export default function ApplyPage() {
    return (
        <>
            {/* Hero Section */}
            <ApplyHeroSection />

            {/* Opportunities Section */}
            <ApplyOpportunitiesSection />

            {/* Requirements Section */}
            <ApplyRequirementsSection />
        </>
    )
}