import { SITE_URL } from '@/lib/site'
import { posts } from '@/lib/posts'
import { DETAILED } from '@/lib/stripeErrors'
import { STACKS } from '@/lib/stacks'

export const dynamic = 'force-static'

// Pages use the build date. Posts use their own "updated" date in lib/posts.js, change it when a post changes.
export default function sitemap() {
  const built = new Date().toISOString()
  const latestPost = posts.map((p) => p.updated).sort().pop() || built
  return [
    { url: `${SITE_URL}/`, lastModified: built },
    { url: `${SITE_URL}/services/`, lastModified: built },
    { url: `${SITE_URL}/about/`, lastModified: built },
    { url: `${SITE_URL}/stripe-developer/`, lastModified: built },
    { url: `${SITE_URL}/blog/`, lastModified: latestPost },
    ...STACKS.map((x) => ({ url: `${SITE_URL}/stripe-developer/${x.slug}/`, lastModified: built })),
    { url: `${SITE_URL}/stripe-errors/`, lastModified: built },
    ...DETAILED.map((d) => ({ url: `${SITE_URL}/stripe-errors/${d.code}/`, lastModified: built })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}/`, lastModified: p.updated })),
  ]
}
