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
    slug: 'woocommerce-wordpress', name: 'WordPress and WooCommerce',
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
    slug: 'react-native-flutter', name: 'React Native and Flutter',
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
