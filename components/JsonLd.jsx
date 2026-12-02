import { SITE_URL } from '@/lib/site'

export default function JsonLd({ data }) {
  const json = (typeof data === 'string' ? data : JSON.stringify(data)).replaceAll('__SITE__', SITE_URL).replace(/\/blog\/([a-z0-9-]+)\.html/g, '/blog/$1/')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
