import { Reveal } from '@/components/Motion'
import Contact from '@/components/Contact'
import JsonLd from '@/components/JsonLd'
import { CREDENTIAL, SAME_AS, breadcrumbLd } from '@/lib/jsonld'
import { withSocial } from '@/lib/seo'
import { posts } from '@/lib/posts'
import { SITE } from '@/lib/site'
import { STACKS } from '@/lib/stacks'

const GUARD = 'https://github.com/Hanzalah45/laravel-stripe-event-guard'
const EXAMPLES = 'https://github.com/Hanzalah45/stripe-webhook-examples'
const STRIPE_DOCS = 'https://docs.stripe.com/webhooks'

const GET = [
  'Signature verification on the exact raw request body, with the signing secret of that endpoint.',
  'Idempotent processing: the event ID is saved first, in the same database transaction as your handler, so each event runs once.',
  'A handler that expects retries. In live mode Stripe tries to deliver an event for up to 3 days.',
  'Handling for events that arrive out of order, so an older event cannot undo a newer change.',
  'In Laravel with Cashier, the Cashier route under stripe/* excluded from CSRF, with the signature check still on.',
  'Missed events brought back with the replay command in my open source package, laravel-stripe-event-guard.',
]

const PROBLEMS = [
  ['Signature verification fails', 'Stripe requires the raw body of the request to verify the signature, and any change to that body makes the check fail. In Next.js that usually means calling request.json() before the check. In Laravel it can be the wrong signing secret, or a cached config that still holds the old secret.', 'stripe-webhook-signature-verification-failed-laravel'],
  ['The same event runs twice', 'Stripe says webhook endpoints might occasionally receive the same event more than once, and suggests logging the event IDs you have processed and skipping the ones already logged. The timing matters. If the ID is saved and committed before the handler finishes, and the handler then fails, the retry finds the ID and is skipped, so the event is never handled. I save the event ID first, in the same database transaction as the handler. If the handler fails, the saved ID rolls back with it, and the next Stripe retry runs it again.', 'stripe-duplicate-charges-idempotency'],
  ['Events were missed while the endpoint was down', 'In live mode Stripe attempts to deliver events for up to 3 days, with exponential backoff. After that window, events your endpoint never accepted are missed. My Laravel package has a replay command that reads the Stripe Events API and sends the missed events through your own webhook route, signed, oldest first. Stripe keeps events for 30 days.', null],
  ['An old event overwrites a new change', 'Stripe does not guarantee that events arrive in the order they were generated. A customer.subscription.updated event from before a cancellation can arrive after customer.subscription.deleted. Stripe also notes that the created time is in whole seconds, so two events can share it. I make the handler safe for any order, and where exact state matters, the handler reads the current object from the Stripe API.', null],
  ['Laravel Cashier webhook returns 419', 'Stripe sends no CSRF token. The Cashier docs say to exclude stripe/* from CSRF protection in bootstrap/app.php. That exclusion only lets the request reach your code. The signature check still proves the request came from Stripe.', 'laravel-cashier-stripe-webhook-not-working'],
  ['The customer paid but the order is still pending', 'The payment worked in Stripe, but your app never updated the order. Usually the webhook was rejected, the signing secret was wrong, or the order was not matched to the Stripe payment. I trace it from the event delivery log in Stripe to your database.', 'stripe-customer-paid-order-still-pending'],
]

const FACTS = [
  ['Raw body', 'Stripe verifies the signature on the raw request body. Any change to that body makes verification fail.'],
  ['Retries', 'In live mode, Stripe attempts to deliver events for up to 3 days, with exponential backoff. In a sandbox, Stripe retries 3 times over a few hours.'],
  ['Order', 'Stripe does not guarantee delivery in the order events were generated. Your endpoint should not depend on a specific order.'],
  ['Duplicates', 'The same event can arrive more than once. Stripe suggests logging processed event IDs and not processing an event that is already logged.'],
]

const EVENTS = ['checkout.session.completed', 'payment_intent.succeeded', 'payment_intent.payment_failed', 'invoice.paid', 'invoice.payment_failed', 'customer.subscription.updated', 'customer.subscription.deleted']

const GUARD_ROWS = [
  ['Each event runs once', 'The event ID is claimed in the same database transaction as your handler. If the handler fails, the claim rolls back, so the next Stripe retry runs it again. A retry of an event that already worked gets a 200 and nothing runs.'],
  ['Old events do not overwrite new state', 'For the event types you choose, subscriptions by default, an event older than the last one applied to the same object is skipped.'],
  ['Missed events come back', 'php artisan stripe-guard:replay reads the Stripe Events API and sends every event you never handled through your own webhook route, signed, oldest first.'],
]

const NOTES = ['stripe-webhook-signature-verification-failed-laravel', 'laravel-cashier-stripe-webhook-not-working', 'stripe-webhook-nextjs-app-router', 'stripe-webhook-django-fastapi-python', 'stripe-customer-paid-order-still-pending', 'stripe-duplicate-charges-idempotency']

const FAQS = [
  ['Why does Stripe webhook signature verification fail?', 'Most often the body was changed before the check, or the signing secret is wrong. Stripe needs the exact raw body. Each endpoint has its own signing secret, and the Stripe CLI gives a different one again. My free Stripe webhook signature checker shows which of these is the cause.'],
  ['How do you stop the same Stripe event from running twice?', 'Save the event ID first, in the same database transaction as your handler. If the handler fails, the saved ID rolls back with it, so the Stripe retry runs the event again. If the event already worked, the next copy finds the saved ID and is skipped.'],
  ['How long does Stripe retry a webhook?', 'In live mode, Stripe attempts to deliver events for up to 3 days, with exponential backoff. In a sandbox, Stripe retries 3 times over a few hours.'],
  ['Do Stripe events arrive in order?', 'Not always. Stripe does not guarantee delivery in the order events were generated. Your handler should work in any order, and when exact state matters it can read the current object from the Stripe API.'],
  ['Why does my Laravel Cashier webhook return 419?', 'Laravel CSRF protection rejects the POST because Stripe sends no CSRF token. The Cashier docs say to exclude stripe/* from CSRF protection. Keep the signature check on.'],
  ['Can you fix webhooks another developer built?', 'Yes. Most of my work is inside existing apps. Send me the failing event from the Stripe event delivery log and the error from your logs, and I reply with the first thing I would check.'],
  ['How is payment handled?', 'Through Upwork. On a fixed-price listing, Upwork holds the payment until you approve the work. You can also hire me on Fiverr or Contra.'],
]

export const metadata = withSocial({
  title: { absolute: 'Stripe Webhook Developer for Hire | Hanzalah Seikhai' },
  description: 'Stripe webhook developer: signature errors, missed or duplicate events, retries and out-of-order events fixed in Laravel, Node.js and Next.js apps.',
  alternates: { canonical: '/stripe-developer/webhooks/' },
})

export default function WebhooksPage() {
  const url = '__SITE__/stripe-developer/webhooks/'
  const notes = NOTES.map((n) => posts.find((p) => p.slug === n)).filter(Boolean)
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Stripe webhook developer for live apps',
        serviceType: 'Stripe webhooks',
        url,
        description: metadata.description,
        areaServed: 'Worldwide',
        provider: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }
  return (
    <>
    <div className="wrap doc">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([
        { name: 'Home', url: '__SITE__/' },
        { name: 'Hire a Stripe developer', url: '__SITE__/stripe-developer/' },
        { name: 'Stripe webhooks', url },
      ])} />
      <Reveal as="h1" y={24}>Stripe webhook developer for live apps</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        I am Hanzalah Seikhai, a <a href={SITE.cert}>{SITE.certName}</a> and a <a href={SITE.certBilling}>{SITE.certBillingName}</a>. I fix and build Stripe webhook endpoints inside apps that already take payments. Signature checks that fail, the same event handled twice, events that arrive out of order, and events missed while the endpoint was down. I work in your existing Laravel and PHP, Node.js and Next.js, Python, or WordPress code.
      </Reveal>
      <Reveal className="cta" delay={0.12}>
        <a className="btn solid big" href={SITE.upwork}>Hire me on Upwork</a>
        <a className="btn ghost big" href="#contact">Send the error</a>
      </Reveal>

      <Reveal as="h2" className="sec">What you get</Reveal>
      <Reveal as="ul">{GET.map((g) => <li key={g}>{g}</li>)}</Reveal>

      <Reveal as="h2" className="sec">Problems I fix</Reveal>
      <div className="faq">
        {PROBLEMS.map(([t, p, note]) => {
          const n = note && posts.find((x) => x.slug === note)
          return (
            <Reveal key={t}>
              <h3>{t}</h3>
              <p>{p}{n ? <> Read more: <a href={`/blog/${n.slug}/`}>{n.listTitle}</a>.</> : null}</p>
            </Reveal>
          )
        })}
      </div>

      <Reveal as="h2" className="sec">How Stripe sends webhook events</Reveal>
      <Reveal as="p">Stripe describes these behaviors in its <a href={STRIPE_DOCS} rel="noopener">webhook documentation</a>. A webhook endpoint has to handle all of them.</Reveal>
      <Reveal as="div" className="tablewrap">
        <table>
          <thead><tr><th>Behavior</th><th>What Stripe says</th></tr></thead>
          <tbody>{FACTS.map(([k, v]) => <tr key={k}><td><b>{k}</b></td><td>{v}</td></tr>)}</tbody>
        </table>
      </Reveal>

      <Reveal as="h2" className="sec">The webhook events I handle</Reveal>
      <Reveal as="p">Each event is checked against its signature on the raw body and handled once, even when Stripe sends it again: {EVENTS.map((e, i) => <span key={e}><code>{e}</code>{i < EVENTS.length - 1 ? ', ' : '.'}</span>)}</Reveal>

      <Reveal as="h2" className="sec">My open source Laravel package</Reveal>
      <Reveal as="p">I wrote <a href={GUARD} rel="noopener">laravel-stripe-event-guard</a>, a Laravel package that sits in front of the webhook code you already have, whether that is Laravel Cashier, spatie/laravel-stripe-webhooks or your own controller.</Reveal>
      <Reveal as="ul">{GUARD_ROWS.map(([k, v]) => <li key={k}><b>{k}</b>: {v}</li>)}</Reveal>
      <Reveal as="p">Handlers for other stacks are in <a href={EXAMPLES} rel="noopener">stripe-webhook-examples</a>, with examples for Next.js, Node.js, Laravel, Django, FastAPI and Supabase. To test a signature by hand, use the free <a href="/tools/stripe-webhook-signature-checker/">Stripe webhook signature checker</a>.</Reveal>

      <Reveal as="h2" className="sec">Proof</Reveal>
      <Reveal as="ul">
        <li><a href={SITE.cert}>{SITE.certName}</a>, credential ID {SITE.certId}, issued by Stripe after an exam and an integration coding challenge.</li>
        <li><a href={SITE.certBilling}>{SITE.certBillingName}</a>, credential ID {SITE.certBillingId}, issued by Stripe on 7 December 2026 after an integration coding challenge on Stripe Billing.</li>
        <li>Open source: <a href={GUARD} rel="noopener">laravel-stripe-event-guard</a>, a Laravel package for webhook events that run once, out-of-order protection and replay of missed events.</li>
      </Reveal>

      <Reveal as="h2" className="sec">Related notes</Reveal>
      <Reveal as="ul">{notes.map((n) => <li key={n.slug}><a href={`/blog/${n.slug}/`}>{n.listTitle}</a></li>)}</Reveal>

      <Reveal as="h2" className="sec">Questions</Reveal>
      <div className="faq">
        {FAQS.map(([q, a]) => (
          <Reveal key={q}><h3>{q}</h3><p>{a}</p></Reveal>
        ))}
      </div>

      <Reveal as="h2" className="sec">More ways I can help</Reveal>
      <Reveal as="ul">
        <li><a href="/stripe-developer/subscriptions/">Stripe subscription developer for hire</a></li>
        <li><a href="/stripe-developer/stripe-connect/">Stripe Connect developer for marketplaces</a></li>
        <li><a href="/stripe-developer/">Stripe developer for hire</a>, by job and by stack</li>
        <li><a href="/payment-gateways/">PayPal, Square, Braintree and other payment gateways</a></li>
        <li><a href="/stripe-errors/">Stripe decline codes explained</a></li>
      </Reveal>
      <Reveal as="p">By stack: {STACKS.map((s, i) => <span key={s.slug}><a href={`/stripe-developer/${s.slug}/`}>{s.name}</a>{i < STACKS.length - 1 ? ', ' : '.'}</span>)}</Reveal>
    </div>
    <Contact />
    </>
  )
}
