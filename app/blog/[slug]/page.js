import { notFound } from 'next/navigation'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { posts } from '@/lib/posts'
import { SITE } from '@/lib/site'

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  if (!p) return {}
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: `/blog/${slug}/` },
    authors: [{ name: 'Hanzalah Seikhai', url: '/about/' }],
    openGraph: { type: 'article', title: p.title, description: p.description, url: `/blog/${slug}/`, publishedTime: p.updated, authors: ['Hanzalah Seikhai'] },
  }
}

function postLd(p) {
  const url = `__SITE__/blog/${p.slug}/`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: p.h1,
        description: p.description,
        datePublished: p.published || p.updated,
        dateModified: p.updated,
        mainEntityOfPage: url,
        url,
        image: '__SITE__/og.jpg',
        inLanguage: 'en',
        about: ['Stripe', 'Payment integration'],
        author: {
          '@type': 'Person',
          name: 'Hanzalah Seikhai',
          url: '__SITE__/about/',
          jobTitle: 'Stripe Developer',
          sameAs: [SITE.upwork, SITE.linkedin, SITE.github],
        },
        publisher: { '@type': 'Person', name: 'Hanzalah Seikhai', url: '__SITE__/' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: '__SITE__/' },
          { '@type': 'ListItem', position: 2, name: 'Notes', item: '__SITE__/blog/' },
          { '@type': 'ListItem', position: 3, name: p.listTitle, item: url },
        ],
      },
    ],
  }
}

export default async function Post({ params }) {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  if (!p) notFound()
  const more = posts.filter((x) => x.slug !== slug).slice(0, 3)
  return (
    <div className="wrap">
      <JsonLd data={postLd(p)} />
      <article className="post">
        <Reveal as="p" className="kicker" y={10}>{p.kicker}</Reveal>
        <Reveal as="h1" y={22} delay={0.05}>{p.h1}</Reveal>
        <Reveal delay={0.12} dangerouslySetInnerHTML={{ __html: p.html }} />
        <Reveal as="p" className="kicker">
          Written by <a href="/about/">Hanzalah Seikhai</a>, Stripe developer. Hire me on <a href={SITE.upwork}>Upwork</a>.
        </Reveal>
        <h2>More notes</h2>
        <ul>
          {more.map((m) => <li key={m.slug}><a href={`/blog/${m.slug}/`}>{m.listTitle}</a></li>)}
        </ul>
      </article>
    </div>
  )
}
