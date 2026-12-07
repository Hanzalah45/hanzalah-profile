'use client'
import { useEffect, useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { EASE, Magnetic, Tilt, useFinePointer } from './Motion'
import { SITE, TRUST } from '@/lib/site'

function Lines({ word, as: Tag, hidden }) {
  const line = (i, children, cls) => (
    <span className={`ln ${cls || ''}`}>
      <motion.span initial={{ y: '112%' }} animate={{ y: '0%' }} transition={{ duration: 1.1, delay: 0.55 + i * 0.1, ease: EASE }}>{children}</motion.span>
    </span>
  )
  return (
    <Tag className="mega" aria-hidden={hidden || undefined}>
      {line(0, 'Paid in Stripe,')}{' '}
      {line(1, word, 'word')}{' '}
      {line(2, 'in your app')}
    </Tag>
  )
}

// The headline is drawn twice: what the app shows (pending) underneath, what Stripe knows (paid)
// on top, visible only through a round lens that follows the cursor. Click to open it fully.
export default function Hero() {
  const stage = useRef(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const r = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 170, damping: 24, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 170, damping: 24, mass: 0.6 })
  const sr = useSpring(r, { stiffness: 130, damping: 22 })
  const clip = useMotionTemplate`circle(${sr}px at ${sx}px ${sy}px)`
  const inside = useRef(false)
  const open = useRef(false)

  const radius = () => Math.min(210, Math.max(95, (stage.current?.offsetWidth || 800) * 0.13))

  // While no mouse is over the headline, the lens drifts across it on its own.
  useEffect(() => {
    const el = stage.current
    if (!el) return
    if (reduce) { r.jump(4000); sr.jump(4000); return }
    const start = { x: el.offsetWidth * 0.2, y: el.offsetHeight * 0.5 }
    x.jump(start.x); y.jump(start.y); sx.jump(start.x); sy.jump(start.y)
    const t0 = performance.now()
    let id
    const loop = (t) => {
      id = requestAnimationFrame(loop)
      if (inside.current || open.current || t - t0 < 1500) return
      const s = (t - t0 - 1500) / 1000
      r.set(radius())
      // On wide screens the headline fills only the left part, so the lens stays over it.
      const [mid, span] = el.offsetWidth > 980 ? [0.34, 0.24] : [0.5, 0.32]
      x.set(el.offsetWidth * (mid - span * Math.cos(s * 0.7)))
      y.set(el.offsetHeight * (0.5 + 0.1 * Math.sin(s * 1.4)))
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [reduce, r, sr, x, y, sx, sy])

  const point = (e) => {
    const b = stage.current.getBoundingClientRect()
    x.set(e.clientX - b.left); y.set(e.clientY - b.top)
  }
  const move = (e) => {
    if (reduce) return
    inside.current = e.pointerType === 'mouse'
    point(e)
    if (!open.current) r.set(radius())
  }
  const toggle = (e) => {
    if (reduce) return
    point(e)
    open.current = !open.current
    r.set(open.current ? Math.hypot(stage.current.offsetWidth, stage.current.offsetHeight) * 1.1 : radius())
  }

  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 700], [0, 90])
  const photoY = useTransform(scrollY, [0, 900], [0, -60])

  return (
    <section className="hero">
      <div className="stage" ref={stage} data-cursor="none" onPointerMove={move} onClick={toggle} onPointerLeave={() => { inside.current = false }}>
        <motion.div className="layer under" style={{ y: drift }} aria-hidden="true">
          <div className="wrap"><Lines word="pending" as="div" hidden /></div>
          <span className="tape">order #1042 &middot; $49.00 &middot; status: pending</span>
        </motion.div>
        <motion.div className="layer over" style={{ clipPath: clip }}>
          <motion.div className="over-in" style={{ y: drift }}>
            <div className="wrap"><Lines word="paid" as="p" /></div>
            <span className="tape">order #1042 &middot; $49.00 &middot; status: paid</span>
          </motion.div>
        </motion.div>
        <a className="certchip" href={SITE.cert} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()} data-cursor="link">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1.1 3 1.1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.8-1.6 1.1-3-1.1-3 2.8-1.6.9-3.1 3.2.3L12 2zm-1.2 13.6l5.3-5.3-1.4-1.4-3.9 3.9-1.7-1.7-1.4 1.4 3.1 3.1z"/></svg>
          <span>{SITE.certName}</span>
        </a>
        <a className="certchip certchip2" href={SITE.certBilling} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()} data-cursor="link">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1.1 3 1.1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.8-1.6 1.1-3-1.1-3 2.8-1.6.9-3.1 3.2.3L12 2zm-1.2 13.6l5.3-5.3-1.4-1.4-3.9 3.9-1.7-1.7-1.4 1.4 3.1 3.1z"/></svg>
          <span>{SITE.certBillingName}</span>
        </a>
        <motion.p className="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
          {fine ? 'Move your mouse to see what Stripe sees. Click to fix it all.' : 'Tap to see what Stripe sees.'}
        </motion.p>
      </div>

      <div className="wrap intro">
        <motion.div className="portrait" style={{ y: photoY }} initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} transition={{ duration: 1.2, delay: 0.8, ease: EASE }}>
          <Tilt max={12}><img src="/img/hero.jpg" alt="Hanzalah Seikhai" fetchPriority="high" /></Tilt>
        </motion.div>
        <motion.div className="pitch" initial={{ y: 30 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease: EASE }}>
          <h1 className="herokick">Hanzalah Seikhai, Stripe certified payment integration developer</h1>
          <p className="lede">I fix and build Stripe subscriptions, Stripe Connect, webhooks and custom payment gateways inside Laravel, PHP, Node.js and React apps that are already live.</p>
          <div className="cta">
            <Magnetic className="btn solid big" href={SITE.upwork}>Hire me on Upwork</Magnetic>
            <Magnetic className="btn big" href="#contact">Contact me directly</Magnetic>
          </div>
          <p className="cert"><b>{SITE.certName}</b> (exam and coding challenge) and <b>{SITE.certBillingName}</b> (coding challenge). Both certified by Stripe. <a href={SITE.cert} target="_blank" rel="noopener">Verify Payments</a> or <a href={SITE.certBilling} target="_blank" rel="noopener">verify Billing</a></p>
        </motion.div>
        <motion.dl className="trust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.1 }}>
          {TRUST.map(([b, s]) => (<div key={s}><dt>{b}</dt><dd>{s}</dd></div>))}
        </motion.dl>
      </div>
    </section>
  )
}
