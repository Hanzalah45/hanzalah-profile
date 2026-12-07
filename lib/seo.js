// Adds Open Graph and Twitter tags that match the page's own title, description and URL.
// Without this, pages inherit the home page's og:title, og:description and og:url from app/layout.js.
const NAME = 'Hanzalah Seikhai'
export const OG_IMAGE = { url: '/og-card.jpg', width: 1200, height: 630, alt: 'Hanzalah Seikhai, Stripe Professional Payments and Billing Developer' }

export function withSocial(meta, og = {}) {
  const title = typeof meta.title === 'string' ? `${meta.title} | ${NAME}` : meta.title?.absolute
  const url = meta.alternates?.canonical
  return {
    ...meta,
    openGraph: { type: 'website', siteName: NAME, locale: 'en_US', title, description: meta.description, url, images: [OG_IMAGE], ...og },
    twitter: { card: 'summary_large_image', title, description: meta.description, images: [OG_IMAGE.url] },
  }
}
