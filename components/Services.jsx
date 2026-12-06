'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { SectionHead, Reveal, Magnetic, Tilt } from './Motion'
import { SERVICE_CARDS, ALSO } from '@/lib/site'

const ROWS = {
  webhook: [['invoice.paid', '400', 'bad'], ['checkout.session.completed', 'timeout', 'bad'], ['Replay and verify', '200', 'ok'], ['Order #1042', 'paid', 'ok']],
  plans: [['Starter, monthly', '$19', ''], ['Pro, monthly', '$49', ''], ['Card declined, retry', 'day 3', 'warn'], ['Renewal', 'active', 'ok']],
  split: [['Customer pays', '$100', ''], ['Seller payout', '$85', 'ok'], ['Platform fee', '$15', 'warn']],
  gateway: [['PayPal Checkout', 'sandbox ok', 'ok'], ['Authorize.Net', 'live', 'ok'], ['Custom gateway API', 'signed', ''], ['Server confirms payment', 'yes', 'ok']],
  steps: [['Send the symptom', 'done', 'ok'], ['First milestone', 'done', 'ok'], ['Review the code', 'you', 'warn'], ['Written handover', 'next', '']],
}

function Panel({ c }) {
  return (
    <article className="panel">
      <div>
        <h3>{c.title}</h3>
        <p>{c.text}</p>
        <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        <Magnetic className="btn" href={c.href} data-cursor="Upwork">{c.cta}</Magnetic>
      </div>
      <Tilt className="slip" max={14}>
        {ROWS[c.visual].map(([k, v, s], i) => (
          <motion.div className="vrow" key={k} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ delay: 0.12 + i * 0.12, duration: 0.5 }}>
            <span>{k}</span><b className={s}>{v}</b>
          </motion.div>
        ))}
      </Tilt>
    </article>
  )
}

export default function Services() {
  const section = useRef(null)
  const track = useRef(null)
  const reduce = useReducedMotion()
  const [travel, setTravel] = useState(0)
  const distance = useRef(0)

  // On large screens the section pins and vertical scrolling moves the panels sideways.
  // The CSS media query below must match the one in globals.css (.h-track).
  useEffect(() => {
    const measure = () => {
      const side = window.matchMedia('(min-width: 981px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)').matches
      const next = side && track.current ? Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth) : 0
      distance.current = next
      setTravel(next)
    }
    measure()
    const late = setTimeout(measure, 500)
    window.addEventListener('resize', measure)
    return () => { clearTimeout(late); window.removeEventListener('resize', measure) }
  }, [reduce])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const x = useTransform(smooth, (p) => -p * distance.current)
  const side = travel > 0

  // Keyboard users: scroll the page so that the focused panel comes into view.
  const onFocus = (e) => {
    if (!side || !e.target.matches(':focus-visible')) return
    const panel = e.target.closest('.panel')
    if (!panel) return
    const top = section.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + Math.min(travel, Math.max(0, panel.offsetLeft - 80)), behavior: 'smooth' })
  }

  return (
    <section id="services" className="services">
      <div className="h-sec" ref={section} style={side ? { height: `calc(100vh + ${travel}px)` } : undefined}>
        <div className="h-view">
          <div className="wrap">
            <SectionHead title="Fixed-price Stripe services" text="Each one is a listed service on Upwork, so your payment is held until you approve the work." />
          </div>
          <motion.div className="h-track" ref={track} style={{ x }} onFocus={onFocus}>
            {SERVICE_CARDS.map((c) => <Panel key={c.title} c={c} />)}
          </motion.div>
          <div className="h-bar" aria-hidden="true"><motion.i style={{ scaleX: smooth }} /></div>
        </div>
      </div>
      <div className="wrap also">
        <SectionHead as="h3" title="Also available" text="The same fixed-price approach for other gateways and stacks." />
        <div className="also-grid">
          {ALSO.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <a className="spot" href={s.href} data-cursor="Open" onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                e.currentTarget.style.setProperty('--px', `${e.clientX - r.left}px`)
                e.currentTarget.style.setProperty('--py', `${e.clientY - r.top}px`)
              }}>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
                <span>View service &rarr;</span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="allrow"><Magnetic className="btn big" href="/services/">See every service and how I work</Magnetic> <Magnetic className="btn big" href="/payment-gateways/">PayPal, Square, Braintree and more</Magnetic></Reveal>
      </div>
    </section>
  )
}
