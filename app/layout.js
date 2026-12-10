import './globals.css'
import { Providers } from '@/components/Motion'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Fab from '@/components/Fab'
import Cursor from '@/components/Cursor'
import { SITE_URL, TITLE, DESCRIPTION } from '@/lib/site'
import { OG_IMAGE } from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import { PERSON } from '@/lib/jsonld'
import { Analytics } from '@vercel/analytics/next'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s | Hanzalah Seikhai' },
  description: DESCRIPTION,
  alternates: { canonical: '/', types: { 'application/rss+xml': '/feed.xml' } },
  openGraph: {
    type: 'website',
    siteName: 'Hanzalah Seikhai',
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
  authors: [{ name: 'Hanzalah Seikhai', url: SITE_URL + '/about/' }],
  creator: 'Hanzalah Seikhai',
  category: 'technology',
  robots: { index: true, follow: true },
  verification: { google: 'kd9S4SPVNPCU-o4z0JK72I5DXgogPL6c2y_OHaUVvx0' },
}

export const viewport = { themeColor: '#0F5C46', width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="font" type="font/woff2" href="/fonts/geist-latin-wght-normal.woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/archivo-latin-standard-normal.woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <JsonLd data={{ '@context': 'https://schema.org', ...PERSON }} />
        <Providers>
          <Nav />
          <main id="top">{children}</main>
          <Footer />
          <Fab />
          <Cursor />
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
