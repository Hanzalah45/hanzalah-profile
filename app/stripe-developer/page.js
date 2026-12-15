import { CREDENTIAL, SAME_AS, breadcrumbLd } from '@/lib/jsonld'
import Contact from '@/components/Contact'
import { withSocial } from '@/lib/seo'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { SITE, ALL_SERVICES, WORK } from '@/lib/site'
import { posts } from '@/lib/posts'
import { STACKS } from '@/lib/stacks'
import { GATEWAYS } from '@/lib/gateways'

export const metadata = withSocial({
  title: { absolute: 'Hire a Stripe Developer | Remote Stripe API Developer | Hanzalah Seikhai' },
  description: 'Hire a 2x Stripe certified remote developer for Laravel, Node.js, Next.js, Python, WordPress, Shopify and mobile apps. Stripe API, PayPal, Square and more.',
  alternates: { canonical: '/stripe-developer/' },
})

const FAQS = [
  ['What does a Stripe developer do?', 'A Stripe developer connects Stripe to your app and keeps it in sync: Checkout or a custom payment form, subscriptions and renewals, the Customer Portal, Stripe Connect payouts for marketplaces, and the webhooks that update orders and access when a payment succeeds or fails.'],
  ['Can you fix Stripe in an app another developer built?', 'Yes. Most of my work is inside existing Laravel, PHP, Node.js, React and Next.js apps, including half finished builds and apps started with AI tools such as Lovable or Replit.'],
  ['Are you certified by Stripe?', 'Yes. I hold two Stripe certifications. Stripe Professional Payments Developer, credential ID 202677013, was issued on 4 December 2026 after an exam and an integration coding challenge. Stripe Professional Billing Developer, credential ID 203051883, was issued on 7 December 2026 after an integration coding challenge on Stripe Billing. Anyone can check both credentials on the Stripe certification site.'],
  ['How do I hire you?', 'Through Upwork. Each Stripe service is a fixed-price listing, and on a fixed-price contract Upwork holds the payment until you approve the work.'],
  ['What do you need to start?', 'The Stripe error or webhook delivery log, or two lines on what is going wrong, plus your stack. I reply with the first thing I would check.'],
  ['Do you work with PayPal and other gateways too?', 'Yes. PayPal, Square, Braintree, Authorize.Net, Razorpay, Adyen and local gateways with only an API, always confirmed on the server so a paid order is never lost. Each one has its own page under payment gateways.'],
  ['Which stacks do you work in?', 'Laravel and PHP, Node.js, Next.js and React, Python with Django or FastAPI, WordPress and WooCommerce, Shopify, and mobile apps in React Native or Flutter.'],
]

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      name: 'Hanzalah Seikhai, Stripe Developer',
      url: '__SITE__/stripe-developer/',
      image: '__SITE__/og.jpg',
      description: 'Freelance Stripe developer for subscriptions, Checkout, Stripe Connect, webhooks and payment bug fixes in Laravel, PHP, Node.js and React apps.',
      areaServed: 'Worldwide',
      '@id': '__SITE__/stripe-developer/#service',
      telephone: SITE.phone,
      founder: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
      sameAs: SAME_AS,
      knowsAbout: ['Stripe', 'Stripe Billing', 'Stripe Checkout', 'Stripe Connect', 'Stripe webhooks', 'Laravel Cashier', 'PayPal', 'Square', 'Braintree', 'Authorize.Net', 'Razorpay', 'Adyen'],
    },
    breadcrumbLd([{ name: 'Home', url: '__SITE__/' }, { name: 'Stripe developer for hire', url: '__SITE__/stripe-developer/' }]),
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

export default function StripeDeveloper() {
  return (
    <>
    <div className="wrap doc">
      <JsonLd data={ld} />
      <Reveal as="h1" y={24}>Stripe certified developer for hire</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        I am Hanzalah Seikhai. I fix and build Stripe and other payment integrations in apps that are already live, on any stack: Laravel and PHP, Node.js and Next.js, Python with Django or FastAPI, WordPress and WooCommerce, Shopify, and React Native or Flutter apps. Subscriptions that do not renew, webhooks that fail, orders stuck on pending, double charges, and Stripe Connect payouts.
      </Reveal>
      <Reveal className="cta" delay={0.12}>
        <a className="btn solid big" href={SITE.upwork}>Hire me on Upwork</a>
        <a className="btn ghost big" href="#contact">Send the error</a>
      </Reveal>

      <Reveal as="h2" className="sec">Proof</Reveal>
      <Reveal as="ul">
        <li><a href={SITE.cert}>{SITE.certName}</a>: certified by Stripe after an exam and an integration coding challenge (credential 202677013, issued 4 December 2026).</li>
        <li><a href={SITE.certBilling}>{SITE.certBillingName}</a>: certified by Stripe after an integration coding challenge on subscriptions and recurring billing (credential 203051883, issued 7 December 2026).</li>
        <li>50+ jobs completed and 35+ client reviews on my <a href={SITE.upwork}>Upwork profile for Stripe, webhook and payment integration work</a>, plus three client video testimonials on the <a href="/#clients">home page</a>.</li>
        <li>Stripe recurring billing and a pricing engine on the ProStart Leasing lease-to-own portal.</li>
        <li>Stripe subscription billing on eCert during a Symfony to Laravel migration.</li>
        <li>Stripe Connect that holds funds until an offer is accepted on HealthCareTalentLink.</li>
      </Reveal>

      <Reveal as="h2" className="sec">Check the Stripe certification yourself</Reveal>
      <Reveal as="p">
        The Stripe Professional Payments Developer credential is issued by Stripe after a timed exam and a coding challenge on a real integration. My credential ID is {SITE.certId}. The Stripe Professional Billing Developer credential is issued after a coding challenge on Stripe Billing. My credential ID is {SITE.certBillingId}. Open the <a href={SITE.cert}>Payments credential page</a> or the <a href={SITE.certBilling}>Billing credential page</a> to see the name and the issue date. Ask any Stripe developer you are comparing for the same link.
      </Reveal>

      <Reveal as="h2" className="sec">Payment work on live projects</Reveal>
      <Reveal as="ul">
        {WORK.map((w) => <li key={w.title}><b>{w.title}</b>: {w.text}. {w.result}.</li>)}
      </Reveal>
      <Reveal as="p">Screens and client quotes for each project are in <a href="/#work">recent work</a> on the home page.</Reveal>

      <Reveal as="h2" className="sec">Fixed-price Stripe services</Reveal>
      <div className="svc">
        {ALL_SERVICES.map((s) => (
          <Reveal as="a" key={s.title} href={s.href}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span>{s.cta} &rarr;</span>
          </Reveal>
        ))}
      </div>

      <Reveal as="h2" className="sec">By job</Reveal>
      <Reveal as="ul">
        <li><a href="/stripe-developer/subscriptions/">Stripe subscription developer</a>: plans, trials, the Customer Portal and failed payments.</li>
        <li><a href="/stripe-developer/stripe-connect/">Stripe Connect developer</a>: seller onboarding, split payments and payouts.</li>
        <li><a href="/stripe-developer/webhooks/">Stripe webhook developer</a>: signature errors, duplicate events, retries and events that arrive out of order.</li>
      </Reveal>

      <Reveal as="h2" className="sec">By stack</Reveal>
      <Reveal as="ul">{STACKS.map((x) => <li key={x.slug}><a href={`/stripe-developer/${x.slug}/`}>Stripe developer for {x.name}</a></li>)}</Reveal>

      <Reveal as="h2" className="sec">Other payment gateways</Reveal>
      <Reveal as="p">Stripe is my main work. I also build and fix other gateways, and I can add one next to Stripe or help you move between them. See the <a href="/payment-gateways/">payment gateway integration overview</a>.</Reveal>
      <Reveal as="ul">{GATEWAYS.map((g) => <li key={g.slug}><a href={`/payment-gateways/${g.slug}/`}>{g.name} integration developer</a></li>)}</Reveal>

      <Reveal as="h2" className="sec">Notes on Stripe problems</Reveal>
      <Reveal as="ul">
        {posts.map((p) => <li key={p.slug}><a href={`/blog/${p.slug}/`}>{p.listTitle}</a></li>)}
      </Reveal>

      <Reveal as="h2" className="sec">Questions</Reveal>
      <div className="faq">
        {FAQS.map(([q, a]) => (
          <Reveal key={q}><h3>{q}</h3><p>{a}</p></Reveal>
        ))}
      </div>
    </div>
    <Contact />
    </>
  )
}
