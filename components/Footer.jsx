import Logo from './Logo'
import FootName from './FootName'
import { SITE } from '@/lib/site'

const I = {
  mail: <path d="M3 6h18v12H3zM3 7l9 7 9-7" />,
  in: <path d="M5 9v10M5 5v.5M10 19v-6a3 3 0 0 1 6 0v6M10 9v10" />,
  gh: <path d="M9 19c-4 1.3-4-2-6-2.5m12 4.5v-3a2.6 2.6 0 0 0-.7-2c2.8-.3 5.7-1.4 5.700-6.2a4.800 4.800 0 0 0-1.300-3.300 4.500 4.500 0 0 0-.1-3.300s-1.100-.3-3.600 1.400a11.700 11.700 0 0 0-6 0C6.500 1.200 5.400 1.500 5.400 1.500a4.500 4.500 0 0 0-.1 3.300A4.800 4.800 0 0 0 4 8.100c0 4.800 2.900 5.900 5.700 6.200a2.600 2.600 0 0 0-.7 2v3" />,
}
function Ic({ d, href, label }) {
  return <a href={href} aria-label={label}><svg viewBox="0 0 24 24">{I[d]}</svg></a>
}

export default function Footer() {
  return (
    <footer>
      <FootName />
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo />
            <p>Stripe, PayPal and custom payment gateways, fixed or built inside the app you already run.</p>
            <div className="social">
              <Ic d="mail" href={`mailto:${SITE.email}`} label="Email" />
              <Ic d="in" href={SITE.linkedin} label="LinkedIn" />
              <Ic d="gh" href={SITE.github} label="GitHub" />
            </div>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/services/">Services</a></li>
              <li><a href="/blog/">Notes</a></li>
              <li><a href="/about/">About</a></li>
              <li><a href="/stripe-developer/">Hire a Stripe developer</a></li>
              <li><a href="/stripe-developer/subscriptions/">Stripe subscriptions</a></li>
              <li><a href="/stripe-developer/stripe-connect/">Stripe Connect</a></li>
              <li><a href="/stripe-developer/webhooks/">Stripe webhooks</a></li>
              <li><a href="/payment-gateways/">Payment gateway integration</a></li>
              <li><a href="/stripe-errors/">Stripe decline codes</a></li>
              <li><a href="/tools/stripe-webhook-signature-checker/">Webhook signature checker</a></li>
              <li><a href="https://github.com/Hanzalah45/stripe-webhook-examples" rel="noopener">Stripe webhook code examples</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Work</h4>
            <ul>
              <li><a href="/#work">Case studies</a></li>
              <li><a href="/#demo">Payment demo</a></li>
              <li><a href="/#clients">Client videos</a></li>
              <li><a href="/#stack">Stack</a></li>
            </ul>
          </div>
          <div>
            <h4>Find me</h4>
            <ul>
              <li><a href={SITE.upwork} rel="me">Hanzalah Seikhai on Upwork</a></li>
              <li><a href={SITE.fiverr}>Fiverr</a></li>
              <li><a href={SITE.contra}>Contra</a></li>
              <li><a href={SITE.cert}>Stripe credential</a></li>
              <li><a href={SITE.whatsapp}>WhatsApp</a></li>
              <li><a href={SITE.linkedin}>LinkedIn</a></li>
              <li><a href={SITE.github} rel="me">GitHub</a></li>
              <li><a href={SITE.x} rel="me">X</a></li>
              <li><a href={SITE.devto} rel="me">DEV</a></li>
              <li><a href={SITE.hashnode} rel="me">Hashnode</a></li>
              <li><a href={SITE.medium} rel="me">Medium</a></li>
              <li><a href={SITE.peerlist} rel="me">Peerlist</a></li>
            </ul>
          </div>
        </div>
        <div className="base">
          <span>Stripe Professional Payments Developer, credential ID {SITE.certId}. Stripe Professional Billing Developer, credential ID {SITE.certBillingId}. Also Hanzalah M. on Upwork and Hanzalah Sohail on Fiverr.</span>
          <span>Stripe is a trademark of Stripe, Inc. Not affiliated with Stripe.</span>
        </div>
      </div>
    </footer>
  )
}
