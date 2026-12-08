import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { CREDENTIAL, SAME_AS, breadcrumbLd } from '@/lib/jsonld'
import { posts } from '@/lib/posts'
import { SITE } from '@/lib/site'
import { STACKS } from '@/lib/stacks'
import { JOB_LIST } from '@/lib/jobs'

const STEPS = [
  ['Send your stack and plans', 'Tell me your stack, your plans or how money should move, and what is broken today. I reply with the tier that fits, or a quote if it does not fit one.'],
  ['Fixed price agreed first', 'You order the fixed-price listing or accept a quote. On Upwork, the payment is held until you approve the work.'],
  ['Built in test mode', 'I work in your existing code and in Stripe test mode. You see working code at the first milestone, before anything goes live.'],
  ['Every path tested', 'I run the success path and the failure paths: failed cards, retries, refunds and cancellations, with the webhook events Stripe really sends.'],
  ['Live together, with notes', 'We switch to live keys together. You get written handover notes, so you or your next developer can run it without me.'],
]

export function jobMetadata(job) {
  return {
    title: { absolute: job.metaTitle },
    description: job.description,
    alternates: { canonical: `/stripe-developer/${job.slug}/` },
  }
}

export default function JobPage({ job }) {
  const url = `__SITE__/stripe-developer/${job.slug}/`
  const notes = job.notes.map((n) => posts.find((p) => p.slug === n)).filter(Boolean)
  const other = JOB_LIST.filter((j) => j.slug !== job.slug)
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: job.h1,
        serviceType: job.name,
        url,
        description: job.description,
        areaServed: 'Worldwide',
        provider: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
        offers: job.packages.map(([tier, price]) => ({
          '@type': 'Offer',
          name: `${job.name}, ${tier}`,
          price: price.replace('$', ''),
          priceCurrency: 'USD',
          url: job.listing,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: job.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }
  return (
    <div className="wrap doc">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([
        { name: 'Home', url: '__SITE__/' },
        { name: 'Hire a Stripe developer', url: '__SITE__/stripe-developer/' },
        { name: job.name, url },
      ])} />
      <Reveal as="h1" y={24}>{job.h1}</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>I am Hanzalah Seikhai, a <a href={SITE.cert}>{SITE.certName}</a> and a <a href={SITE.certBilling}>{SITE.certBillingName}</a>. {job.lead}</Reveal>
      <Reveal className="cta" delay={0.12}>
        <a className="btn solid big" href={job.listing}>See the fixed-price listing</a>
        <a className="btn ghost big" href="/#contact">Ask a question first</a>
      </Reveal>

      <Reveal as="h2" className="sec">What you get</Reveal>
      <Reveal as="ul">{job.get.map((g) => <li key={g}>{g}</li>)}</Reveal>

      <Reveal as="h2" className="sec">Problems I fix</Reveal>
      <div className="faq">
        {job.problems.map(([t, p, note]) => {
          const n = note && posts.find((x) => x.slug === note)
          return (
            <Reveal key={t}>
              <h3>{t}</h3>
              <p>{p}{n ? <> Read more: <a href={`/blog/${n.slug}/`}>{n.listTitle}</a>.</> : null}</p>
            </Reveal>
          )
        })}
      </div>

      <Reveal as="h2" className="sec">{job.explainTitle}</Reveal>
      <Reveal as="p">{job.explainIntro}</Reveal>
      <Reveal as="ul">{job.explain.map(([k, v]) => <li key={k}><b>{k}</b>: {v}</li>)}</Reveal>
      {job.explainAfter ? <Reveal as="p">{job.explainAfter}</Reveal> : null}

      <Reveal as="h2" className="sec">{job.eventsTitle}</Reveal>
      <Reveal as="p">Each event is checked against its signature and handled once, even when Stripe sends it again: {job.events.map((e, i) => <span key={e}><code>{e}</code>{i < job.events.length - 1 ? ', ' : '.'}</span>)}</Reveal>

      <Reveal as="h2" className="sec">How a project works</Reveal>
      <ol className="steps2">
        {STEPS.map(([t, p], i) => (
          <Reveal as="li" key={t} delay={i * 0.06}>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <div><h3>{t}</h3><p>{p}</p></div>
          </Reveal>
        ))}
      </ol>

      <Reveal as="h2" className="sec">Fixed prices</Reveal>
      <Reveal as="p">These are the packages on my Upwork listing, <a href={job.listing}>{job.listingLabel}</a>. Delivery time starts when I have your requirements.</Reveal>
      <Reveal as="ul">{job.packages.map(([tier, price, days, text]) => <li key={tier}><b>{tier}, {price}, {days}</b>: {text}</li>)}</Reveal>
      <Reveal as="p">{job.notIncluded}</Reveal>
      {job.laravel ? <Reveal as="p">On Laravel or PHP? Use the <a href={job.laravel}>Stripe or PayPal in Laravel listing</a> instead.</Reveal> : null}
      <Reveal as="p">Prefer another platform? You can also hire me on <a href={SITE.fiverr}>Fiverr</a> or <a href={SITE.contra}>Contra</a>. All my fixed-price work is on the <a href="/services/">services page</a>.</Reveal>

      <Reveal as="h2" className="sec">Proof</Reveal>
      <Reveal as="ul">
        {job.proof.map((p) => <li key={p}>{p}</li>)}
        <li><a href={SITE.cert}>{SITE.certName}</a>, credential ID {SITE.certId}, issued by Stripe after an exam and an integration coding challenge.</li>
        <li><a href={SITE.certBilling}>{SITE.certBillingName}</a>, credential ID {SITE.certBillingId}, issued by Stripe on 7 December 2026 after an integration coding challenge on Stripe Billing.</li>
        <li>50+ jobs completed and 35+ client reviews on <a href={SITE.upwork}>Upwork</a>, plus three client video testimonials on the <a href="/#clients">home page</a>.</li>
      </Reveal>

      <Reveal as="h2" className="sec">Related notes</Reveal>
      <Reveal as="ul">{notes.map((n) => <li key={n.slug}><a href={`/blog/${n.slug}/`}>{n.listTitle}</a></li>)}</Reveal>

      <Reveal as="h2" className="sec">Questions</Reveal>
      <div className="faq">
        {job.faqs.map(([q, a]) => (
          <Reveal key={q}><h3>{q}</h3><p>{a}</p></Reveal>
        ))}
      </div>

      <Reveal as="h2" className="sec">More ways I can help</Reveal>
      <Reveal as="ul">
        {other.map((o) => <li key={o.slug}><a href={`/stripe-developer/${o.slug}/`}>{o.h1}</a></li>)}
        <li><a href="/stripe-developer/webhooks/">Stripe webhook developer for live apps</a></li>
        <li><a href="/stripe-developer/">Stripe developer for hire</a>, by job and by stack</li>
        <li><a href="/payment-gateways/">PayPal, Square, Braintree and other payment gateways</a></li>
        <li><a href="/stripe-errors/">Stripe decline codes explained</a></li>
      </Reveal>
      <Reveal as="p">By stack: {STACKS.map((s, i) => <span key={s.slug}><a href={`/stripe-developer/${s.slug}/`}>{s.name}</a>{i < STACKS.length - 1 ? ', ' : '.'}</span>)}</Reveal>
    </div>
  )
}
