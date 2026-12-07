import { withSocial } from '@/lib/seo'
import { Reveal } from '@/components/Motion'
import { posts } from '@/lib/posts'
import JsonLd from '@/components/JsonLd'
import { breadcrumbLd, personRef } from '@/lib/jsonld'

export const metadata = withSocial({
  title: 'Notes on Stripe payment bugs',
  description: 'Notes on Stripe webhooks, subscriptions, Connect, decline codes and PayPal by Stripe Professional Payments and Billing Developer Hanzalah Seikhai, with checks in order.',
  alternates: { canonical: '/blog/' },
})

const ld = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': '__SITE__/blog/#blog',
  url: '__SITE__/blog/',
  name: 'Notes on Stripe payment bugs',
  author: personRef,
  publisher: personRef,
  blogPost: posts.map((p) => ({ '@type': 'TechArticle', '@id': `__SITE__/blog/${p.slug}/#article`, headline: p.h1, url: `__SITE__/blog/${p.slug}/`, dateModified: p.updated })),
}

export default function Blog() {
  return (
    <div className="wrap doc">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', url: '__SITE__/' }, { name: 'Notes', url: '__SITE__/blog/' }])} />
      <Reveal as="h1" y={24}>Notes on Stripe and payment bugs</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        Short write-ups of the Stripe payment problems I fix most often, with the checks in the order I run them.
      </Reveal>
      <div className="svc">
        {posts.map((p, i) => (
          <Reveal as="a" key={p.slug} href={`/blog/${p.slug}/`} delay={i * 0.07}>
            <h2>{p.listTitle}</h2>
            <p>{p.listText}</p>
            <span>Read &rarr;</span>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
