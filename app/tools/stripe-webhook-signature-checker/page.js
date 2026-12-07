import { CREDENTIAL, SAME_AS, breadcrumbLd } from '@/lib/jsonld'
import { withSocial } from '@/lib/seo'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import SigChecker from '@/components/SigChecker'
import { SITE } from '@/lib/site'

const PATH = '/tools/stripe-webhook-signature-checker/'

export const metadata = withSocial({
  title: { absolute: 'Stripe Webhook Signature Checker, Free and Private' },
  description: 'Check a Stripe-Signature header in your browser and see why verification fails. Also checks Paddle, Lemon Squeezy, Razorpay, Shopify, Square and Paystack.',
  alternates: { canonical: PATH },
})

const FAQ = [
  ['Is it safe to paste my webhook secret here?', 'The check runs in your browser with Web Crypto. The page sends nothing to a server and saves nothing. Even so, paste a test mode secret when you can, and roll any live secret you have pasted into a tool you do not control.'],
  ['Why does a correct signature fail with "timestamp outside the tolerance zone"?', 'Stripe libraries reject a request signed more than 300 seconds ago. A request copied from logs is always older than that. Real deliveries, retries included, are signed again with a fresh time, so in production this error usually means the server clock is wrong.'],
  ['Why does my Stripe-Signature header have two v1 values?', 'After you roll a signing secret, Stripe can keep the old one active for up to 7 days and signs with every active secret. Your code should accept the request if any v1 value matches.'],
  ['What is the v0 value in the header?', 'v0 is a fake signature that Stripe adds to sandbox events. It is never valid. Your code must ignore it and check only v1.'],
  ['What are secret=, destination= and payload= in the header?', 'Stripe adds these for debugging on some deliveries. secret= shows the last characters of the secret Stripe signed with, destination= is the endpoint ID, and payload= is the end of the SHA-256 of the exact body. This checker uses them to tell you if the secret or the body is wrong. They are not signed, so never use them to verify a request.'],
  ['Can it check PayPal webhooks?', 'PayPal signs with its own private key, not a shared secret, so there is no HMAC to recompute. The PayPal tab builds the exact message PayPal signed, with the CRC32 of the body, so you can compare it with what your code builds.'],
]

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `__SITE__${PATH}#app`,
      name: 'Stripe Webhook Signature Checker',
      url: `__SITE__${PATH}`,
      description: 'Free in-browser checker for Stripe-Signature headers and webhook signatures from Paddle, Lemon Squeezy, Razorpay, Shopify, Square and Paystack. Finds the reason a signature fails.',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      browserRequirements: 'A browser with Web Crypto',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: ['Stripe-Signature check with several secrets at once', 'Finds a re-serialized body, changed line endings and whitespace in the secret', 'Reads the Stripe secret= and payload= debug hints', 'Timestamp tolerance check', 'Signs a test request and builds a curl command', 'Paddle, Lemon Squeezy, Razorpay, Shopify, Square and Paystack signatures', 'PayPal signed message builder with CRC32'],
      author: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

const SCHEMES = [
  ['Stripe', 'Stripe-Signature', 't + "." + body', 'SHA-256, hex', 'Whole whsec_ string', '300 s'],
  ['Paddle', 'Paddle-Signature', 'ts + ":" + body', 'SHA-256, hex', 'pdl_ntfset_ secret key', '5 s in the SDKs'],
  ['Lemon Squeezy', 'X-Signature', 'body', 'SHA-256, hex', 'Your signing secret', 'None'],
  ['Razorpay', 'X-Razorpay-Signature', 'body', 'SHA-256, hex', 'Webhook secret', 'None'],
  ['Shopify', 'X-Shopify-Hmac-SHA256', 'body', 'SHA-256, base64', 'App client secret', 'None'],
  ['Square', 'x-square-hmacsha256-signature', 'URL + body', 'SHA-256, base64', 'Signature key', 'None'],
  ['Paystack', 'Paystack-Signature', 't + "." + body', 'SHA-512, hex', 'Whole whsec_ string', '300 s'],
  ['Paystack, older', 'x-paystack-signature', 'body', 'SHA-512, hex', 'Secret key', 'None'],
]

export default function WebhookSignatureChecker() {
  return (
    <div className="wrap doc">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', url: '__SITE__/' }, { name: 'Tools', url: '__SITE__/tools/' }, { name: 'Webhook signature checker', url: `__SITE__${PATH}` }])} />
      <Reveal as="h1" y={24}>Stripe webhook signature checker</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        Paste the Stripe-Signature header, your signing secret and the raw body. It recomputes the signature in your browser and tells you which input is wrong. It also checks Paddle, Lemon Squeezy, Razorpay, Shopify, Square and Paystack.
      </Reveal>

      <SigChecker />

      <article className="post" style={{ marginInline: 0 }}>
        <h2>What it checks</h2>
        <ul>
          <li><b>Several secrets at once.</b> Paste your test, live and stripe listen secrets on separate lines. It tells you which one matched, which settles the most common mix-up.</li>
          <li><b>The cause, not only a yes or no.</b> When nothing matches, it tries the changes frameworks and copy and paste make: a body that was parsed and turned back into JSON, changed line endings, a trailing newline, a secret with a space, quotes or a missing whsec_ prefix. If one of them matches, you know exactly what your code does wrong.</li>
          <li><b>Stripe debug hints.</b> Newer Stripe deliveries can carry secret=, destination= and payload= in the header. The checker compares them with your secret and body, so it can say &quot;wrong secret&quot; or &quot;body changed&quot; even before the signature matches.</li>
          <li><b>Time and mode.</b> It shows how old the timestamp is, whether the event is live or test, and whether the delivery is a retry.</li>
          <li><b>A signed test request.</b> The second tab signs any body with the current time and gives you a curl command, so you can test your own endpoint without the Stripe CLI.</li>
        </ul>

        <h2>How Stripe signs a webhook</h2>
        <p>Every delivery has a <code>Stripe-Signature</code> header such as <code>t=1798765432,v1=5257a8...</code>. To check it:</p>
        <ul>
          <li>Split the header on commas. Keep <code>t</code> and every <code>v1</code>. Ignore <code>v0</code> and any other entry.</li>
          <li>Build the string <code>t + &quot;.&quot; + raw body</code>.</li>
          <li>Compute HMAC-SHA256 of it, with the whole <code>whsec_</code> string as the key, and hex encode it.</li>
          <li>Compare it with each <code>v1</code> in constant time. One match is enough.</li>
          <li>Reject the request if <code>t</code> is more than 5 minutes from your clock.</li>
        </ul>
        <p>Other gateways use the same idea with small differences:</p>
        <div className="tablewrap">
          <table>
            <thead><tr><th>Gateway</th><th>Header</th><th>Signed text</th><th>HMAC</th><th>Key</th><th>Time limit</th></tr></thead>
            <tbody>{SCHEMES.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 1 ? <code>{c}</code> : c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>PayPal is different. It signs <code>transmission id|time|webhook id|crc32 of body</code> with an RSA key, and you check it with PayPal&apos;s certificate or its verify-webhook-signature API.</p>

        <h2>Why verification fails, and the fix</h2>
        <ul>
          <li><b>The body was parsed first.</b> This is the cause most of the time. In Express, put <code>express.raw(&#123; type: &apos;application/json&apos; &#125;)</code> on the webhook route, before <code>express.json()</code>. In a Next.js route handler, read <code>await request.text()</code>. In Laravel, pass <code>$request-&gt;getContent()</code>, not <code>$request-&gt;all()</code>. In Django, use <code>request.body</code>.</li>
          <li><b>Wrong secret.</b> Every endpoint has its own secret. Test and live never share one, and <code>stripe listen</code> prints a different one again. A secret that works on your laptop fails in production for this reason.</li>
          <li><b>Whitespace in the secret.</b> A trailing newline or quotes from an .env file change the key. Print the length of the secret your code reads.</li>
          <li><b>The timestamp is too old.</b> Sync the server clock with NTP, and check the signature as soon as the request arrives, before you put it on a queue.</li>
          <li><b>Something in front of the app changes the body.</b> Some proxies, WAF rules and API Gateway setups rewrite or re-encode JSON. Log the raw body at the edge and compare it with what the app gets.</li>
        </ul>
        <p>Step by step fixes for each stack: <a href="/blog/stripe-webhook-signature-verification-failed-laravel/">Laravel signature verification failed</a>, <a href="/blog/laravel-cashier-stripe-webhook-not-working/">Laravel Cashier webhook not working</a>, <a href="/blog/stripe-webhook-nextjs-app-router/">Next.js App Router</a>, <a href="/blog/stripe-webhook-django-fastapi-python/">Django and FastAPI</a>, <a href="/blog/woocommerce-stripe-order-pending-webhook/">WooCommerce orders stuck on pending</a> and <a href="/blog/paypal-webhook-not-working-verify-signature/">PayPal webhook verification</a>.</p>

        <h2>Verify it in your own code</h2>
        <p>Use the gateway library when there is one. For Stripe in Laravel:</p>
        <pre>{`use Stripe\\Webhook;

$event = Webhook::constructEvent(
    $request->getContent(),
    $request->header('Stripe-Signature'),
    config('services.stripe.webhook_secret')
);`}</pre>
        <p>In Node.js with Express:</p>
        <pre>{`app.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const event = stripe.webhooks.constructEvent(
    req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET
  )
  res.sendStatus(200)
})`}</pre>
        <p>A valid signature only proves the request came from Stripe. Stripe can still send the same event twice or out of order, so record each event ID once and act on the current state of the object. My <a href="https://github.com/Hanzalah45/laravel-stripe-event-guard">laravel-stripe-event-guard</a> package does this for Laravel, and <a href="https://github.com/Hanzalah45/stripe-webhook-examples">stripe-webhook-examples</a> has handlers for other stacks.</p>

        <h2>Questions</h2>
        {FAQ.map(([q, a]) => (
          <div key={q}>
            <h3 style={{ fontSize: '1.2rem', margin: '26px 0 8px' }}>{q}</h3>
            <p>{a}</p>
          </div>
        ))}

        <hr />
        <p>Still stuck? I fix webhook and payment problems in Laravel, Node.js, Next.js, Python and WordPress, for Stripe, PayPal and other gateways, as a fixed-price job. See how I work as a <a href="/stripe-developer/">Stripe developer</a> or for <a href="/payment-gateways/">other payment gateways</a>, hire me on <a href={SITE.upwork}>Upwork</a>, or <a href="/#contact">send me the error</a>.</p>
        <p className="kicker">Built by Hanzalah Seikhai, Stripe Professional Payments and Billing Developer. Schemes checked against each gateway&apos;s docs and tested against Stripe&apos;s own library.</p>
      </article>
    </div>
  )
}
