import { CREDENTIAL, SAME_AS, breadcrumbLd } from '@/lib/jsonld'
import { withSocial } from '@/lib/seo'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { DECLINES } from '@/lib/stripeErrors'
import { SITE } from '@/lib/site'
import DeclineFinder from '@/components/DeclineFinder'

export const metadata = withSocial({
  title: { absolute: 'Stripe Decline Codes Explained | Hanzalah Seikhai' },
  description: 'Every Stripe card decline code in plain words: what it means, whether to retry, and what to show the customer. By Stripe developer Hanzalah Seikhai.',
  alternates: { canonical: '/stripe-errors/' },
})

const ld = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Stripe decline codes explained, with fixes',
  name: 'Stripe decline codes explained, with fixes',
  image: '__SITE__/og-card.jpg',
  url: '__SITE__/stripe-errors/',
  author: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
  about: ['Stripe', 'Stripe decline codes', 'Card payments'],
}

export default function StripeErrors() {
  return (
    <div className="wrap doc">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', url: '__SITE__/' }, { name: 'Stripe decline codes', url: '__SITE__/stripe-errors/' }])} />
      <Reveal as="h1" y={24}>Stripe decline codes, explained</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        When a Stripe card payment fails, the error carries a decline_code. This is what each one means in plain words, whether a retry can work, and what to do in your code. The most common ones have their own page with fixes.
      </Reveal>
      <Reveal as="p">
        Find the code in the Stripe Dashboard on the failed payment, or in <code>error.decline_code</code> from the API. Codes such as fraudulent, lost_card and stolen_card should be shown to the customer as a generic decline.
      </Reveal>
      <Reveal as="p">
        Getting a webhook error instead of a decline? Use the <a href="/tools/stripe-webhook-signature-checker/">Stripe webhook signature checker</a>.
      </Reveal>
      <DeclineFinder codes={DECLINES.map(({ code, meaning, retry, detail }) => ({ code, meaning, retry, detail: !!detail }))} />
      <div className="tablewrap">
        <table>
          <thead><tr><th>Code</th><th>What it means</th><th>Retry?</th></tr></thead>
          <tbody>
            {DECLINES.map((d) => (
              <tr key={d.code}>
                <td>{d.detail ? <a href={`/stripe-errors/${d.code}/`}><code>{d.code}</code></a> : <code>{d.code}</code>}</td>
                <td>{d.meaning}</td>
                <td>{d.retry}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Reveal as="h2" className="sec">Seeing many declines at once?</Reveal>
      <Reveal as="p">
        A sudden wave of declines usually means something changed in the integration: 3D Secure not running, a missing postal code, a new Radar rule, test and live keys mixed, or retries from your own code. I find and fix these as a fixed-price job. Hire me on <a href={SITE.upwork}>Upwork</a> or <a href="/#contact">send the error</a>.
      </Reveal>
      <Reveal as="p" className="kicker">Meanings follow Stripe&apos;s official decline code reference, rewritten in plain words by Hanzalah Seikhai, Stripe developer.</Reveal>
    </div>
  )
}
