// Stack specific hire pages at /stripe-developer/<slug>/
export const STACKS = [
  {
    slug: 'laravel', name: 'Laravel and PHP',
    intro: 'Stripe Checkout, Stripe Billing with Laravel Cashier or the plain Stripe PHP library, Stripe Connect payouts, and webhooks that keep orders and subscriptions in sync.',
    points: ['Laravel Cashier subscriptions, trials and the Customer Portal', 'Webhook routes with signature checks, CSRF exclusion and queued jobs', 'Stripe Connect split payments and payouts for marketplaces', 'PayPal, Authorize.Net and local gateways next to Stripe'],
    notes: ['laravel-cashier-stripe-webhook-not-working', 'stripe-webhook-signature-verification-failed-laravel', 'stripe-connect-split-payments-laravel'],
  },
  {
    slug: 'nextjs', name: 'Next.js and Node.js',
    intro: 'Stripe in Next.js App Router and Node.js backends: Checkout, subscriptions, the Customer Portal and webhook route handlers that verify the raw body.',
    points: ['App Router route handlers for Stripe webhooks', 'Subscriptions with access control tied to the subscription status', 'Stripe on Vercel, with the right secrets per environment', 'Express and NestJS backends'],
    notes: ['stripe-webhook-nextjs-app-router', 'stripe-checkout-vs-payment-intents', 'stripe-duplicate-charges-idempotency'],
  },
  {
    slug: 'django-python', name: 'Python, Django and FastAPI',
    intro: 'Stripe in Django and FastAPI apps: Checkout, subscriptions, webhook views that read the raw body, and background jobs for slow work.',
    points: ['Django webhook views with csrf_exempt and signature checks', 'FastAPI endpoints that read the raw request body', 'Subscriptions and billing state kept in your database', 'Celery or background tasks for fulfilment'],
    notes: ['stripe-webhook-django-fastapi-python', 'stripe-subscription-failed-payment-handling', 'stripe-duplicate-charges-idempotency'],
  },
  {
    slug: 'woocommerce-wordpress', name: 'WordPress and WooCommerce', metaTitle: 'WooCommerce Stripe Developer for Hire | Hanzalah Seikhai',
    intro: 'Stripe and other gateways in WooCommerce stores: orders stuck on pending or on hold, webhook setup, and payment plugins that stopped working after an update.',
    points: ['WooCommerce Stripe webhook and signing secret setup', 'Orders stuck on pending payment or on hold', 'Caching and firewall rules that block payment callbacks', 'PayPal and local gateways in WooCommerce'],
    notes: ['woocommerce-stripe-order-pending-webhook', 'stripe-customer-paid-order-still-pending', 'payment-gateway-integration-square-authorize-net-braintree'],
  },
  {
    slug: 'shopify', name: 'Shopify',
    intro: 'Payments around Shopify stores: Stripe for custom flows outside Shopify checkout, subscriptions, and syncing payments and orders through the Shopify API.',
    points: ['Custom apps and storefronts that take payment with Stripe', 'Order and customer sync with the Shopify Admin API', 'Subscriptions and deposits outside the standard checkout', 'Klaviyo and other tools that react to payments'],
    notes: ['stripe-checkout-vs-payment-intents', 'payment-gateway-integration-square-authorize-net-braintree', 'stripe-customer-paid-order-still-pending'],
  },
  {
    slug: 'react-native-flutter', name: 'React Native and Flutter', metaTitle: 'Stripe Developer for React Native and Flutter Apps',
    intro: 'Stripe in mobile apps with PaymentSheet, Apple Pay and Google Pay, with PaymentIntents created on your server and fulfilment from webhooks.',
    points: ['PaymentSheet in React Native and Flutter', 'Server side PaymentIntents and saved cards', 'Apple Pay and Google Pay setup', 'Webhook based fulfilment so a closed app never loses a payment'],
    notes: ['stripe-react-native-flutter-payment-sheet', 'stripe-checkout-vs-payment-intents', 'stripe-duplicate-charges-idempotency'],
  },
  {
    slug: 'supabase-lovable', name: 'Supabase, Lovable and AI-built apps',
    intro: 'Payments fixed and finished in apps started with Lovable, Bolt, Replit or Cursor on Supabase: Edge Function webhooks, user upgrades and live keys.',
    points: ['Supabase Edge Function webhooks with signature checks', 'Upgrading the right user after payment', 'Row Level Security and the service role key done safely', 'Moving a test mode build to live payments'],
    notes: ['stripe-supabase-lovable-payment-not-updating', 'stripe-webhook-nextjs-app-router', 'stripe-subscription-failed-payment-handling'],
  },
]

const EXTRA = {
  'laravel': {
    problems: [
      ['The webhook returns 419', 'Stripe sends no CSRF token. A webhook route that sits behind the web middleware group is rejected by Laravel before your code runs. Cashier excludes its own route, but a custom route needs the same exclusion, or it should live in the API routes.'],
      ['Signature verification fails', 'The signing secret is different for the Stripe CLI, for each dashboard endpoint, and for test and live mode. After you change STRIPE_WEBHOOK_SECRET, a cached config keeps the old value until you clear it. Anything that changes the raw body before the check also breaks it.'],
      ['The subscription status in my database is wrong', 'Cashier keeps status in your database from webhook events. If events do not arrive, or the queue worker is not running, the data drifts from Stripe. I check the event log in Stripe, the route, the queue and the failed jobs table, in that order.'],
    ],
    faqs: [
      ['Do I need Laravel Cashier?', 'Not always. Cashier is a good fit for standard subscriptions with trials and the Customer Portal. For marketplaces with Stripe Connect, or for a custom one-off flow, the plain Stripe PHP library is often simpler and easier to read later.'],
      ['Can you fix a Cashier webhook that stopped working?', 'Yes. Send me the failing event from the Stripe dashboard and the error from your logs. Most cases come down to the route, the signing secret or the queue.'],
      ['Can you add Stripe Connect payouts to a Laravel app that is already live?', 'Yes. I have built split payments and held funds for marketplaces. I test it in Stripe test mode first.'],
    ],
  },
  'nextjs': {
    problems: [
      ['Signature verification fails in the App Router', 'Stripe needs the exact raw body. In a route handler that means reading it with request.text(). Calling request.json() first changes the bytes and the check fails.'],
      ['It works locally but not on Vercel', 'Environment variables are set per environment on Vercel, and a change only applies after a new deploy. The live webhook endpoint also has its own signing secret, different from the one the Stripe CLI printed on your laptop.'],
      ['Orders are fulfilled twice or not at all', 'Stripe retries events and does not promise their order. I store the event ID, make the handler safe to run twice, return a 2xx response fast and move slow work out of the request.'],
    ],
    faqs: [
      ['Should I use Stripe Checkout or the Payment Element?', 'Checkout is the faster choice and handles many payment methods for you. The Payment Element or PaymentIntents fit better when you need full control of the page. I explain the trade-off in my note on Checkout versus PaymentIntents.'],
      ['Do I need a database for subscriptions?', 'Yes. Keep the customer ID and the subscription status in your own database, updated from webhooks, so your app can check access without calling Stripe on every request.'],
      ['Do you also work with the Pages Router, Express or NestJS?', 'Yes. The ideas are the same in every Node.js setup: raw body, signature check, safe repeats and a fast response.'],
    ],
  },
  'django-python': {
    problems: [
      ['The Django webhook view returns 403', 'Django checks a CSRF token on POST requests and Stripe does not send one. The webhook view needs csrf_exempt, and the signature check takes the place of the token.'],
      ['FastAPI fails the signature check', 'Stripe signs the raw bytes. If the endpoint declares a Pydantic body, FastAPI parses the JSON first. Read the bytes with await request.body() and verify them before you parse anything.'],
      ['Stripe shows timeouts on my endpoint', 'If the view sends email, builds files or calls other APIs before it answers, Stripe gives up and retries. I answer first and hand the slow work to Celery or another background task.'],
    ],
    faqs: [
      ['Should I use dj-stripe or the Stripe Python library?', 'dj-stripe mirrors Stripe objects in your database and saves time on larger billing systems. For a small, clear flow the official stripe library is easier to understand and has fewer moving parts. I will tell you which one fits your app.'],
      ['How do you test webhooks locally?', 'With the Stripe CLI. The command stripe listen forwards live test events to your local server and prints the signing secret to use there.'],
      ['Can you add subscriptions to an existing Django project?', 'Yes. I keep billing state in your database, update it from webhooks and add tests for the events that matter.'],
    ],
  },
  'woocommerce-wordpress': {
    problems: [
      ['Orders stay on pending payment or on hold', 'The customer paid, but WooCommerce never heard about it. Stripe sends the result by webhook, so the usual causes are a missing or wrong webhook endpoint, an empty signing secret field, or a request that never reaches the site.'],
      ['A firewall or cache blocks the callback', 'Security plugins, Cloudflare rules and page caching can block or serve a stale answer to Stripe. I check the delivery log in Stripe, then your firewall and cache rules, and allow the webhook path.'],
      ['Payments broke after going live', 'Live mode has its own keys and its own webhook endpoint and signing secret. A store that still holds test keys, or a live endpoint that was never created, looks fine until the first real order.'],
    ],
    faqs: [
      ['Which Stripe plugin should I use with WooCommerce?', 'The official WooCommerce Stripe Payment Gateway plugin is the usual choice. I work with it, and I can also fix a custom or older plugin when you already depend on it.'],
      ['Can you add PayPal or a local gateway next to Stripe?', 'Yes. I can set up several gateways in one store and keep the order statuses consistent between them.'],
      ['Do you need my Stripe password?', 'No. I never ask for it. A limited role on your Stripe account, or restricted keys, is enough, and I can work on a staging copy of your store first.'],
    ],
  },
  'shopify': {
    problems: [
      ['A customer paid in Stripe but there is no Shopify order', 'When payment happens outside the Shopify checkout, nothing creates the order for you. I create it through the Shopify Admin API from a verified Stripe webhook and link both records.'],
      ['Duplicate orders after webhook retries', 'Stripe sends an event again when it does not get a fast success answer. I store the event ID and the Stripe payment ID so that a repeat never creates a second order.'],
      ['Subscriptions and deposits do not fit the checkout', 'Shopify checkout takes payments through the gateways Shopify supports. Recurring plans, deposits and invoices often live in a small custom app that uses Stripe Billing and syncs the customer back to Shopify.'],
    ],
    faqs: [
      ['Can Stripe replace Shopify Payments inside the standard checkout?', 'Only through what Shopify supports for your plan and country. For flows the checkout cannot handle, I build the payment step outside it, in a custom storefront or app, and sync the result to Shopify.'],
      ['Can you connect Klaviyo or other tools to payments?', 'Yes. After a verified payment event I can send the data to Klaviyo, a CRM or a spreadsheet.'],
      ['Do you build Shopify apps?', 'I build custom apps and backend services that use the Shopify Admin API next to Stripe. Tell me what the flow should do and I will say if it needs an app.'],
    ],
  },
  'react-native-flutter': {
    problems: [
      ['PaymentSheet shows an invalid client secret error', 'The PaymentIntent must be created on your server, and its secret must come from the same Stripe account and the same mode as the publishable key in the app. A test key with a live secret, or the reverse, gives this error.'],
      ['Apple Pay or Google Pay does not appear', 'Apple Pay needs a merchant ID and a certificate linked to your Stripe account. Google Pay needs to be switched on in the app setup and needs a card saved in a Google wallet on the test device.'],
      ['The app closed and the order was lost', 'A user can quit the app after paying but before it shows the result. I fulfil the order from the payment_intent.succeeded webhook on the server, not from the app screen.'],
    ],
    faqs: [
      ['Can I use Stripe for everything I sell in an app?', 'The app stores set the rules. Physical goods and real world services usually go through Stripe. Digital content used inside the app often has to use the store billing. Check the current store rules for your case before you build.'],
      ['Do you support both React Native and Flutter?', 'Yes. Both use Stripe PaymentSheet and the same server side flow, so the backend work is the same.'],
      ['Can customers save cards for later?', 'Yes. I attach the card to a Stripe customer with a SetupIntent, so later charges can run without asking for the card again.'],
    ],
  },
  'supabase-lovable': {
    problems: [
      ['The payment worked but the user was not upgraded', 'The webhook has to verify the signature and then update the user. With Row Level Security on, the public key cannot write that row, so the update runs in an Edge Function with the service role key, kept as a secret on the server.'],
      ['Stripe cannot reach my Edge Function', 'Supabase Edge Functions check for a JWT by default and Stripe does not send one. The webhook function must be deployed with JWT verification turned off, and the Stripe signature check protects it instead.'],
      ['Test mode worked and live mode does not', 'Live mode needs live keys, live prices with their own IDs, and a new webhook endpoint with its own signing secret. A build that still points at test prices fails the first real checkout.'],
    ],
    faqs: [
      ['Can you fix the payment without rewriting my app?', 'Yes. Most Lovable, Bolt, Replit and Cursor builds only need the payment flow and the webhook corrected. I leave the rest of the app as it is.'],
      ['Which Stripe key goes where?', 'The publishable key can sit in the front end. The secret key and the webhook signing secret belong only on the server, for example in Edge Function secrets, never in the browser code.'],
      ['Can you set up subscriptions on Supabase?', 'Yes. I store the Stripe customer ID and the subscription status in your tables, update them from webhooks and tie access to that status.'],
    ],
  },
}

for (const s of STACKS) Object.assign(s, EXTRA[s.slug])
