import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { SITE } from '@/lib/site'
import { posts } from '@/lib/posts'

export const metadata = {
  title: { absolute: 'About Hanzalah Seikhai, Stripe Developer' },
  description: 'Hanzalah Seikhai is a Stripe developer who fixes and builds Stripe subscriptions, Connect, webhooks and payment gateways in Laravel, PHP, Node.js and React apps. Hire on Upwork.',
  alternates: { canonical: '/about/' },
}

const ld = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: '__SITE__/about/',
  mainEntity: {
    '@type': 'Person',
    name: 'Hanzalah Seikhai',
    alternateName: ['Hanzalah M.', 'Hanzalah Muhammad Sohail'],
    jobTitle: 'Stripe Developer and Payment Integration Developer',
    url: '__SITE__/',
    image: '__SITE__/og.jpg',
    worksFor: { '@type': 'Organization', name: 'CoreHives', url: 'https://corehives.com' },
    knowsAbout: ['Stripe', 'Stripe Billing', 'Stripe Checkout', 'Stripe Connect', 'Stripe webhooks', 'Laravel Cashier', 'PayPal', 'Laravel', 'PHP', 'Node.js', 'React', 'Next.js', 'Supabase'],
    sameAs: [SITE.upwork, SITE.linkedin, SITE.github],
  },
}

export default function About() {
  return (
    <div className="wrap doc">
      <JsonLd data={ld} />
      <Reveal as="h1" y={24}>Hanzalah Seikhai, Stripe developer</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        I fix and build Stripe payments inside apps that are already live: subscriptions that do not renew, webhooks that fail, orders stuck on pending, double charges, and marketplace payouts with Stripe Connect.
      </Reveal>

      <Reveal as="h2" className="sec">What I work on</Reveal>
      <Reveal as="p">
        Stripe Checkout, Stripe Billing and the Customer Portal, Stripe Connect, webhooks and idempotency, PayPal Checkout and custom payment gateway APIs. Most of my work is in Laravel and PHP, Node.js, React and Next.js, and Supabase apps, including apps started with AI builders such as Lovable and Replit.
      </Reveal>

      <Reveal as="h2" className="sec">Proof</Reveal>
      <Reveal as="ul">
        <li>50+ jobs completed and 35+ client reviews on Upwork, plus three client video testimonials.</li>
        <li>Stripe recurring billing and a pricing engine for the ProStart Leasing lease-to-own portal (Laravel, React, MySQL).</li>
        <li>Stripe subscription billing on eCert during a Symfony to Laravel migration.</li>
        <li>Stripe Connect that holds funds until an offer is accepted on HealthCareTalentLink.</li>
        <li>Co-Founder and CTO of <a href="https://corehives.com">CoreHives</a>.</li>
      </Reveal>

      <Reveal as="h2" className="sec">Hire me</Reveal>
      <Reveal as="p">
        The easiest way is through my <a href={SITE.upwork}>Upwork profile</a>, where the reviews are and where a fixed-price milestone keeps your payment held until you approve the work. Each fixed-price Stripe service is listed on the <a href="/services/">services page</a>. I am also on <a href={SITE.linkedin}>LinkedIn</a> and <a href={SITE.github}>GitHub</a>.
      </Reveal>

      <Reveal as="h2" className="sec">Notes</Reveal>
      <Reveal as="ul">
        {posts.map((p) => <li key={p.slug}><a href={`/blog/${p.slug}/`}>{p.listTitle}</a></li>)}
      </Reveal>
    </div>
  )
}
