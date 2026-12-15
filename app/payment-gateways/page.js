import { CREDENTIAL, SAME_AS } from '@/lib/jsonld'
import Contact from '@/components/Contact'
import { withSocial } from '@/lib/seo'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { SITE } from '@/lib/site'
import { breadcrumbLd } from '@/lib/jsonld'
import { GATEWAYS, GATEWAY_TABLE } from '@/lib/gateways'
import { STACKS } from '@/lib/stacks'

export const metadata = withSocial({
  title: { absolute: 'Payment Gateway Integration Developer | Hanzalah Seikhai' },
  description: 'Stripe first, plus PayPal, Square, Braintree, Authorize.Net, Razorpay and Adyen. A payment gateway integration developer for apps that are already live.',
  alternates: { canonical: '/payment-gateways/' },
})

const BLURB = {
  paypal: 'Orders API checkout, capture on the server, webhooks and subscriptions.',
  square: 'Web Payments SDK, CreatePayment, cards on file, refunds and webhooks.',
  braintree: 'Drop-in, settlement, subscriptions, webhooks and moves to Stripe.',
  'authorize-net': 'Accept.js, response codes, customer profiles and signed webhooks.',
  razorpay: 'Orders API, signature checks, webhooks and subscriptions.',
  adyen: 'Drop-in with Sessions, HMAC verified webhooks, captures and refunds.',
}

const FAQS = [
  ['Which payment gateways do you work with?', 'Stripe is my main work. I also integrate PayPal, Square, Braintree, Authorize.Net, Razorpay, Adyen, and local gateways that only have API documentation.'],
  ['Can you add PayPal or another gateway to a store that uses Stripe?', 'Yes. Each gateway writes to the same order table, with the provider name and transaction id saved on every order. The order flow stays the same for your team.'],
  ['Can you move us from one gateway to another?', 'Yes. I list customers, saved cards and subscriptions, run both gateways side by side, and cut over in batches. My note on moving from PayPal or Braintree to Stripe has the plan.'],
  ['What if my gateway has no plugin or SDK for my stack?', 'I read the API documentation, build the payment and callback flow, and test it in the provider sandbox before any real customer pays.'],
  ['How do I hire you?', 'Through Upwork. Each service is a fixed-price listing, and on a fixed-price contract Upwork holds the payment until you approve the work. You can also send the error through the contact form.'],
]

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Payment gateway integration',
      serviceType: 'Payment gateway integration',
      url: '__SITE__/payment-gateways/',
      description: 'Stripe, PayPal, Square, Braintree, Authorize.Net, Razorpay, Adyen and custom payment gateway integrations built or repaired inside live apps.',
      areaServed: 'Worldwide',
      provider: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
    },
    {
      '@type': 'ItemList',
      name: 'Payment gateway integration pages',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Stripe developer', url: '__SITE__/stripe-developer/' },
        ...GATEWAYS.map((g, i) => ({ '@type': 'ListItem', position: i + 2, name: `${g.name} integration developer`, url: `__SITE__/payment-gateways/${g.slug}/` })),
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

export default function PaymentGateways() {
  return (
    <>
    <div className="wrap doc gw">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([
        { name: 'Home', url: '__SITE__/' },
        { name: 'Payment gateways', url: '__SITE__/payment-gateways/' },
      ])} />
      <Reveal as="h1" y={24}>Payment gateway integration developer</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        I am Hanzalah Seikhai. Stripe comes first in my work, and I am a Stripe Professional Payments Developer and a Stripe Professional Billing Developer. I also build and fix PayPal, Square, Braintree, Authorize.Net, Razorpay, Adyen and custom gateway integrations inside apps that are already live, so a paid order always reaches your database.
      </Reveal>
      <Reveal className="cta" delay={0.12}>
        <a className="btn solid big" href={SITE.upwork}>Hire me on Upwork</a>
        <a className="btn ghost big" href="#contact">Send the error</a>
      </Reveal>

      <Reveal as="h2" className="sec">Stripe first, every other gateway too</Reveal>
      <Reveal as="p">
        For most new online businesses I suggest <a href="/stripe-developer/">Stripe</a>. It has the widest set of tools for subscriptions, marketplaces and fraud checks. Real projects are not always new, though. You may have a PayPal button that customers trust, a Square account for your shop, a Braintree contract, an Authorize.Net merchant account, or a provider that is required in your market. I work with what you have, or help you move.
      </Reveal>

      <Reveal as="h2" className="sec">Gateways at a glance</Reveal>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Gateway</th><th>Browser step gives you</th><th>Server step</th><th>Webhook check</th></tr></thead>
          <tbody>
            {GATEWAY_TABLE.map(([n, a, b, c]) => {
              const g = GATEWAYS.find((x) => x.name === n)
              return (
                <tr key={n}>
                  <td><a href={g ? `/payment-gateways/${g.slug}/` : '/stripe-developer/'}>{n}</a></td>
                  <td>{a}</td><td>{b}</td><td>{c}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <Reveal as="h2" className="sec">Gateway pages</Reveal>
      <Reveal as="ul">
        <li><a href="/stripe-developer/">Stripe developer for hire</a>, with pages by stack</li>
        {GATEWAYS.map((g) => <li key={g.slug}><a href={`/payment-gateways/${g.slug}/`}>{g.name} integration developer</a>: {BLURB[g.slug]}</li>)}
      </Reveal>

      <Reveal as="h2" className="sec">What I do on every gateway</Reveal>
      <Reveal as="ul">
        <li>Collect card details in the provider fields or hosted page, so card numbers never touch your server.</li>
        <li>Create and confirm the payment on the server, and save the provider transaction id on the order.</li>
        <li>Verify every webhook on the raw request body, and skip events that were already handled.</li>
        <li>Make retries safe with idempotency keys or a lookup, so a timeout never charges twice.</li>
        <li>Test success, decline, refund and webhook in the sandbox, then run one small real payment and refund it.</li>
        <li>Write a short handover, so you or your next developer can run it without me.</li>
      </Reveal>

      <Reveal as="h2" className="sec">How to choose a gateway</Reveal>
      <Reveal as="ul">
        <li><b>Stripe:</b> a good default for subscriptions, marketplaces and apps that need a flexible API.</li>
        <li><b>PayPal:</b> a useful extra button, because many buyers prefer to pay from their PayPal account.</li>
        <li><b>Square:</b> a natural fit when the business also sells in person with Square.</li>
        <li><b>Braintree:</b> fits teams that already use it, or that want cards and PayPal in one integration.</li>
        <li><b>Authorize.Net:</b> common for US merchants who already have a merchant account with it.</li>
        <li><b>Razorpay:</b> built for businesses that sell in India.</li>
        <li><b>Adyen:</b> aimed at larger businesses with many countries and payment methods.</li>
      </Reveal>
      <Reveal as="p">I give a plain recommendation before any work starts. Read <a href="/blog/stripe-vs-paypal-square-braintree/">Stripe vs PayPal vs Square vs Braintree</a> for the questions I ask.</Reveal>

      <Reveal as="h2" className="sec">By stack</Reveal>
      <Reveal as="ul">{STACKS.map((x) => <li key={x.slug}><a href={`/stripe-developer/${x.slug}/`}>Payments in {x.name}</a></li>)}</Reveal>

      <Reveal as="h2" className="sec">Proof</Reveal>
      <Reveal as="ul">
        <li><a href={SITE.cert}>{SITE.certName} (credential ID 202677013)</a>, certified by Stripe after an exam and an integration coding challenge.</li>
        <li><a href={SITE.certBilling}>{SITE.certBillingName} (credential ID 203051883)</a>, certified by Stripe after an integration coding challenge on Stripe Billing.</li>
        <li>50+ jobs completed and 35+ client reviews on <a href={SITE.upwork}>Upwork</a>.</li>
        <li>A client video testimonial for a payment gateway integration on the <a href="/#clients">home page</a>.</li>
      </Reveal>

      <Reveal as="h2" className="sec">Notes on moving and mixing gateways</Reveal>
      <Reveal as="ul">
        <li><a href="/blog/payment-gateway-integration-square-authorize-net-braintree/">Integrating any payment gateway</a></li>
        <li><a href="/blog/paypal-webhook-not-working-verify-signature/">PayPal webhook not working</a></li>
        <li><a href="/blog/migrate-paypal-braintree-to-stripe/">Migrate PayPal or Braintree to Stripe</a></li>
        <li><a href="/blog/stripe-vs-paypal-square-braintree/">Stripe vs PayPal vs Square vs Braintree</a></li>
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
