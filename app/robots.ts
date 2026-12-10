import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/oferta', '/dashboard', '/kpi', '/api', '/login', '/signup'],
      },
    ],
    sitemap: 'https://gigx.ro/sitemap.xml',
  }
}
