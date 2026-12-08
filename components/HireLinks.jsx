import { Reveal, SectionHead } from './Motion'

export default function HireLinks() {
  return (
    <section id="hire" className="wrap sect">
      <SectionHead title="Where to start" text="Pick the page that matches your problem." />
      <Reveal as="div" className="hirelinks">
        <p>
          If you want to <a href="/stripe-developer/">hire a Stripe developer</a>, start with my Stripe developer page. It shows the credential, the fixed prices and how a job runs.
        </p>
        <p>
          Most of my work is in Laravel, so there is a page for <a href="/stripe-developer/laravel/">Stripe Laravel integration</a>. Other pages cover a <a href="/stripe-developer/subscriptions/">Stripe subscription developer</a>, a <a href="/stripe-developer/stripe-connect/">Stripe Connect developer</a> for marketplaces, a <a href="/stripe-developer/webhooks/">Stripe webhook developer</a> for signature errors, duplicate events and missed events, and <a href="/payment-gateways/">payment gateway integration</a> for PayPal, Square, Braintree and Authorize.Net.
        </p>
        <p>
          You can see every offer on the <a href="/services/">payment services page</a>. If a payment already fails, the <a href="/stripe-errors/">Stripe decline codes guide</a> and my <a href="/blog/">notes on Stripe webhooks and payment errors</a> show how I find the cause. You can also <a href="/about/">read about me</a>.
        </p>
      </Reveal>
    </section>
  )
}
