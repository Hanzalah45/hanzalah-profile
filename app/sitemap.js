import { SITE_URL } from '@/lib/site'
import { posts } from '@/lib/posts'

export const dynamic = 'force-static'

export default function sitemap() {
  const last = '2026-12-01'
  return [
    { url: `${SITE_URL}/`, lastModified: last },
    { url: `${SITE_URL}/services/`, lastModified: last },
    { url: `${SITE_URL}/blog/`, lastModified: last },
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}/`, lastModified: last })),
  ]
}
