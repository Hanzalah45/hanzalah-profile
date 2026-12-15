import { CREDENTIAL, SAME_AS } from '@/lib/jsonld'
import Contact from '@/components/Contact'
import { withSocial } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { STACKS } from '@/lib/stacks'
import { posts } from '@/lib/posts'
import { SITE } from '@/lib/site'
import { breadcrumbLd } from '@/lib/jsonld'

export function generateStaticParams() {
  return STACKS.map((s) => ({ stack: s.slug }))
}

export async function generateMetadata({ params }) {
  const { stack } = await params
  const s = STACKS.find((x) => x.slug === stack)
  if (!s) return {}
  const title = `Stripe Developer for ${s.name} | Hanzalah Seikhai`
  return withSocial({
    title: { absolute: s.metaTitle || (title.length <= 60 ? title : `Stripe Developer for ${s.name}`) },
    description: `Hire Hanzalah Seikhai, a freelance Stripe developer for ${s.name}. Subscriptions, webhooks, Checkout and payment bug fixes in live apps.`,
    alternates: { canonical: `/stripe-developer/${s.slug}/` },
  })
}

export default async function StackPage({ params }) {
  const { stack } = await params
  const s = STACKS.find((x) => x.slug === stack)
  if (!s) notFound()
  const notes = s.notes.map((n) => posts.find((p) => p.slug === n)).filter(Boolean)
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `Stripe development for ${s.name}`,
        url: `__SITE__/stripe-developer/${s.slug}/`,
        description: s.intro,
        areaServed: 'Worldwide',
        provider: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
      },
      {
        '@type': 'FAQPage',
        mainEntity: s.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }
  return (
    <>
    <div className="wrap doc">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([
        { name: 'Home', url: '__SITE__/' },
        { name: 'Hire a Stripe developer', url: '__SITE__/stripe-developer/' },
        { name: s.name, url: `__SITE__/stripe-developer/${s.slug}/` },
      ])} />
      <Reveal as="h1" y={24}>Stripe developer for {s.name}</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>I am Hanzalah Seikhai. {s.intro}</Reveal>
      <Reveal className="cta" delay={0.12}>
        <a className="btn solid big" href={SITE.upwork}>Hire me on Upwork</a>
        <a className="btn ghost big" href="#contact">Send the error</a>
      </Reveal>
      <Reveal as="h2" className="sec">What I do in {s.name}</Reveal>
      <Reveal as="ul">{s.points.map((p) => <li key={p}>{p}</li>)}</Reveal>
      <Reveal as="h2" className="sec">{s.name} problems I fix</Reveal>
      <div className="faq">
        {s.problems.map(([t, p]) => (
          <Reveal key={t}><h3>{t}</h3><p>{p}</p></Reveal>
        ))}
      </div>
      <Reveal as="h2" className="sec">Proof</Reveal>
      <Reveal as="p"><a href={SITE.cert}>{SITE.certName}</a>. 50+ jobs completed and 35+ client reviews on <a href={SITE.upwork}>Upwork</a>, three client video testimonials on the <a href="/#clients">home page</a>, and case studies in the <a href="/#work">work section</a>.</Reveal>
      <Reveal as="h2" className="sec">Related notes</Reveal>
      <Reveal as="ul">{notes.map((n) => <li key={n.slug}><a href={`/blog/${n.slug}/`}>{n.listTitle}</a></li>)}</Reveal>
      <Reveal as="h2" className="sec">Questions</Reveal>
      <div className="faq">
        {s.faqs.map(([q, a]) => (
          <Reveal key={q}><h3>{q}</h3><p>{a}</p></Reveal>
        ))}
      </div>
      <Reveal as="h2" className="sec">Other stacks</Reveal>
      <Reveal as="ul">{STACKS.filter((x) => x.slug !== s.slug).map((x) => <li key={x.slug}><a href={`/stripe-developer/${x.slug}/`}>Stripe developer for {x.name}</a></li>)}</Reveal>
      <Reveal as="p">By job: <a href="/stripe-developer/subscriptions/">Stripe subscription developer</a>, <a href="/stripe-developer/stripe-connect/">Stripe Connect developer</a> and <a href="/stripe-developer/webhooks/">Stripe webhook developer</a>.</Reveal>
      <Reveal as="p">Also see <a href="/stripe-errors/">Stripe decline codes explained</a>, <a href="/payment-gateways/">PayPal, Square, Braintree and other payment gateways</a>, and every <a href="/services/">fixed-price service</a>.</Reveal>
    </div>
    <Contact />
    </>
  )
}
