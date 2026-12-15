import { CREDENTIAL, SAME_AS } from '@/lib/jsonld'
import Contact from '@/components/Contact'
import { withSocial } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { GATEWAYS } from '@/lib/gateways'
import { posts } from '@/lib/posts'
import { SITE } from '@/lib/site'
import { breadcrumbLd } from '@/lib/jsonld'

export function generateStaticParams() {
  return GATEWAYS.map((g) => ({ gateway: g.slug }))
}

export async function generateMetadata({ params }) {
  const { gateway } = await params
  const g = GATEWAYS.find((x) => x.slug === gateway)
  if (!g) return {}
  const title = `${g.name} Integration Developer for Hire | Hanzalah Seikhai`
  return withSocial({
    title: { absolute: title.length <= 60 ? title : `${g.name} Integration Developer for Hire` },
    description: g.desc,
    alternates: { canonical: `/payment-gateways/${g.slug}/` },
  })
}

export default async function GatewayPage({ params }) {
  const { gateway } = await params
  const g = GATEWAYS.find((x) => x.slug === gateway)
  if (!g) notFound()
  const notes = g.notes.map((n) => posts.find((p) => p.slug === n)).filter(Boolean)
  const others = GATEWAYS.filter((x) => x.slug !== g.slug)
  const url = `__SITE__/payment-gateways/${g.slug}/`
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${g.name} integration`,
        serviceType: 'Payment gateway integration',
        url,
        description: g.intro,
        areaServed: 'Worldwide',
        provider: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
      },
      {
        '@type': 'FAQPage',
        mainEntity: g.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }
  return (
    <>
    <div className="wrap doc gw">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([
        { name: 'Home', url: '__SITE__/' },
        { name: 'Payment gateways', url: '__SITE__/payment-gateways/' },
        { name: g.name, url },
      ])} />
      <Reveal as="h1" y={24}>{g.name} integration developer</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>I am Hanzalah Seikhai. {g.intro}</Reveal>
      <Reveal className="cta" delay={0.12}>
        <a className="btn solid big" href={SITE.upwork}>Hire me on Upwork</a>
        <a className="btn ghost big" href="#contact">Send the error</a>
      </Reveal>

      <Reveal as="h2" className="sec">How a safe {g.name} payment works</Reveal>
      <Reveal as="ol">{g.flow.map((s) => <li key={s}>{s}</li>)}</Reveal>

      <Reveal as="h2" className="sec">{g.name} problems I fix</Reveal>
      <div className="faq">
        {g.problems.map(([t, p]) => (
          <Reveal key={t}><h3>{t}</h3><p>{p}</p></Reveal>
        ))}
      </div>

      <Reveal as="h2" className="sec">{g.name} webhooks</Reveal>
      <Reveal as="p"><b>Verify it.</b> {g.webhook.verify}</Reveal>
      <Reveal as="p"><b>Accept it and skip repeats.</b> {g.webhook.ack}</Reveal>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Event</th><th>What to do</th></tr></thead>
          <tbody>
            {g.webhook.events.map(([e, m]) => (
              <tr key={e}><td><code>{e}</code></td><td>{m}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <Reveal as="h2" className="sec">Before going live</Reveal>
      <Reveal as="ul">{g.golive.map((s) => <li key={s}>{s}</li>)}</Reveal>
      <Reveal as="p">Official documentation: {g.docs.map(([label, href], i) => <span key={href}>{i > 0 ? ', ' : ''}<a href={href} rel="noopener">{label}</a></span>)}.</Reveal>

      <Reveal as="h2" className="sec">Proof</Reveal>
      <Reveal as="ul">
        <li><a href={SITE.cert}>{SITE.certName} (credential ID 202677013)</a> and <a href={SITE.certBilling}>{SITE.certBillingName} (credential ID 203051883)</a>. My server side habits come from Stripe work: confirm on the server, verify webhooks, handle repeats.</li>
        <li>50+ jobs completed and 35+ client reviews on <a href={SITE.upwork}>Upwork</a>, plus three client video testimonials on the <a href="/#clients">home page</a>.</li>
      </Reveal>

      <Reveal as="h2" className="sec">Related notes</Reveal>
      <Reveal as="ul">{notes.map((n) => <li key={n.slug}><a href={`/blog/${n.slug}/`}>{n.listTitle}</a></li>)}</Reveal>

      <Reveal as="h2" className="sec">Questions</Reveal>
      <div className="faq">
        {g.faqs.map(([q, a]) => (
          <Reveal key={q}><h3>{q}</h3><p>{a}</p></Reveal>
        ))}
      </div>

      <Reveal as="h2" className="sec">Other gateways</Reveal>
      <Reveal as="ul">
        <li><a href="/stripe-developer/">Stripe developer for hire</a>, my main work</li>
        {others.map((x) => <li key={x.slug}><a href={`/payment-gateways/${x.slug}/`}>{x.name} integration developer</a></li>)}
      </Reveal>
      <Reveal as="p">See the <a href="/payment-gateways/">payment gateway integration overview</a> and every <a href="/services/">fixed-price service</a>.</Reveal>
    </div>
    <Contact />
    </>
  )
}
