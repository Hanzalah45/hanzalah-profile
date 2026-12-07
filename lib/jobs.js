// The two job pages under /stripe-developer/. Prices and delivery times are copied from the
// Upwork listings (checked 6 December 2026). Change them here when a listing changes.

const UP = 'https://www.upwork.com/services/product/'

export const JOBS = {
  subscriptions: {
    slug: 'subscriptions',
    name: 'Stripe subscriptions',
    metaTitle: 'Stripe Subscription Developer for Hire | Hanzalah Seikhai',
    description: 'Stripe Professional Billing Developer for subscriptions: plans, Checkout, trials, the Customer Portal, webhooks and failed payments. Fixed price, tested first.',
    h1: 'Stripe subscription developer for hire',
    lead: 'I set up and fix Stripe subscriptions inside apps that already run. A customer pays, their plan turns on in your database, and renewals, failed payments and cancellations change access on their own. No manual steps.',
    listing: UP + 'development-it-stripe-subscriptions-set-up-in-your-next-js-node-js-or-supabase-app-2127224047052720845',
    listingLabel: 'Subscriptions in Next.js, Node.js or Supabase',
    laravel: UP + 'development-it-a-fully-integrated-stripe-or-paypal-payment-gateway-in-laravel-2073434345514225653',
    get: [
      'Stripe products and prices mapped to your plans, monthly or yearly.',
      'Stripe Checkout for the first payment.',
      'The Customer Portal for plan changes, card updates and cancellations.',
      'A webhook endpoint with signature checks and duplicate event handling. It can be an API route or a Supabase Edge Function.',
      'Subscription status saved to your database, with access tied to the active plan.',
      'The full lifecycle tested in test mode. Then we switch to live keys together, and you get handover notes.',
    ],
    problems: [
      ['The customer paid but is still on the free plan', 'The payment worked, but your app never heard about it. Usually the webhook is rejected, the signing secret is wrong, or the user is not matched to the Stripe customer.', 'stripe-supabase-lovable-payment-not-updating'],
      ['Renewals fail and nobody notices', 'Stripe sends invoice.payment_failed and the app ignores it. The customer keeps full access, or loses it with no warning. I set the retry and email settings, and a clear rule for past_due accounts.', 'stripe-subscription-failed-payment-handling'],
      ['Trials end without a warning', 'Stripe sends customer.subscription.trial_will_end three days before a trial ends. Most apps do not use it. I add the reminder and handle a trial that ends with no card on file.', 'stripe-free-trial-subscription'],
      ['Customers email you to cancel or change a card', 'The Customer Portal does this for you. It needs the right settings and the webhooks that keep your database in step.', 'stripe-customer-portal-setup'],
      ['Laravel Cashier stopped updating subscriptions', 'The webhook route, CSRF, the signing secret, the enabled events and the queue worker are the usual causes. I check them in order.', 'laravel-cashier-stripe-webhook-not-working'],
      ['Nobody has tested a renewal', 'A monthly plan cannot wait a month for a test. I use Stripe test clocks to move time forward and run renewals, failed payments and cancellations in minutes.', 'stripe-test-clocks-subscription-testing'],
    ],
    explainTitle: 'Subscription statuses your app has to handle',
    explainIntro: 'Every Stripe subscription has a status. Your app should decide access from the status, not from the checkout page. These are the ones I map in every project.',
    explain: [
      ['trialing', 'The trial is running. Give access.'],
      ['active', 'The latest invoice is paid. Give access.'],
      ['past_due', 'A renewal failed and Stripe is retrying. Many apps keep access for a short grace period and show an update card message.'],
      ['unpaid or canceled', 'Retries are over or the customer cancelled. Remove paid access.'],
      ['incomplete', 'The first payment did not finish, often because 3D Secure was not completed. Do not give access yet.'],
      ['incomplete_expired', 'The first payment never finished in time. Treat it as no subscription.'],
      ['paused', 'A trial ended with no payment method and your settings pause it. Remove access until the customer adds a card.'],
    ],
    eventsTitle: 'The webhook events I handle',
    events: ['checkout.session.completed', 'customer.subscription.created', 'customer.subscription.updated', 'customer.subscription.deleted', 'customer.subscription.trial_will_end', 'invoice.paid', 'invoice.payment_failed'],
    packages: [
      ['Starter', '$149', '4 days', 'One plan.'],
      ['Standard', '$299', '6 days', 'Up to 3 plans, with the Customer Portal.'],
      ['Advanced', '$499', '9 days', 'Adds trials, upgrades and downgrades.'],
    ],
    notIncluded: 'Not in the fixed packages: Stripe Tax setup, multi currency, or moving existing subscribers from another system. Message me first for those and I will quote them.',
    proof: [
      'Stripe recurring billing on the ProStart Leasing lease to own portal. A pricing engine recalculates the early purchase price after every payment.',
      'Stripe subscription billing on eCert, a healthcare training platform with 500+ companies and 50,000+ users, during a Symfony to Laravel migration.',
    ],
    notes: ['stripe-checkout-subscription-integration', 'stripe-subscription-failed-payment-handling', 'stripe-free-trial-subscription', 'stripe-customer-portal-setup', 'stripe-test-clocks-subscription-testing', 'stripe-tax-setup', 'laravel-cashier-stripe-webhook-not-working'],
    faqs: [
      ['Do you need my live Stripe keys?', 'Not to build. I build and test in Stripe test mode. When everything works, we switch to live keys together.'],
      ['Can you fix subscriptions another developer built?', 'Yes. Most of my work is inside existing apps, including half finished builds. I start by reading the webhook logs and the subscription statuses in your Stripe Dashboard.'],
      ['Which stacks do you work with?', 'Next.js, Node.js and Supabase apps, and Laravel and PHP apps, including Laravel Cashier. I also work in WordPress, Python and mobile apps.'],
      ['What happens when a renewal payment fails?', 'Stripe marks the subscription past_due and retries the card on the schedule you set. I make your app show an update card message, keep or remove access on your rule, and restore access when a retry succeeds.'],
      ['Stripe Checkout or a custom payment form?', 'For most subscription apps I suggest Stripe Checkout. It handles 3D Secure, wallets and tax with less code. A custom form with the Payment Element makes sense when the checkout has to live inside your own page.'],
      ['Do you set up Stripe Tax or move existing subscribers?', 'Yes, but not inside the fixed packages. Send me the details and I will quote it first.'],
      ['How is payment handled?', 'Through Upwork. On a fixed-price listing, Upwork holds the payment until you approve the work. You can also hire me on Fiverr or Contra.'],
    ],
  },

  connect: {
    slug: 'stripe-connect',
    name: 'Stripe Connect',
    metaTitle: 'Stripe Connect Developer for Hire | Hanzalah Seikhai',
    description: 'Stripe Connect for marketplaces and platforms: seller onboarding, split payments, platform fees, held funds and payouts. Built in your existing app.',
    h1: 'Stripe Connect developer for marketplaces',
    lead: 'I set up Stripe Connect inside marketplace and platform apps that already run. Sellers connect a Stripe account, customers pay, your platform keeps its fee, and sellers are paid out. I work in your existing Laravel, PHP, Node.js or Next.js code.',
    listing: UP + 'development-it-stripe-connect-payouts-and-split-payments-set-up-for-your-marketplace-app-2127225452006148813',
    listingLabel: 'Stripe Connect payouts and split payments',
    get: [
      'Seller onboarding with Stripe hosted onboarding links.',
      'Account status tracked through webhooks, so only verified sellers receive money.',
      'Customer payments with your platform fee taken on each order.',
      'Transfers and payouts to sellers, saved in your database.',
      'Testing end to end with test sellers. Then we switch to live keys together.',
    ],
    problems: [
      ['Sellers get stuck in onboarding', 'Stripe asks for more details and your app never shows it. I track account.updated and show each seller what is still due.', null],
      ['Payouts do not arrive', 'The transfer was never created, the seller is not verified, or the payout failed at the bank. I trace each case from the payment to the payout.', 'stripe-payout-reconciliation-balance-transactions'],
      ['The platform fee is wrong', 'Fees, refunds and Stripe charges do not add up to the cent. I set the application fee or transfer amount in one place on the server.', 'stripe-connect-split-payments-laravel'],
      ['A refund leaves the platform paying', 'On destination charges and separate transfers, Stripe takes the refund from the platform. I reverse the transfer and the fee when your rules say so.', 'stripe-refunds-api-example'],
      ['Money should wait until the job is done', 'Some platforms must hold the money until a job is accepted or delivered. I keep the funds on the platform and transfer them when your rule is met.', null],
      ['Disputes hit the platform balance', 'With indirect charges, Stripe debits the platform for a dispute. I add the handling to recover it from the seller when that is your policy.', null],
    ],
    explainTitle: 'Pick the charge type before any code',
    explainIntro: 'Stripe Connect has three charge types. The choice decides who the customer sees on the statement, who pays the Stripe fees, and who is debited for refunds and disputes. I settle it with you first.',
    explain: [
      ['Direct charges', 'The customer pays the seller directly and your platform takes an application fee. This fits software platforms where customers buy from the seller, not from you.'],
      ['Destination charges', 'The customer pays your platform and the money moves to one seller in the same step. This fits a branded service, such as a booking site that pays independent providers.'],
      ['Separate charges and transfers', 'The customer pays your platform and you transfer later, to one or more sellers. This fits carts with several sellers, or money that must wait.'],
    ],
    explainAfter: 'Stripe now calls the older Express and Custom account types legacy and offers v2 accounts for new platforms. Connect is also not available for platforms in every country. I check both before we start.',
    eventsTitle: 'The webhook events I handle',
    events: ['account.updated', 'checkout.session.completed', 'payment_intent.succeeded', 'charge.refunded', 'charge.dispute.created', 'transfer.created', 'payout.paid', 'payout.failed'],
    packages: [
      ['Starter', '$249', '5 days', 'Seller onboarding only.'],
      ['Standard', '$449', '8 days', 'Adds payments with your fee and automatic payouts.'],
      ['Advanced', '$699', '12 days', 'Adds refunds, held payments released on your rule, and a payout dashboard link for sellers.'],
    ],
    notIncluded: 'Not in the fixed packages: tax forms, multi currency, or a full marketplace build. Message me first for those and I will quote them.',
    proof: [
      'Stripe Connect on HealthCareTalentLink, a healthcare hiring platform. The payment is held until an offer is accepted. I worked there inside a team of 10+ engineers.',
    ],
    notes: ['stripe-connect-split-payments-laravel', 'stripe-payout-reconciliation-balance-transactions', 'stripe-refunds-api-example', 'stripe-duplicate-charges-idempotency'],
    faqs: [
      ['Do you need my live Stripe keys?', 'Not to build. I build and test in Stripe test mode with test sellers. When everything works, we switch to live keys together.'],
      ['Express, Standard or v2 accounts?', 'It depends on how much of the seller experience you want to own. Hosted onboarding with Express or Standard is the fastest start. I check the current Stripe options for your platform before we build.'],
      ['Can you hold money until a job is done?', 'Yes. I did this on HealthCareTalentLink, where the payment is held until an offer is accepted. The release rule lives in your app, and the transfer runs when it is met.'],
      ['Can you add Connect to the app I already have?', 'Yes. I work in your existing Laravel, PHP, Node.js or Next.js code. I do not rebuild the marketplace around it.'],
      ['Who pays for refunds and disputes?', 'It depends on the charge type. With destination charges and separate transfers, Stripe debits the platform first. I set up the reversal from the seller to match your terms.'],
      ['Is Stripe Connect available in my country?', 'Not in every country. Check the Stripe global availability page for your platform country. I confirm it with you before any work starts.'],
      ['How is payment handled?', 'Through Upwork. On a fixed-price listing, Upwork holds the payment until you approve the work. You can also hire me on Fiverr or Contra.'],
    ],
  },
}

export const JOB_LIST = [JOBS.subscriptions, JOBS.connect]
