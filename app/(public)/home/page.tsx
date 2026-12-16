import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, FileText, Scale, Users } from "@/components/ui/icons"
import { HomepageHeroSection } from "@/components/public/homepage/hero-section"
import { LatestArticles } from "@/components/public/latest-articles"
import {
  HomepageJournalSection,
  HomepageNewsSection,
  HomepagePartnershipsSection,
  HomepageQuickLinks,
  HomepageSpecialIssuesSection,
  HomepageTopicsSection,
} from "@/components/public/homepage/homepage-discovery-sections"

export const metadata: Metadata = {
  title: "Home",
  description: "Malawi Journal of Applied Sciences and Innovation — peer-reviewed, open-access research from MUBAS.",
  alternates: { canonical: "/home" },
}

export default function HomePage() {
  return (
    <main>
      <HomepageHeroSection />
      <HomepageQuickLinks />
      <HomepageNewsSection />
      <HomepageJournalSection />
      <LatestArticles />
      <HomepagePartnershipsSection />
      <HomepageSpecialIssuesSection />
      <HomepageTopicsSection />

      <section className="bg-mubas-process-blue/5 py-14 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8 grid gap-4 md:grid-cols-[1fr_1.4fr] md:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-mubas-process-blue">Journal information</p>
              <h2 className="text-3xl font-bold tracking-tight text-mubas-dark-blue">About & resources</h2>
            </div>
            <p className="text-sm leading-6 text-[#666666] md:justify-self-end md:max-w-xl">
              Learn about the journal, review editorial standards, and find the guidance needed to publish or review research.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            <ResourceLink href="/about" icon={<BookOpen />} title="About the Journal" detail="Mission, scope and purpose" />
            <ResourceLink href="/editorial-team" icon={<Users />} title="Editorial Board" detail="Editors and academic leadership" />
            <ResourceLink href="/authors/guidelines" icon={<FileText />} title="For Authors" detail="Guidelines and submission help" />
            <ResourceLink href="/policies/ethics" icon={<Scale />} title="Editorial Policies" detail="Ethics and peer review" />
          </div>
        </div>
      </section>

      <section className="bg-mubas-dark-blue py-12 text-white">
        <div className="container mx-auto flex flex-col gap-6 px-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-mubas-gold">Contribute to MJASI</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Ready to share your research?</h2>
          </div>
          <Link href="/auth/register" className="inline-flex h-12 items-center justify-center gap-2 bg-mubas-gold px-6 text-sm font-bold text-mubas-dark-blue hover:bg-white">
            Submit manuscript <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  )
}

function ResourceLink({ href, icon, title, detail }: { href: string; icon: React.ReactNode; title: string; detail: string }) {
  return (
    <Link href={href} className="group min-h-48 border-r border-mubas-neutral bg-white p-6 transition-colors hover:bg-mubas-process-blue">
      <span className="text-mubas-process-blue [&>svg]:h-6 [&>svg]:w-6 group-hover:text-white">{icon}</span>
      <h3 className="mt-12 text-lg font-bold text-mubas-dark-blue group-hover:text-white">{title}</h3>
      <p className="mt-2 text-sm text-[#666666] group-hover:text-white/80">{detail}</p>
    </Link>
  )
}
