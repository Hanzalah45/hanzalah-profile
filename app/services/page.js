import { withSocial } from '@/lib/seo'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { servicesLd, breadcrumbLd } from '@/lib/jsonld'
import { ALL_SERVICES, AROUND, STEPS, FAQ, SITE } from '@/lib/site'

export const metadata = withSocial({
  title: 'Stripe Development Services',
  description: 'Stripe webhook and payment bug fixes, subscription billing, Stripe Connect, PayPal and custom gateways in Laravel, PHP and Node.js apps. Fixed-price on Upwork.',
  alternates: { canonical: '/services/' },
})

export default function Services() {
  return (
    <div className="wrap doc">
      {servicesLd.map((l, i) => <JsonLd key={i} data={l} />)}
      <JsonLd data={breadcrumbLd([{ name: 'Home', url: '__SITE__/' }, { name: 'Services', url: '__SITE__/services/' }])} />
      <Reveal as="h1" y={24}>Stripe development services</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        I fix and build Stripe, PayPal and custom payment gateway integrations inside existing Laravel, PHP, Node.js and React apps. Each service below is a fixed-price listing on Upwork.
      </Reveal>
      <div className="svc">
        {ALL_SERVICES.map((s, i) => (
          <Reveal as="a" key={s.title} href={s.href} delay={(i % 4) * 0.05}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <span>{s.cta} &rarr;</span>
          </Reveal>
        ))}
      </div>

      <Reveal as="p">
        The two biggest jobs have their own pages, with how a project runs and real examples: <a href="/stripe-developer/subscriptions/">Stripe subscription billing</a> and <a href="/stripe-developer/stripe-connect/">Stripe Connect for marketplaces</a>.
      </Reveal>

      <Reveal as="h2" className="sec">Around the payment</Reveal>
      <div className="svc plain">
        {AROUND.map((a) => (
          <Reveal key={a.title}>
            <h3>{a.title}</h3>
            <p>{a.text}{a.link ? <> <a href={a.link}>See the listing &rarr;</a></> : null}</p>
          </Reveal>
        ))}
      </div>

      <Reveal as="h2" className="sec">How a job runs</Reveal>
      <ol className="steps2">
        {STEPS.map(([t, p], i) => (
          <Reveal as="li" key={t} delay={i * 0.06}>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <div><h3>{t}</h3><p>{p}</p></div>
          </Reveal>
        ))}
      </ol>

      <Reveal as="p">
        Comparing developers first? Read <a href="/blog/hire-a-stripe-developer/">how to hire a Stripe developer</a>, or see <a href="/stripe-developer/">Stripe developer by stack</a>, <a href="/payment-gateways/">payment gateway integration</a> and the <a href="/stripe-errors/">Stripe decline codes guide</a>.
      </Reveal>

      <Reveal as="h2" className="sec">Questions</Reveal>
      <div className="faq">
        {FAQ.map(([q, a], i) => (
          <Reveal key={q} delay={(i % 2) * 0.06}><h3>{q}</h3><p>{a}</p></Reveal>
        ))}
      </div>
      <Reveal className="cta"><a className="btn primary big" href={SITE.upwork}>Hire me on Upwork</a></Reveal>
    </div>
  )
}
