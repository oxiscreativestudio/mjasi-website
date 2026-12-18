import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/contexts/auth-context"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"
import localFont from "next/font/local"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo"
import { SITE_CONFIG } from "@/lib/constants"

const publicSans = localFont({
  src: [
    { path: "../fonts/PublicSans_Complete/Fonts/WEB/fonts/PublicSans-Variable.woff2", weight: "100 700", style: "normal" },
    { path: "../fonts/PublicSans_Complete/Fonts/WEB/fonts/PublicSans-VariableItalic.woff2", weight: "100 700", style: "italic" },
  ],
  display: "swap",
  variable: "--font-public-sans",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Applied Sciences Research at MUBAS`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [...SITE_CONFIG.KEYWORDS],
  icons: { icon: [{ url: "/brand-assets/mjasi-logos/mjasi-brandmark-primary.svg", type: "image/svg+xml" }] },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_MW",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  other: {
    citation_journal_title: SITE_NAME,
    citation_issn: SITE_CONFIG.ISSN_ONLINE,
    citation_publisher: SITE_CONFIG.PUBLISHER,
  },
}

import { SWRConfig } from "swr"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${publicSans.className} ${publicSans.variable}`} suppressHydrationWarning>
        <SWRConfig
          value={{
            revalidateOnFocus: true,
            revalidateIfStale: true,
            dedupingInterval: 5000,
          }}
        >
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </SWRConfig>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: SITE_NAME,
                  url: SITE_URL,
                  logo: `${SITE_URL}/brand-assets/mjasi-logos/mjas-horizontal-logo-primary.svg`,
                  parentOrganization: {
                    "@type": "CollegeOrUniversity",
                    name: SITE_CONFIG.PUBLISHER,
                  },
                },
                {
                  "@type": "Periodical",
                  name: SITE_NAME,
                  alternateName: SITE_CONFIG.SHORT_NAME,
                  url: SITE_URL,
                  issn: [SITE_CONFIG.ISSN_ONLINE, SITE_CONFIG.ISSN_PRINT],
                  publisher: {
                    "@type": "CollegeOrUniversity",
                    name: SITE_CONFIG.PUBLISHER,
                  },
                },
                {
                  "@type": "WebSite",
                  name: SITE_NAME,
                  url: SITE_URL,
                  inLanguage: "en",
                  publisher: { "@type": "Organization", name: SITE_NAME },
                },
              ],
            }),
          }}
        />
        <Analytics />
      </body>
    </html>
  )
}
