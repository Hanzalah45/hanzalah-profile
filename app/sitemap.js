import { SITE_URL } from '@/lib/site'
import { posts } from '@/lib/posts'
import { DETAILED } from '@/lib/stripeErrors'
import { STACKS } from '@/lib/stacks'
import { GATEWAYS } from '@/lib/gateways'

export const dynamic = 'force-static'

// Pages use PAGES_UPDATED. Change it when page content changes, not on every build, so Google can trust lastmod.
// Posts use their own "updated" date in lib/posts.js, change it when a post changes.
const PAGES_UPDATED = '2026-12-06'
export default function sitemap() {
  const built = PAGES_UPDATED
  const latestPost = posts.map((p) => p.updated).sort().pop() || built
  return [
    { url: `${SITE_URL}/`, lastModified: '2026-12-08' },
    { url: `${SITE_URL}/services/`, lastModified: built },
    { url: `${SITE_URL}/about/`, lastModified: built },
    { url: `${SITE_URL}/stripe-developer/`, lastModified: '2026-12-08' },
    { url: `${SITE_URL}/stripe-developer/subscriptions/`, lastModified: built },
    { url: `${SITE_URL}/stripe-developer/stripe-connect/`, lastModified: built },
    { url: `${SITE_URL}/stripe-developer/webhooks/`, lastModified: '2026-12-08' },
    { url: `${SITE_URL}/blog/`, lastModified: latestPost },
    ...STACKS.map((x) => ({ url: `${SITE_URL}/stripe-developer/${x.slug}/`, lastModified: built })),
    { url: `${SITE_URL}/payment-gateways/`, lastModified: built },
    ...GATEWAYS.map((g) => ({ url: `${SITE_URL}/payment-gateways/${g.slug}/`, lastModified: built })),
    { url: `${SITE_URL}/stripe-errors/`, lastModified: '2026-12-07' },
    { url: `${SITE_URL}/tools/`, lastModified: '2026-12-07' },
    { url: `${SITE_URL}/tools/stripe-webhook-signature-checker/`, lastModified: '2026-12-07' },
    { url: `${SITE_URL}/tools/stripe-test-cards/`, lastModified: '2026-12-15' },
    ...DETAILED.map((d) => ({ url: `${SITE_URL}/stripe-errors/${d.code}/`, lastModified: d.updated || built })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}/`, lastModified: p.updated })),
  ]
}
