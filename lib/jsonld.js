import { SITE, TITLE } from '@/lib/site'

// One Person entity, referenced by @id from every page, so Google joins the site, the
// Stripe credential and the outside profiles into one entity.
export const PERSON_ID = '__SITE__/#person'
export const personRef = { '@id': PERSON_ID }

export const SAME_AS = [SITE.upwork, SITE.upworkLegacy, SITE.fiverr, SITE.contra, SITE.github, SITE.x, SITE.linkedin, SITE.devto, SITE.hashnode, SITE.medium, SITE.peerlist, SITE.cert, SITE.certBilling]

const KNOWS = ['Stripe', 'Stripe API', 'Stripe Billing', 'Stripe Checkout', 'Stripe Connect', 'Stripe webhooks', 'Stripe subscriptions', 'Payment Intents', 'Stripe Radar', 'Stripe Tax', 'Laravel Cashier', 'Payment gateway integration', 'PayPal integration', 'Square', 'Braintree', 'Authorize.Net', 'Razorpay', 'Adyen', 'Laravel', 'PHP', 'Node.js', 'React', 'Next.js', 'Supabase', 'Python', 'Django', 'FastAPI', 'WooCommerce', 'Shopify', 'React Native', 'Flutter']

const STRIPE_ORG = { '@type': 'Organization', name: 'Stripe', url: 'https://stripe.com' }

export const CREDENTIAL = [
  {
    '@type': 'EducationalOccupationalCredential',
    name: 'Stripe Professional Payments Developer',
    description: 'Issued by Stripe after an exam and an integration coding challenge.',
    credentialCategory: 'certification',
    url: SITE.cert,
    identifier: SITE.certId,
    dateCreated: '2026-12-04',
    recognizedBy: STRIPE_ORG,
  },
  {
    '@type': 'EducationalOccupationalCredential',
    name: 'Stripe Professional Billing Developer',
    description: 'Issued by Stripe after an integration coding challenge on Stripe Billing and recurring revenue.',
    credentialCategory: 'certification',
    url: SITE.certBilling,
    identifier: SITE.certBillingId,
    dateCreated: '2026-12-07',
    recognizedBy: STRIPE_ORG,
  },
]

export const PERSON = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Hanzalah Seikhai',
  alternateName: ['Hanzalah M.', 'Hanzalah Muhammad Sohail', 'Hanzalah Sohail'],
  email: 'mailto:' + SITE.email,
  telephone: SITE.phone,
  jobTitle: 'Stripe Professional Payments Developer, Stripe Professional Billing Developer and Payment Integration Developer',
  description: 'Stripe Professional Payments Developer and Stripe Professional Billing Developer who fixes and builds Stripe subscriptions, Stripe Connect, webhooks, PayPal, Square, Braintree, Authorize.Net and custom payment gateway integrations in Laravel, PHP, Node.js, Next.js, Python, WordPress, Shopify and mobile apps.',
  url: '__SITE__/',
  image: { '@type': 'ImageObject', url: '__SITE__/img/hanzalah-seikhai.jpg', width: 800, height: 800, caption: 'Hanzalah Seikhai, Stripe Professional Payments Developer' },
  hasCredential: CREDENTIAL,
  worksFor: { '@type': 'Organization', name: 'CoreHives', url: 'https://corehives.com' },
  knowsAbout: KNOWS,
  knowsLanguage: ['English', 'Urdu'],
  sameAs: SAME_AS,
}

export const homeLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': '__SITE__/#website',
      url: '__SITE__/',
      name: 'Hanzalah Seikhai',
      alternateName: ['Hanzalah Seikhai Stripe Developer', 'hanzalah-seikhai.vercel.app'],
      description: 'Stripe and payment gateway integration developer',
      inLanguage: 'en',
      publisher: personRef,
    },
    PERSON,
    {
      '@type': 'ProfessionalService',
      '@id': '__SITE__/#service',
      name: 'Hanzalah Seikhai, Stripe and payment integration developer',
      url: '__SITE__/',
      image: '__SITE__/og-card.jpg',
      telephone: SITE.phone,
      email: SITE.email,
      areaServed: 'Worldwide',
      founder: personRef,
      employee: personRef,
      knowsAbout: KNOWS,
      sameAs: SAME_AS,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Stripe and payment integration services',
        itemListElement: [
          'Stripe webhook and payment bug fixes',
          'Stripe subscription billing',
          'Stripe Connect for marketplaces',
          'Stripe Checkout integration',
          'PayPal integration',
          'Square, Braintree, Authorize.Net, Razorpay and Adyen integration',
          'Custom payment gateway integration',
        ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, provider: personRef } })),
      },
    },
    {
      '@type': 'WebPage',
      '@id': '__SITE__/#webpage',
      url: '__SITE__/',
      name: TITLE,
      isPartOf: { '@id': '__SITE__/#website' },
      about: personRef,
      mainEntity: personRef,
      primaryImageOfPage: '__SITE__/og-card.jpg',
    },
  ],
}
export const servicesLd = [
 {
  "@context": "https://schema.org",
  "@graph": [
   {
    "@type": "FAQPage",
    "mainEntity": [
     {
      "@type": "Question",
      "name": "What do you need from me to start?",
      "acceptedAnswer": {
       "@type": "Answer",
       "text": "The Stripe or PayPal error, the webhook delivery log, or two lines on what is going wrong, plus your stack."
      }
     },
     {
      "@type": "Question",
      "name": "Do you work on an app that another developer built?",
      "acceptedAnswer": {
       "@type": "Answer",
       "text": "Yes. Most of my work is inside existing Laravel, PHP, Node.js and React apps, including half finished builds left by a previous developer."
      }
     },
     {
      "@type": "Question",
      "name": "How is payment handled?",
      "acceptedAnswer": {
       "@type": "Answer",
       "text": "Through Upwork. On a fixed-price listing, Upwork holds the payment until you approve the work."
      }
     },
     {
      "@type": "Question",
      "name": "Which stacks do you work with?",
      "acceptedAnswer": {
       "@type": "Answer",
       "text": "Laravel, PHP, Node.js, React, JavaScript, MySQL, the Stripe API, Stripe Checkout, Stripe Billing, Stripe Connect, PayPal, GoHighLevel and REST APIs."
      }
     },
     {
      "@type": "Question",
      "name": "What time zones do you cover?",
      "acceptedAnswer": {
       "@type": "Answer",
       "text": "I reply within a few hours, with overlap for US, UK and EU working hours."
      }
     }
    ]
   },
   {
    "@type": "ItemList",
    "name": "Stripe development services by Hanzalah Seikhai",
    "itemListElement": [
     {
      "@type": "ListItem",
      "position": 1,
      "item": {
       "@type": "Service",
       "name": "Stripe webhook and payment bug fixes",
       "description": "Failed charges, double charges and orders that do not update on a live app. I verify webhook signatures on the raw request body, handle duplicate events with idempotency, and bring your database back in sync with Stripe, so orders and access update when a payment does.",
       "url": "https://www.upwork.com/services/product/development-it-your-stripe-webhook-or-payment-bug-fixed-failed-events-pending-orders-2126894833813963507",
       "provider": {
        "@type": "Person",
        "@id": "__SITE__/#person",
        "name": "Hanzalah Seikhai",
        "url": "__SITE__/"
       }
      }
     },
     {
      "@type": "ListItem",
      "position": 2,
      "item": {
       "@type": "Service",
       "name": "Stripe subscription billing",
       "description": "Subscriptions and recurring billing with Stripe Checkout, the Customer Portal and failed payment handling, in Laravel, PHP, Node.js, Next.js or Supabase apps.",
       "url": "https://www.upwork.com/services/product/development-it-a-fully-integrated-stripe-or-paypal-payment-gateway-in-laravel-2073434345514225653",
       "provider": {
        "@type": "Person",
        "@id": "__SITE__/#person",
        "name": "Hanzalah Seikhai",
        "url": "__SITE__/"
       }
      }
     },
     {
      "@type": "ListItem",
      "position": 3,
      "item": {
       "@type": "Service",
       "name": "Stripe Connect for marketplaces",
       "description": "Multi-vendor marketplace payments: seller onboarding, split payments and automated payouts to vendors or sellers.",
       "url": "https://www.upwork.com/services/product/development-it-stripe-connect-payouts-and-split-payments-set-up-for-your-marketplace-app-2127225452006148813",
       "provider": {
        "@type": "Person",
        "@id": "__SITE__/#person",
        "name": "Hanzalah Seikhai",
        "url": "__SITE__/"
       }
      }
     },
     {
      "@type": "ListItem",
      "position": 4,
      "item": {
       "@type": "Service",
       "name": "Stripe Checkout in Laravel or PHP",
       "description": "One-time payments with Stripe Checkout, with order status updated from the server.",
       "url": "https://www.upwork.com/services/product/development-it-a-payment-gateway-integration-in-your-laravel-or-php-app-stripe-or-paypal-2126892581257153229",
       "provider": {
        "@type": "Person",
        "@id": "__SITE__/#person",
        "name": "Hanzalah Seikhai",
        "url": "__SITE__/"
       }
      }
     },
     {
      "@type": "ListItem",
      "position": 5,
      "item": {
       "@type": "Service",
       "name": "PayPal integration",
       "description": "PayPal Checkout with payment confirmation on the server and webhooks, so a paid order is never lost. Tested in the PayPal sandbox.",
       "url": "https://www.upwork.com/services/product/development-it-paypal-checkout-integrated-into-your-laravel-or-php-app-sandbox-tested-2126896351274175617",
       "provider": {
        "@type": "Person",
        "@id": "__SITE__/#person",
        "name": "Hanzalah Seikhai",
        "url": "__SITE__/"
       }
      }
     },
     {
      "@type": "ListItem",
      "position": 6,
      "item": {
       "@type": "Service",
       "name": "Custom payment gateway integration",
       "description": "Your payment provider connected to your Laravel or PHP store after I review its API documentation, with callbacks and order status updates.",
       "url": "https://www.upwork.com/services/product/development-it-a-custom-payment-gateway-api-integrated-into-your-laravel-online-store-2126899012056747137",
       "provider": {
        "@type": "Person",
        "@id": "__SITE__/#person",
        "name": "Hanzalah Seikhai",
        "url": "__SITE__/"
       }
      }
     },
     {
      "@type": "ListItem",
      "position": 7,
      "item": {
       "@type": "Service",
       "name": "Stripe in Next.js, Node.js or Supabase",
       "description": "Plans, Checkout, the Customer Portal and access control for apps on a JavaScript stack.",
       "url": "https://www.upwork.com/services/product/development-it-stripe-subscriptions-set-up-in-your-next-js-node-js-or-supabase-app-2127224047052720845",
       "provider": {
        "@type": "Person",
        "@id": "__SITE__/#person",
        "name": "Hanzalah Seikhai",
        "url": "__SITE__/"
       }
      }
     },
     {
      "@type": "ListItem",
      "position": 8,
      "item": {
       "@type": "Service",
       "name": "Stripe in Lovable, Replit or AI-built apps",
       "description": "Payments fixed and finished in an app that an AI tool started.",
       "url": "https://www.upwork.com/services/product/development-it-stripe-payments-fixed-and-finished-in-your-lovable-replit-or-ai-built-app-2127226477920750721",
       "provider": {
        "@type": "Person",
        "@id": "__SITE__/#person",
        "name": "Hanzalah Seikhai",
        "url": "__SITE__/"
       }
      }
     }
    ]
   }
  ]
 }
]

// Standalone BreadcrumbList JSON-LD. Keep it out of @graph: when a ListItem.item
// URL matches another entity (for example a TechArticle that has headline but no
// name), Search Console shows the Breadcrumbs rich result as "Unnamed item".
// crumbs: [{ name, url }] with urls that may use the __SITE__ placeholder.
export function breadcrumbLd(crumbs) {
  const last = crumbs[crumbs.length - 1]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${last.url}#breadcrumb`,
    name: crumbs.map((c) => c.name).join(' / '),
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: { '@type': 'WebPage', '@id': c.url, name: c.name, url: c.url },
    })),
  }
}
