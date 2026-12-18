import Link from "next/link"
import Image from "next/image"
import { MapPin, Mail } from "@/components/ui/icons"
import { MjasiLogo } from "@/components/shared/mjasi-logo"
import { JournalIdentity } from "@/components/shared/journal-identity"

export function PublicFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-mubas-dark-blue text-white">
      <div className="container mx-auto px-4 pt-12 lg:px-8 lg:pt-16">
        
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 pb-8 border-b border-white/30">
          <FooterColumn title="Discover">
            <Link href="/articles">Articles</Link>
            <Link href="/issues">Journals</Link>
            <Link href="/search">Research search</Link>
            <Link href="/news">News & announcements</Link>
          </FooterColumn>

          <FooterColumn title="Services">
            <Link href="/authors">Author services</Link>
            <Link href="/editorial-team">Editorial team</Link>
            <Link href="/apply">Join the journal</Link>
            <Link href="/contact">Partnerships</Link>
          </FooterColumn>

          <FooterColumn title="Guidelines">
            <Link href="/authors/guidelines">For authors</Link>
            <Link href="/reviewers/guidelines">For reviewers</Link>
            <Link href="/policies/peer-review">Peer review</Link>
            <Link href="/policies/open-access">Open access</Link>
          </FooterColumn>

          <FooterColumn title="Company">
            <Link href="/about">About MJASI</Link>
            <Link href="/about/history">Our history</Link>
            <Link href="/editorial-team">Editorial board</Link>
            <Link href="/contact">Contact us</Link>
          </FooterColumn>

          <FooterColumn title="Support">
            <Link href="/support">Help centre</Link>
            <Link href="/authors/fees">Publication fees</Link>
            <a className="flex items-center gap-2" href="mailto:mjasi@mubas.ac.mw"><Mail className="h-4 w-4 shrink-0 text-mubas-process-blue" />Email MJASI</a>
            <span className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mubas-process-blue" />Blantyre, Malawi</span>
          </FooterColumn>
        </div>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-row items-center gap-3 shrink-0">
            <Image
              src="/mubas/mubas-logo.png"
              alt="MUBAS"
              width={48}
              height={48}
              className="h-16 w-16 shrink-0"
            />
            <MjasiLogo type="horizontal" color="inverse" width={135} alt="MJASI" className="h-16" />
          </div>

          <JournalIdentity
            variant="dark"
            align="right"
            showPublisher
            showSocial
            className="w-full md:w-auto"
          />
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-white/30 py-6 text-xs text-[#53627b] md:flex-row md:items-center md:justify-between">
          <div className="flex text-white flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <p>© {currentYear} Malawi University of Business and Applied Sciences. All rights reserved.</p>
          </div>
          <nav className="text-white flex flex-wrap gap-x-5 gap-y-2" aria-label="Legal navigation">
            <Link href="/policies/ethics" className="hover:text-mubas-process-blue">Publication Ethics</Link>
            <Link href="/privacy" className="hover:text-mubas-process-blue">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-mubas-process-blue">Terms and Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 text-sm font-semibold text-mubas-gold">{title}</h2>
      <nav className="flex flex-col gap-3 text-sm text-white [&>a]:transition-colors [&>a:hover]:text-mubas-process-blue">{children}</nav>
    </div>
  )
}
