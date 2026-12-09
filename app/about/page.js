import { withSocial } from '@/lib/seo'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { PERSON, breadcrumbLd } from '@/lib/jsonld'
import { SITE } from '@/lib/site'
import { posts } from '@/lib/posts'

export const metadata = withSocial({
  title: { absolute: 'About Hanzalah Seikhai, Stripe Developer' },
  description: 'Hanzalah Seikhai is a Stripe and payment integration developer for Laravel, Node.js, Next.js, Python, WordPress, Shopify and mobile apps. Hire on Upwork.',
  alternates: { canonical: '/about/' },
})

const ld = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': '__SITE__/about/#profile',
    url: '__SITE__/about/',
    name: 'About Hanzalah Seikhai, Stripe Professional Payments and Billing Developer',
    dateModified: '2026-12-06',
    mainEntity: PERSON,
  },
  breadcrumbLd([{ name: 'Home', url: '__SITE__/' }, { name: 'About', url: '__SITE__/about/' }]),
]

export default function About() {
  return (
    <div className="wrap doc">
      {ld.map((l, i) => <JsonLd key={i} data={l} />)}
      <Reveal as="h1" y={24}>Hanzalah Seikhai, Stripe developer</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        I fix and build Stripe payments inside apps that are already live: subscriptions that do not renew, webhooks that fail, orders stuck on pending, double charges, and marketplace payouts with Stripe Connect.
      </Reveal>

      <Reveal as="h2" className="sec">What I work on</Reveal>
      <Reveal as="p">
        Stripe Checkout, Stripe Billing and the Customer Portal, Stripe Connect, webhooks and idempotency, plus PayPal, Square, Braintree, Authorize.Net, Razorpay, Adyen and custom payment gateway APIs. I work on any stack: Laravel and PHP, Node.js, React and Next.js, Python with Django or FastAPI, WordPress and WooCommerce, Shopify, Supabase, and React Native or Flutter apps, including apps started with AI builders such as Lovable and Replit.
      </Reveal>

      <Reveal as="h2" className="sec">Proof</Reveal>
      <Reveal as="ul">
        <li><a href={SITE.cert}>{SITE.certName}</a>: certified by Stripe after an exam and an integration coding challenge (credential 202677013, issued 4 December 2026).</li>
        <li><a href={SITE.certBilling}>{SITE.certBillingName}</a>: certified by Stripe after an integration coding challenge on subscriptions and recurring billing (credential 203051883, issued 7 December 2026).</li>
        <li>50+ jobs completed and 35+ client reviews on my <a href={SITE.upwork}>Upwork profile for Stripe, webhook and payment integration work</a>, plus three client video testimonials.</li>
        <li>Stripe recurring billing and a pricing engine for the ProStart Leasing lease-to-own portal (Laravel, React, MySQL).</li>
        <li>Stripe subscription billing on eCert during a Symfony to Laravel migration.</li>
        <li>Stripe Connect that holds funds until an offer is accepted on HealthCareTalentLink.</li>
        <li>Co-Founder and CTO of <a href="https://corehives.com">CoreHives</a>.</li>
      </Reveal>

      <Reveal as="h2" className="sec">Hire me</Reveal>
      <Reveal as="p">
        The easiest way is through my <a href={SITE.upwork}>Upwork profile</a>, where the reviews are and where a fixed-price milestone keeps your payment held until you approve the work. Each fixed-price Stripe service is listed on the <a href="/services/">services page</a>. I am also on <a href={SITE.fiverr}>Fiverr</a>, <a href={SITE.contra}>Contra</a>, <a href={SITE.github}>GitHub</a>, <a href={SITE.linkedin}>LinkedIn</a>, <a href={SITE.devto}>DEV</a>, <a href={SITE.hashnode}>Hashnode</a>, <a href={SITE.medium}>Medium</a> and <a href={SITE.peerlist}>Peerlist</a>.
      </Reveal>

      <Reveal as="h2" className="sec">Notes</Reveal>
      <Reveal as="ul">
        {posts.map((p) => <li key={p.slug}><a href={`/blog/${p.slug}/`}>{p.listTitle}</a></li>)}
      </Reveal>
    </div>
  )
}
