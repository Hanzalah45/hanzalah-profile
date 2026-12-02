import { Reveal } from '@/components/Motion'
import { posts } from '@/lib/posts'

export const metadata = {
  title: 'Notes on Stripe payment bugs',
  description: 'Short write-ups of the Stripe payment problems I fix most often, with the checks in the order I run them.',
  alternates: { canonical: '/blog/' },
}

export default function Blog() {
  return (
    <div className="wrap doc">
      <Reveal as="h1" y={24}>Notes</Reveal>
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
