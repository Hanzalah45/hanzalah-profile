import { breadcrumbLd } from '@/lib/jsonld'
import { withSocial } from '@/lib/seo'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'

export const metadata = withSocial({
  title: { absolute: 'Free Stripe and Payment Tools | Hanzalah Seikhai' },
  description: 'Free tools for Stripe and payment gateway developers: a webhook signature checker, Stripe test card numbers, and a decline code lookup.',
  alternates: { canonical: '/tools/' },
})

const TOOLS = [
  { href: '/tools/stripe-webhook-signature-checker/', title: 'Stripe webhook signature checker', text: 'Find out why a Stripe-Signature check fails. Also checks Paddle, Lemon Squeezy, Razorpay, Shopify, Square and Paystack, and signs test requests.', tag: 'Runs in your browser' },
  { href: '/tools/stripe-test-cards/', title: 'Stripe test card numbers', text: 'Every Stripe test card in one searchable list: cards that pay, decline codes, 3D Secure, disputes and refund failures. Copy a number with one click.', tag: 'Free, no sign up' },
  { href: '/stripe-errors/', title: 'Stripe decline code lookup', text: 'Paste a Stripe error or type a decline code. See what it means, whether to retry, and what to tell the customer.', tag: '50 codes' },
]

const ld = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Free Stripe and payment tools',
  url: '__SITE__/tools/',
  author: { '@id': '__SITE__/#person' },
  hasPart: TOOLS.map((t) => ({ '@type': 'WebPage', name: t.title, url: `__SITE__${t.href}` })),
}

export default function Tools() {
  return (
    <div className="wrap doc">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', url: '__SITE__/' }, { name: 'Tools', url: '__SITE__/tools/' }])} />
      <Reveal as="h1" y={24}>Free payment tools</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        Small tools I use when I debug Stripe and other payment gateways for clients. Free, no sign up, and nothing you paste leaves your browser.
      </Reveal>
      <div className="svc">
        {TOOLS.map((t) => (
          <a key={t.href} href={t.href}>
            <h2>{t.title}</h2>
            <p>{t.text}</p>
            <span>{t.tag}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
