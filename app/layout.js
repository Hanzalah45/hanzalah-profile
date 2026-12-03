import './globals.css'
import { Providers } from '@/components/Motion'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Fab from '@/components/Fab'
import Cursor from '@/components/Cursor'
import { SITE_URL, TITLE, DESCRIPTION } from '@/lib/site'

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
    images: [{ url: '/og.jpg', width: 1100, height: 1365, alt: 'Hanzalah Seikhai, Stripe developer' }],
  },
  twitter: { card: 'summary_large_image' },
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
        <Providers>
          <Nav />
          <main id="top">{children}</main>
          <Footer />
          <Fab />
          <Cursor />
        </Providers>
      </body>
    </html>
  )
}
