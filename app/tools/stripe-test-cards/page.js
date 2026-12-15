import { CREDENTIAL, SAME_AS, breadcrumbLd } from '@/lib/jsonld'
import { withSocial } from '@/lib/seo'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import TestCards from '@/components/TestCards'

const PATH = '/tools/stripe-test-cards/'

export const metadata = withSocial({
  title: { absolute: 'Stripe Test Card Numbers: Declines, 3D Secure and Disputes' },
  description: 'Every Stripe test card in one searchable list. Cards that pay, decline codes, 3D Secure, disputes and refund failures, with a copy button. Free, no sign up.',
  alternates: { canonical: PATH },
})

const FAQ = [
  ['What is the Stripe test card number?', 'The standard Stripe test card is 4242 4242 4242 4242. Use any future expiry date, any 3 digit CVC and any postal code. It works only in test mode or a sandbox, never in live mode.'],
  ['Which test card triggers a decline?', 'Use 4000 0000 0000 0002 for a generic decline, 4000 0000 0000 9995 for insufficient_funds, 4000 0000 0000 9987 for lost_card and 4000 0000 0000 9979 for stolen_card. Each decline code card is in the list above.'],
  ['Which test card asks for 3D Secure?', 'Use 4000 0027 6000 3184 to get an authentication challenge on every payment. Use 4000 0025 0000 3155 for a card that needs authentication unless it was set up for future payments.'],
  ['How do I test a dispute or chargeback?', 'Pay with 4000 0000 0000 0259. The payment succeeds and a dispute is created at once, so your charge.dispute.created webhook runs. To set the result, send the text winning_evidence or losing_evidence as the evidence.'],
  ['What expiry date and CVC should I use?', 'Any valid future expiry date, such as 12/34. Any 3 digit CVC, or 4 digits for American Express. To test a wrong CVC, use the incorrect_cvc card.'],
  ['Can I use these cards in live mode?', 'No. Stripe test cards are declined in live mode. Real card numbers are declined in test mode. Check that your keys, your webhook endpoint and its secret are all from the same mode.'],
  ['Where do these numbers come from?', 'They are copied from the Stripe testing documentation at docs.stripe.com/testing. Stripe can add or change test cards, so check that page for anything not listed here.'],
]

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `__SITE__${PATH}#app`,
      name: 'Stripe Test Card Numbers',
      url: `__SITE__${PATH}`,
      description: 'A searchable list of Stripe test cards for successful payments, declines, 3D Secure, disputes and refund failures, with a copy button.',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

export default function StripeTestCards() {
  return (
    <div className="wrap doc">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', url: '__SITE__/' }, { name: 'Tools', url: '__SITE__/tools/' }, { name: 'Stripe test cards', url: `__SITE__${PATH}` }])} />
      <Reveal as="h1" y={24}>Stripe test card numbers</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        Every Stripe test card in one list. Search by brand or by error, and copy a number with one click. These cards work in test mode only.
      </Reveal>

      <TestCards />

      <article className="post" style={{ marginInline: 0 }}>
        <h2>How to test a failed payment properly</h2>
        <ul>
          <li>Test the decline your customers hit most, not only the generic one. See <a href="/stripe-errors/">what each decline code means and whether to retry</a>.</li>
          <li>For subscriptions, use the card that attaches but fails on charge, then watch <code>invoice.payment_failed</code> reach your webhook.</li>
          <li>Run the 3D Secure cards with a payment made while the customer is away, because this is the case most integrations miss.</li>
          <li>Full walkthrough of the failure paths to test before launch: <a href="/blog/stripe-test-cards-how-to-test-payments/">how to test every Stripe payment outcome</a>.</li>
          <li>If your webhook never fires or fails the signature check, use the <a href="/tools/stripe-webhook-signature-checker/">webhook signature checker</a>.</li>
        </ul>
        <h2>Questions</h2>
        {FAQ.map(([q, a]) => (
          <div key={q}><h3>{q}</h3><p>{a}</p></div>
        ))}
        <hr />
        <p>If a payment still fails in your app after these tests, see how I work as a <a href="/stripe-developer/">Stripe developer</a>, or <a href="/#contact">send me the error</a>.</p>
      </article>
    </div>
  )
}
