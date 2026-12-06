import { withSocial } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { breadcrumbLd, CREDENTIAL, SAME_AS } from '@/lib/jsonld'
import { posts } from '@/lib/posts'
import { SITE } from '@/lib/site'
import { topicOf, relatedPosts } from '@/lib/topics'

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  if (!p) return {}
  return withSocial({
    title: { absolute: p.metaTitle || p.title },
    description: p.description,
    alternates: { canonical: `/blog/${slug}/` },
    authors: [{ name: 'Hanzalah Seikhai', url: '/about/' }],
  }, { type: 'article', publishedTime: p.published || p.updated, modifiedTime: p.updated, authors: ['Hanzalah Seikhai'] })
}

function postLd(p) {
  const url = `__SITE__/blog/${p.slug}/`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        name: p.h1,
        headline: p.h1,
        description: p.description,
        datePublished: p.published || p.updated,
        dateModified: p.updated,
        mainEntityOfPage: url,
        url,
        image: '__SITE__/og-card.jpg',
        inLanguage: 'en',
        about: ['Stripe', 'Payment integration'],
        author: {
          '@type': 'Person',
          '@id': '__SITE__/#person',
          name: 'Hanzalah Seikhai',
          url: '__SITE__/',
          jobTitle: 'Stripe Professional Payments Developer',
          hasCredential: CREDENTIAL,
          sameAs: SAME_AS,
        },
        publisher: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/' },
      },
    ],
  }
}

export default async function Post({ params }) {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  if (!p) notFound()
  const more = relatedPosts(slug, posts)
  const hire = topicOf(slug).hire
  return (
    <div className="wrap">
      <JsonLd data={postLd(p)} />
      <JsonLd data={breadcrumbLd([
        { name: 'Home', url: '__SITE__/' },
        { name: 'Notes', url: '__SITE__/blog/' },
        { name: p.listTitle, url: `__SITE__/blog/${p.slug}/` },
      ])} />
      <article className="post">
        <Reveal as="p" className="kicker" y={10}>{p.kicker}</Reveal>
        <Reveal as="h1" y={22} delay={0.05}>{p.h1}</Reveal>
        <Reveal delay={0.12} dangerouslySetInnerHTML={{ __html: p.html }} />
        <Reveal as="p" className="kicker">
          Written by <a href="/about/">Hanzalah Seikhai</a>, Stripe developer. Hire me on <a href={SITE.upwork}>Upwork</a>.
        </Reveal>
        <p>Need this fixed or built in your app? See my page as a <a href={hire.href}>{hire.label}</a>, or the full list of <a href="/services/">payment services</a>.</p>
        <h2>More notes</h2>
        <ul>
          {more.map((m) => <li key={m.slug}><a href={`/blog/${m.slug}/`}>{m.listTitle}</a></li>)}
        </ul>
      </article>
    </div>
  )
}
