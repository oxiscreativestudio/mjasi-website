import { PublicNavbar } from '@/components/layout/public-navbar'
import { PublicFooter } from '@/components/layout/public-footer'
import { Card, CardContent } from '@/components/ui/card'

export const metadata = {
  title: 'Terms of Service - MJASI',
  description: 'Terms of service for Malawi Journal of Applied Sciences and Innovation',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <PublicNavbar />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Terms of Service</h1>
          <p className="text-gray-600 mb-6">Last updated: August 2026</p>

          <Card>
            <CardContent>
              <section className="prose prose-sm">
                <h2>1. Acceptance of Terms</h2>
                <p>By using this website you agree to these Terms of Service. If you do not agree, please do not use the site.</p>

                <h2>2. Use of the Service</h2>
                <p>You may use the platform for lawful academic and professional purposes. You are responsible for any content you submit.</p>

                <h2>3. Intellectual Property</h2>
                <p>All content provided by the site is the property of the site owners or licensed to them.</p>

                <h2>4. Limitations and Liability</h2>
                <p>The site is provided as-is. We are not liable for indirect or consequential damages.</p>

                <h2>Contact</h2>
                <p>For questions about these terms, contact the editorial office via the contact page.</p>
              </section>
            </CardContent>
          </Card>
        </div>
      </main>

      <PublicFooter />
    </div>
  )
}
