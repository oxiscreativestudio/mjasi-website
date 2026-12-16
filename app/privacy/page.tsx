import { PublicNavbar } from '@/components/layout/public-navbar'
import { PublicFooter } from '@/components/layout/public-footer'
import { Card, CardContent } from '@/components/ui/card'

export const metadata = {
  title: 'Privacy Policy - MJASI',
  description: 'Privacy policy for Malawi Journal of Applied Sciences and Innovation',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <PublicNavbar />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-gray-600 mb-6">Last updated: August 2026</p>

          <Card>
            <CardContent>
              <section className="prose prose-sm">
                <h2>Information We Collect</h2>
                <p>We collect information you provide during registration and use of the site, including name, email, and submission data.</p>

                <h2>How We Use Information</h2>
                <p>We use information to provide the service, send notifications, and improve the platform.</p>

                <h2>Third-Party Services</h2>
                <p>We may use third-party providers for email delivery, analytics, and hosting. Their privacy practices apply to the data they process.</p>

                <h2>Contact</h2>
                <p>If you have questions about privacy, contact us via the contact page.</p>
              </section>
            </CardContent>
          </Card>
        </div>
      </main>

      <PublicFooter />
    </div>
  )
}
