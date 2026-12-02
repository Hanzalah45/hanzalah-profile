import { notFound } from 'next/navigation'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { posts } from '@/lib/posts'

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
    openGraph: { type: 'article', title: p.title, description: p.description, url: `/blog/${slug}/` },
  }
}

export default async function Post({ params }) {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  if (!p) notFound()
  return (
    <div className="wrap">
      {p.ld.map((l, i) => <JsonLd key={i} data={l} />)}
      <article className="post">
        <Reveal as="p" className="kicker" y={10}>{p.kicker}</Reveal>
        <Reveal as="h1" y={22} delay={0.05}>{p.h1}</Reveal>
        <Reveal delay={0.12} dangerouslySetInnerHTML={{ __html: p.html }} />
      </article>
    </div>
  )
}
