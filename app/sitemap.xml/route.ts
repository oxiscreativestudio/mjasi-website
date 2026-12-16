import { NextResponse } from 'next/server'
import { getSitemapEntries } from '@/lib/sitemap'

export async function GET() {
  const pages = await getSitemapEntries()

  const urls = pages
    .map(
      (page) => `  <url>\n    <loc>${page.url}</loc>\n    <lastmod>${new Date(page.lastModified || Date.now()).toISOString()}</lastmod>\n    <changefreq>${page.changeFrequency || 'monthly'}</changefreq>\n    <priority>${page.priority || 0.7}</priority>\n  </url>`
    )
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  })
}
