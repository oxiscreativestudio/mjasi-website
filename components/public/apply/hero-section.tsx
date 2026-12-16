'use client'

/**
 * @file components/public/apply/hero-section.tsx
 * @description Apply page hero section
 */

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HeroSection } from "@/components/shared"

export function ApplyHeroSection() {
    return (
        <HeroSection
            badge="Career Opportunities"
            title={<>Join Our <span className="text-mubas-gold">TEAM</span></>}
            description="Become part of the MJASI editorial and peer-review community, supporting high-quality research in applied sciences and innovation."
        >
            <div className="flex flex-wrap gap-4">
                <Button asChild className="rounded-none font-bold tracking-widest text-xs bg-mubas-gold text-mubas-dark-blue hover:bg-white hover:text-mubas-dark-blue px-8 py-6 h-auto transition-all">
                    <Link href="/auth/register">GET STARTED</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-none border-mubas-dark-blue/30 px-8 py-6 text-xs font-bold tracking-widest text-mubas-dark-blue transition-all hover:border-mubas-dark-blue hover:bg-mubas-dark-blue hover:text-white h-auto">
                    <Link href="#opportunities">VIEW OPPORTUNITIES</Link>
                </Button>
            </div>
        </HeroSection>
    )
}
