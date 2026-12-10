import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GIGx — booking artiști pentru evenimente',
  description: '30 de minute până la prețul real. Booking artistic riguros, din 2005.',
  metadataBase: new URL('https://gigx.ro'),
  manifest: '/manifest.webmanifest',
  alternates: {
    canonical: 'https://gigx.ro',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'GIGx — booking artiști pentru evenimente',
    description: '30 de minute până la prețul real. Booking artistic riguros, din 2005.',
    url: 'https://gigx.ro',
    siteName: 'GIGx',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'GIGx — booking artiști pentru evenimente' }],
    locale: 'ro_RO',
    type: 'website',
  },
  appleWebApp: { capable: true, title: 'GIGx', statusBarStyle: 'black-translucent' },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'GIGx',
  url: 'https://gigx.ro',
  description: 'Booking artiști pentru evenimente. 30 de minute până la prețul real.',
  logo: 'https://gigx.ro/apple-touch-icon.png',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}