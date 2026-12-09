// Single place for site-wide settings and content. Edit text here, not inside components.

// Set NEXT_PUBLIC_SITE_URL in the host settings if you move to your own domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://hanzalah-seikhai.vercel.app').replace(/\/$/, '')

export const SITE = {
  name: 'Hanzalah Seikhai',
  role: 'Stripe developer',
  email: 'hanzalasohail8@gmail.com',
  phone: '+923218771073',
  phoneLabel: '+92 321 8771073',
  // Canonical Upwork profile URL (the vanity URL; the archived public page of 5 Dec 2026 sets
  // rel=canonical and og:url to it, and search results list it). Used for every Upwork link.
  upwork: 'https://www.upwork.com/freelancers/them19',
  // Old ID form of the same profile. Kept only as the second sameAs entry in the Person schema.
  upworkLegacy: 'https://www.upwork.com/freelancers/~01b3e216db1f39f00b',
  linkedin: 'https://www.linkedin.com/in/hanzalah-seikhai',
  github: 'https://github.com/Hanzalah45',
  x: 'https://x.com/hanzalahseikhai',
  whatsapp: 'https://wa.me/923218771073',
  cert: 'https://stripecertifications.credential.net/945a0a8a-c72f-4d55-a6c0-d8c0f32dd103',
  certId: '202677013',
  fiverr: 'https://www.fiverr.com/hanzalahsohail',
  contra: 'https://contra.com/hanzalah_seikhai_0uqt0c3y',
  devto: 'https://dev.to/hanzalah45',
  hashnode: 'https://hashnode.com/@hanzalahseikhai',
  medium: 'https://medium.com/@hanzalasohail8',
  peerlist: 'https://peerlist.io/hanzalahseikhai',
  certName: 'Stripe Professional Payments Developer',
  certBilling: 'https://stripecertifications.credential.net/f3a33e2f-9cdb-4cfa-940b-530b5cf1f9f9',
  certBillingId: '203051883',
  certBillingName: 'Stripe Professional Billing Developer',
}

export const TITLE = 'Hanzalah Seikhai | Stripe Professional Payments Developer'
export const DESCRIPTION =
  'Stripe developer, 2x Stripe certified. Stripe payment integration, webhooks, subscriptions and Connect in Laravel, Node.js, WordPress and mobile apps.'

export const NAV = [
  { href: '/#problems', label: 'Problems' },
  { href: '/#services', label: 'Services' },
  { href: '/#stack', label: 'Stack' },
  { href: '/#work', label: 'Work' },
  { href: '/#clients', label: 'Clients' },
]

export const STATS = [
  { n: 50, s: '+', label: 'jobs completed on Upwork' },
  { n: 35, s: '+', label: 'client reviews on Upwork' },
  { n: 3, s: '', label: 'video testimonials from clients' },
  { n: 48, s: 'h', label: "start to finish on one project, per the client's review" },
]

export const STATEMENT = {
  lead: 'When a customer pays and the order does not update, you lose the sale twice: a refund and a support ticket.',
  rest: 'I fix and build Stripe subscriptions, Stripe Connect, webhooks and custom payment gateways inside apps that are already live.',
}

export const PROBLEMS = [
  ['Failed webhooks', 'Stripe sends the event and your app rejects it or never sees it.'],
  ['Orders stuck on pending', 'The customer paid, but the order never moves to paid.'],
  ['Double charges', 'The same payment is created or processed twice.'],
  ['Subscriptions that do not renew', 'Plans lapse because failed payments are not handled.'],
  ['Sellers waiting for payouts', 'Marketplace splits and transfers that never complete.'],
  ['Gateways with no plugin', 'A local or niche provider, connected through its API.'],
]

export const SERVICES = [
  {
    title: 'Payments that broke',
    text: 'Failed webhooks, orders stuck on pending, duplicate charges. Fixed in your live app.',
    cta: 'Webhook or payment bug fix',
    href: 'https://www.upwork.com/services/product/development-it-your-stripe-webhook-or-payment-bug-fixed-failed-events-pending-orders-2126894833813963507',
  },
  {
    title: 'Billing that renews',
    text: 'Stripe subscriptions with Checkout, the Customer Portal and failed payment handling.',
    cta: 'Subscriptions in Laravel',
    href: 'https://www.upwork.com/services/product/development-it-a-fully-integrated-stripe-or-paypal-payment-gateway-in-laravel-2073434345514225653',
  },
  {
    title: 'Marketplaces that pay out',
    text: 'Stripe Connect: seller onboarding, split payments and automated payouts.',
    cta: 'Connect payouts',
    href: 'https://www.upwork.com/services/product/development-it-stripe-connect-payouts-and-split-payments-set-up-for-your-marketplace-app-2127225452006148813',
  },
]

export const ALSO = [
  {
    title: 'PayPal Checkout',
    text: 'In Laravel or PHP, confirmed on the server and tested in the PayPal sandbox.',
    href: 'https://www.upwork.com/services/product/development-it-paypal-checkout-integrated-into-your-laravel-or-php-app-sandbox-tested-2126896351274175617',
  },
  {
    title: 'Custom payment gateways',
    text: 'Your provider connected to your Laravel store through its API.',
    href: 'https://www.upwork.com/services/product/development-it-a-custom-payment-gateway-api-integrated-into-your-laravel-online-store-2126899012056747137',
  },
  {
    title: 'Stripe in Next.js, Node.js or Supabase',
    text: 'Plans, Checkout, the Customer Portal and access control.',
    href: 'https://www.upwork.com/services/product/development-it-stripe-subscriptions-set-up-in-your-next-js-node-js-or-supabase-app-2127224047052720845',
  },
  {
    title: 'Stripe in Lovable or Replit apps',
    text: 'Payments fixed and finished in an app an AI tool started.',
    href: 'https://www.upwork.com/services/product/development-it-stripe-payments-fixed-and-finished-in-your-lovable-replit-or-ai-built-app-2127226477920750721',
  },
]

export const STACK = [
  { title: 'Payments', what: 'Taking money and keeping the books in sync', items: ['Stripe Checkout and Billing', 'Stripe Customer Portal', 'Stripe Connect', 'Webhooks and idempotency', 'PayPal Checkout', 'Square and Braintree', 'Authorize.Net and NETbilling', 'Razorpay and Adyen', 'Custom gateway APIs'] },
  { title: 'Backend', what: 'Where the payment logic lives', items: ['Laravel and PHP', 'Node.js', 'Python, Django and FastAPI', 'MySQL and PostgreSQL', 'REST APIs', 'Queues and scheduled jobs', 'PHPUnit tests'] },
  { title: 'Frontend', what: 'What your customer sees', items: ['React', 'Next.js', 'Vue and Nuxt', 'React Native and Flutter apps', 'JavaScript'] },
  { title: 'Platforms', what: 'Hosting and the tools around the payment', items: ['AWS, EC2 and S3', 'Supabase', 'Cloudflare Workers', 'Lovable and Replit apps', 'GoHighLevel', 'WordPress and WooCommerce', 'Shopify', 'Twilio and Klaviyo', 'n8n'] },
]

export const FEATURE = {
  img: '/img/p1.jpg', w: 1000, h: 812,
  alt: 'ProStart Leasing portal dashboard with applications, approvals and funded volume',
  title: 'ProStart Leasing',
  lead: 'A lease-to-own equipment business, moved from manual steps and scattered tools to one portal.',
  body: 'Stripe recurring billing, a pricing engine that recalculates the early purchase price after every payment, built-in e-signature, three roles, and an application workflow from submission to payoff. Laravel, React, MySQL.',
  result: '"delivered exactly what I needed"',
}

export const WORK = [
  { img: '/img/p3.jpg', alt: 'Camp registration page with sessions limited to 20 spots', title: 'BuildBot STEM Academy', text: 'Camp registration with Stripe checkouts capped at 20 spots per session', result: 'Delivered in 48 hours' },
  { img: '/img/p2.jpg', alt: 'Learning management system dashboard', title: 'Language school LMS', text: 'Built from scratch in Laravel, with Stripe payments, attendance and grades', result: '"meets all requirements"' },
  { img: '/img/p4.jpg', alt: 'eCert healthcare training platform', title: 'eCert', text: 'Stripe subscription billing during a Symfony to Laravel migration', result: '500+ companies, 50,000+ users' },
  { img: '/img/p5.jpg', alt: 'HealthCareTalentLink home page', title: 'HealthCareTalentLink', text: 'Stripe Connect that holds funds until an offer is accepted', result: 'Team of 10+ engineers' },
  { img: '/img/p6.jpg', alt: 'Rescue Spot shelter dashboard with application statistics', title: 'Rescue Spot', text: 'About 8 months of API integrations and updates on a US pet adoption platform with 46,000+ listings', result: '"an integral part of our updates"' },
  { img: '/img/p7.jpg', alt: 'CMMB medical donations program portal', title: 'CMMB medical donations portal', text: 'Security vulnerabilities patched, bugs fixed and AWS infrastructure set up', result: '"the kind of developer you want on a sensitive project"' },
  { img: '/img/p8.jpg', alt: 'Reeds law firm website', title: 'Reeds, UK law firm', text: 'Practice and finance modules on a multi-tenant Laravel platform', result: 'Team of 15 to 18 engineers' },
]

export const DEMOS = [
  { img: '/img/p11.jpg', alt: 'Terminal running the stripe-guard replay command and the package tests', title: 'Laravel Stripe Event Guard', text: 'Open source Laravel package: each Stripe webhook event runs once, even after a failed handler, old events cannot overwrite new state, and missed events are replayed from the Stripe Events API. 24 automated tests.', href: 'https://github.com/Hanzalah45/laravel-stripe-event-guard' },
  { img: '/img/p9.jpg', alt: 'Routewise lead dashboard', title: 'Routewise', text: 'Lead-to-CRM automation: signed webhooks, de-duplication, scoring, routing and CRM sync with retries. 1496 automated tests.', href: 'https://github.com/Hanzalah45/routewise-lead-automation' },
  { img: '/img/p10.jpg', alt: 'Ledgerly invoice review dashboard', title: 'Ledgerly', text: 'Invoice review for accounts payable: PDF extraction, PO matching and approval chains. 169 automated tests.', href: 'https://github.com/Hanzalah45/ledgerly-invoice-review' },
]

export const VIDEOS = [
  { src: '/videos/client-1.mp4', poster: '/img/v1.jpg', name: 'Nicole P., CEO, Rescue Spot', meta: 'Pet adoption platform · 0:27', zoom: true },
  { src: '/videos/client-2.mp4', poster: '/img/v2.jpg', name: 'Dinsdale, CEO, Glitch Technologies', meta: 'Payment gateway integration · 0:38' },
  { src: '/videos/client-3.mp4', poster: '/img/v3.jpg', name: 'Leo H., IT Manager, CMMB', meta: 'Medical donations portal · 0:14' },
]

// /services page
export const ALL_SERVICES = [
  ['Stripe webhook and payment bug fixes', 'Failed charges, double charges and orders that do not update on a live app. I verify webhook signatures on the raw request body, handle duplicate events with idempotency, and bring your database back in sync with Stripe, so orders and access update when a payment does.', 'Stripe webhook or payment bug fix', 'development-it-your-stripe-webhook-or-payment-bug-fixed-failed-events-pending-orders-2126894833813963507'],
  ['Stripe subscription billing', 'Subscriptions and recurring billing with Stripe Checkout, the Customer Portal and failed payment handling, in Laravel, PHP, Node.js, Next.js or Supabase apps.', 'Stripe subscriptions in Laravel', 'development-it-a-fully-integrated-stripe-or-paypal-payment-gateway-in-laravel-2073434345514225653'],
  ['Stripe Connect for marketplaces', 'Multi-vendor marketplace payments: seller onboarding, split payments and automated payouts to vendors or sellers.', 'Stripe Connect payouts and split payments', 'development-it-stripe-connect-payouts-and-split-payments-set-up-for-your-marketplace-app-2127225452006148813'],
  ['Stripe Checkout in Laravel or PHP', 'One-time payments with Stripe Checkout, with order status updated from the server.', 'Stripe Checkout in Laravel or PHP', 'development-it-a-payment-gateway-integration-in-your-laravel-or-php-app-stripe-or-paypal-2126892581257153229'],
  ['PayPal integration', 'PayPal Checkout with payment confirmation on the server and webhooks, so a paid order is never lost. Tested in the PayPal sandbox.', 'PayPal Checkout in Laravel or PHP', 'development-it-paypal-checkout-integrated-into-your-laravel-or-php-app-sandbox-tested-2126896351274175617'],
  ['Custom payment gateway integration', 'Your payment provider connected to your Laravel or PHP store after I review its API documentation, with callbacks and order status updates.', 'Custom payment gateway API', 'development-it-a-custom-payment-gateway-api-integrated-into-your-laravel-online-store-2126899012056747137'],
  ['Stripe in Next.js, Node.js or Supabase', 'Plans, Checkout, the Customer Portal and access control for apps on a JavaScript stack.', 'Stripe subscriptions in Next.js, Node.js or Supabase', 'development-it-stripe-subscriptions-set-up-in-your-next-js-node-js-or-supabase-app-2127224047052720845'],
  ['Stripe in Lovable, Replit or AI-built apps', 'Payments fixed and finished in an app that an AI tool started.', 'Stripe fixed in an AI-built app', 'development-it-stripe-payments-fixed-and-finished-in-your-lovable-replit-or-ai-built-app-2127226477920750721'],
].map(([title, text, cta, slug]) => ({ title, text, cta, href: 'https://www.upwork.com/services/product/' + slug }))

export const AROUND = [
  { title: 'GoHighLevel payments', text: 'Order forms, funnel checkouts and workflows that run after payment.', link: 'https://www.upwork.com/services/product/development-it-gohighlevel-payments-set-up-order-form-checkout-and-paid-workflows-2126898001257079357' },
  { title: 'API integrations around the payment flow', text: 'Shopify, Klaviyo, Twilio and GoHighLevel over REST APIs.' },
  { title: 'Laravel and PHP rescue', text: 'Broken updates, failed deployments and half finished builds left by a previous developer.', link: 'https://www.upwork.com/services/product/development-it-a-full-stack-web-application-built-with-laravel-react-and-node-js-2073563701555757298' },
]

export const STEPS = [
  ['Send the symptom', 'The Stripe or PayPal error, the webhook delivery log, or two lines on what is going wrong, plus your stack. I reply with a first step.'],
  ['A small first milestone', 'You see working code before you commit to more.'],
  ['Problems flagged before they are built', 'I tell you what in the scope will not work before I build it.'],
  ['Documented handover', 'A written handover at the end, so you or your next developer can run it without me.'],
]

export const FAQ = [
  ['What do you need from me to start?', 'The Stripe or PayPal error, the webhook delivery log, or two lines on what is going wrong, plus your stack.'],
  ['Do you work on an app that another developer built?', 'Yes. Most of my work is inside existing Laravel, PHP, Node.js and React apps, including half finished builds left by a previous developer.'],
  ['How is payment handled?', 'Through Upwork. On a fixed-price listing, Upwork holds the payment until you approve the work.'],
  ['Which stacks do you work with?', 'Laravel, PHP, Node.js, React, JavaScript, MySQL, the Stripe API, Stripe Checkout, Stripe Billing, Stripe Connect, PayPal, GoHighLevel and REST APIs.'],
  ['What time zones do you cover?', 'I reply within a few hours, with overlap for US, UK and EU working hours.'],
]

/* ---------- v2 (studio-style layout) ---------- */
export const NAV2 = [
  { href: '/services/', label: 'Services', menu: true },
  { href: '/stripe-developer/', label: 'Hire' },
  { href: '/payment-gateways/', label: 'Gateways' },
  { href: '/#work', label: 'Work' },
  { href: '/blog/', label: 'Notes' },
  { href: '/about/', label: 'About' },
  { href: '/#contact', label: 'Contact' },
]

export const MENU_SERVICES = [
  ['Payment bug fixes', 'Webhooks, double charges, stuck orders'],
  ['Subscription billing', 'Checkout, Customer Portal, renewals'],
  ['Stripe Connect', 'Seller onboarding and payouts'],
  ['PayPal and custom gateways', 'Any provider with an API'],
]

export const HERO_CARDS = [
  { img: '/img/hero.jpg', alt: 'Hanzalah Seikhai', label: 'Developer', pos: 'c1', object: '50% 12%' },
  { img: '/img/p1.jpg', alt: 'ProStart Leasing portal', label: 'Subscriptions', pos: 'c2' },
  { img: '/img/p3.jpg', alt: 'BuildBot checkout', label: 'Checkout', pos: 'c3' },
  { img: '/img/p5.jpg', alt: 'HealthCareTalentLink', label: 'Connect', pos: 'c4' },
]

export const TRUST = [
  ['50+', 'jobs completed on Upwork'],
  ['35+', 'client reviews on Upwork'],
  ['48h', 'one Stripe build, start to finish'],
]

export const TICKER = ['Stripe Billing', 'Webhooks', 'Stripe Connect', 'Laravel', 'PayPal Checkout', 'Node.js', 'Custom gateways', 'Next.js', 'Supabase', 'React']

export const STATEMENT2 = [
  ['I am a one-person payments developer who ', false],
  ['fixes', true], [' what is broken, ', false], ['builds', true],
  [' what is missing, and tells you straight when something in the scope will not work. That is why clients come back.', false],
]

export const STATS2 = [
  { n: 50, s: '+', label: 'Jobs completed on Upwork' },
  { n: 35, s: '+', label: 'Client reviews' },
  { n: 3, s: '', label: 'Video testimonials' },
  { n: 48, s: 'h', label: 'Fastest Stripe build' },
]

export const SERVICE_CARDS = [
  { color: 'sand', title: 'Payment bug fixes', text: 'Failed webhooks, double charges and orders that stay pending. I find the cause in your live app and bring your database back in sync with Stripe.', tags: ['Stripe', 'Webhooks', 'Laravel', 'Node.js'], cta: 'Webhook or payment bug fix', href: SERVICES[0].href, visual: 'webhook' },
  { color: 'mint', title: 'Subscription billing', text: 'Plans, Stripe Checkout, the Customer Portal and failed payment handling, so renewals run without anyone watching them.', tags: ['Stripe Billing', 'Checkout', 'Portal'], cta: 'Subscriptions in Laravel', href: SERVICES[1].href, visual: 'plans' },
  { color: 'peach', title: 'Marketplaces that pay out', text: 'Stripe Connect: seller onboarding, split payments and automated payouts to vendors.', tags: ['Stripe Connect', 'Payouts', 'Split payments'], cta: 'Connect payouts', href: SERVICES[2].href, visual: 'split' },
  { color: 'butter', title: 'PayPal and custom gateways', text: 'PayPal Checkout confirmed on the server, or a local provider connected through its API with callbacks and order status updates.', tags: ['PayPal', 'REST APIs', 'Callbacks'], cta: 'Custom payment gateway API', href: ALSO[1].href, visual: 'gateway' },
  { color: 'blush', title: 'Stripe on a JavaScript stack', text: 'Plans, Checkout, the Customer Portal and access control in Next.js, Node.js or Supabase apps, including apps an AI tool started.', tags: ['Next.js', 'Supabase', 'Lovable', 'Replit'], cta: 'Stripe in Next.js, Node.js or Supabase', href: ALSO[2].href, visual: 'steps' },
]

export const CASES = [
  { img: '/img/p6.jpg', w: 900, h: 461, alt: 'Rescue Spot shelter dashboard with application statistics', cat: 'Pet adoption platform', title: 'Rescue Spot', text: 'About 8 months of API integrations and updates on a US pet adoption platform with 46,000+ listings.', quote: '"an integral part of our updates"' },
  { img: '/img/p2.jpg', w: 900, h: 707, alt: 'Language school LMS dashboard', cat: 'Learning management system', title: 'Language school LMS', text: 'Built from scratch in Laravel, with Stripe payments, attendance and grades.', quote: '"meets all requirements"' },
  { img: '/img/p1.jpg', w: 1000, h: 812, alt: 'ProStart Leasing portal dashboard', cat: 'Lease-to-own portal', title: 'ProStart Leasing', text: 'Stripe recurring billing, a pricing engine that recalculates the early purchase price after every payment, e-signature and three roles. Laravel, React, MySQL.', quote: '"delivered exactly what I needed"' },
]

export const MORE_WORK = [
  { img: '/img/p3.jpg', alt: 'BuildBot camp registration', title: 'BuildBot STEM Academy', text: 'Camp registration with Stripe checkouts capped at 20 spots per session. Delivered in 48 hours.' },
  { img: '/img/p4.jpg', alt: 'eCert platform', title: 'eCert', text: 'Stripe subscription billing during a Symfony to Laravel migration. 500+ companies and 50,000+ users.' },
  { img: '/img/p5.jpg', alt: 'HealthCareTalentLink', title: 'HealthCareTalentLink', text: 'Stripe Connect that holds funds until an offer is accepted.' },
  { img: '/img/p7.jpg', alt: 'CMMB portal', title: 'CMMB donations portal', text: 'Security vulnerabilities patched, bugs fixed and AWS set up.' },
  { img: '/img/p8.jpg', alt: 'Reeds law firm site', title: 'Reeds, UK law firm', text: 'Practice and finance modules on a multi-tenant Laravel platform.' },
]

export const PROCESS = [
  ['Send the symptom', 'The Stripe or PayPal error, the webhook delivery log, or two lines on what is going wrong, plus your stack. I reply with a first step.'],
  ['Small first milestone', 'You see working code before you commit to more.'],
  ['Problems flagged early', 'I tell you what in the scope will not work before I build it.'],
  ['Documented handover', 'A written handover at the end, so you or your next developer can run it without me.'],
]

export const REVIEWS = [
  { quote: '"delivered exactly what I needed"', who: 'ProStart Leasing', what: 'Lease-to-own portal' },
  { quote: '"meets all requirements"', who: 'Language school LMS', what: 'Laravel build with Stripe' },
  { quote: '"an integral part of our updates"', who: 'Rescue Spot', what: 'Pet adoption platform' },
  { quote: '"the kind of developer you want on a sensitive project"', who: 'CMMB', what: 'Medical donations portal' },
]

export const GLANCE = [
  ['Services', 'Stripe bug fixes, subscriptions, Stripe Connect, PayPal, custom gateways'],
  ['Stacks', 'Laravel, PHP, Node.js, React, Next.js, Supabase'],
  ['Reply time', 'Within a few hours, with overlap for US, UK and EU hours'],
  ['Payment', 'Through Upwork, held until you approve the work on fixed-price listings'],
  ['Good fit', 'Live apps with a payment problem, or half finished builds from a previous developer'],
]

export const CTA_CHIPS = ['Webhooks', 'Subscriptions', 'Connect payouts', 'PayPal', 'Custom gateways', 'Laravel', 'Node.js', 'Next.js']
