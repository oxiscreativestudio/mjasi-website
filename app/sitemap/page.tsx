import { PublicNavbar } from '@/components/layout/public-navbar'
import { PublicFooter } from '@/components/layout/public-footer'
import Link from 'next/link'

export const metadata = {
  title: 'Sitemap - MJASI',
  description: 'Sitemap for Malawi Journal of Applied Sciences and Innovation (MJASI)',
}

export default function SitemapPage() {
  const sections: { title: string; path: string }[] = [
    { title: 'Home', path: '/' },
    { title: 'Home', path: '/home' },
    { title: 'About', path: '/about' },
    { title: 'Aims & Scope', path: '/about/aims-scope' },
    { title: 'History', path: '/about/history' },
    { title: 'Indexing & Abstracting', path: '/about/indexing' },
    { title: 'Announcements', path: '/announcements' },
    { title: 'Subscribe to Announcements', path: '/announcements/subscribe' },
    { title: 'Apply', path: '/apply' },
    { title: 'Author Guide', path: '/apply/guide' },
    { title: 'Copyright & Licensing', path: '/apply/copyright-and-licensing' },
    { title: 'Publisher Responsibilities', path: '/apply/publisher-responsibilities' },
    { title: 'Transparency', path: '/apply/transparency' },
    { title: 'Articles', path: '/articles' },
    { title: 'Article Details', path: '/articles/{slug}' },
    { title: 'Authors', path: '/authors' },
    { title: 'Author Fees', path: '/authors/fees' },
    { title: 'Author Guidelines', path: '/authors/guidelines' },
    { title: 'Submission Process', path: '/authors/submission' },
    { title: 'Contact', path: '/contact' },
    { title: 'Editorial Team', path: '/editorial-team' },
    { title: 'Editor-in-Chief', path: '/editorial-team/editor-in-chief' },
    { title: 'Issues', path: '/issues' },
    { title: 'Issue Details', path: '/issues/{slug}' },
    { title: 'News', path: '/news' },
    { title: 'News Details', path: '/news/{slug}' },
    { title: 'Publication Ethics', path: '/policies/ethics' },
    { title: 'Open Access Policy', path: '/policies/open-access' },
    { title: 'Peer Review Policy', path: '/policies/peer-review' },
    { title: 'Plagiarism Policy', path: '/policies/plagiarism' },
    { title: 'Reviewer Activation', path: '/reviewer/activate' },
    { title: 'Reviewer Ethics', path: '/reviewers/ethics' },
    { title: 'Reviewer Guidelines', path: '/reviewers/guidelines' },
    { title: 'Become a Reviewer', path: '/reviewers/volunteer' },
    { title: 'Search', path: '/search' },
    { title: 'Support', path: '/support' },
    { title: 'Terms of Service', path: '/terms' },
    { title: 'Privacy Policy', path: '/privacy' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <PublicNavbar />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Sitemap</h1>
          <p className="text-gray-600 mb-8">A human-friendly index of public pages on this site.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sections.map((s) => (
              <Link
                key={s.path}
                href={s.path.includes('{slug}') ? s.path.replace('/{slug}', '') : s.path}
                className="p-4 border rounded hover:shadow"
              >
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.path}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  )
}
