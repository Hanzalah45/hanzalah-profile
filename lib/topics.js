// Groups notes by topic, so each note links to its closest notes and the right hire page.

export const TOPICS = {
  subscriptions: {
    hire: { href: '/stripe-developer/subscriptions/', label: 'Stripe subscription developer' },
    slugs: ['stripe-checkout-subscription-integration', 'stripe-subscription-failed-payment-handling', 'stripe-free-trial-subscription', 'stripe-customer-portal-setup', 'stripe-test-clocks-subscription-testing', 'stripe-tax-setup', 'laravel-cashier-stripe-webhook-not-working', 'stripe-supabase-lovable-payment-not-updating'],
  },
  connect: {
    hire: { href: '/stripe-developer/stripe-connect/', label: 'Stripe Connect developer' },
    slugs: ['stripe-connect-split-payments-laravel', 'stripe-payout-reconciliation-balance-transactions'],
  },
  gateways: {
    hire: { href: '/payment-gateways/', label: 'payment gateway integration developer' },
    slugs: ['stripe-vs-paypal-square-braintree', 'migrate-paypal-braintree-to-stripe', 'paypal-webhook-not-working-verify-signature', 'payment-gateway-integration-square-authorize-net-braintree'],
  },
  webhooks: {
    hire: { href: '/stripe-developer/', label: 'Stripe developer for hire' },
    slugs: ['stripe-webhook-nextjs-app-router', 'stripe-webhook-django-fastapi-python', 'stripe-webhook-signature-verification-failed-laravel', 'woocommerce-stripe-order-pending-webhook', 'stripe-customer-paid-order-still-pending', 'stripe-duplicate-charges-idempotency', 'stripe-paymentintent-statuses-events', 'stripe-refunds-api-example'],
  },
}

export function topicOf(slug) {
  return Object.values(TOPICS).find((t) => t.slugs.includes(slug)) || { hire: { href: '/stripe-developer/', label: 'Stripe developer for hire' }, slugs: [] }
}

// Up to 3 notes on the same topic, then the next notes in the list, 5 in total.
export function relatedPosts(slug, posts) {
  const topic = topicOf(slug)
  const same = topic.slugs.filter((s) => s !== slug).map((s) => posts.find((p) => p.slug === s)).filter(Boolean).slice(0, 3)
  const at = posts.findIndex((p) => p.slug === slug)
  const out = [...same]
  for (let n = 1; out.length < 5 && n < posts.length; n++) {
    const p = posts[(at + n) % posts.length]
    if (p.slug !== slug && !out.includes(p)) out.push(p)
  }
  return out
}

// The stack hire page that fits a note best, by words in its slug.
export function stackOf(slug) {
  if (/laravel|cashier|woocommerce/.test(slug)) return slug.includes('woocommerce') ? { href: '/stripe-developer/woocommerce-wordpress/', label: 'Stripe developer for WooCommerce' } : { href: '/stripe-developer/laravel/', label: 'Stripe Laravel integration' }
  if (/nextjs/.test(slug)) return { href: '/stripe-developer/nextjs/', label: 'Stripe developer for Next.js' }
  if (/django|fastapi|python/.test(slug)) return { href: '/stripe-developer/django-python/', label: 'Stripe developer for Python' }
  if (/supabase|lovable/.test(slug)) return { href: '/stripe-developer/supabase-lovable/', label: 'Stripe developer for Supabase and AI-built apps' }
  if (/react-native|flutter/.test(slug)) return { href: '/stripe-developer/react-native-flutter/', label: 'Stripe developer for React Native and Flutter' }
  return { href: '/stripe-developer/laravel/', label: 'Stripe Laravel integration' }
}
