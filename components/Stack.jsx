'use client'
import { motion } from 'motion/react'
import { SectionHead, EASE } from './Motion'
import { STACK } from '@/lib/site'

// Words near the pointer lean away from it.
const push = (e) => {
  if (e.pointerType !== 'mouse') return
  e.currentTarget.querySelectorAll('li > span').forEach((el) => {
    const r = el.parentElement.getBoundingClientRect()
    const dx = r.left + r.width / 2 - e.clientX
    const dy = r.top + r.height / 2 - e.clientY
    const d = Math.hypot(dx, dy) || 1
    const f = Math.max(0, 1 - d / 190) * 18
    el.style.translate = `${(dx / d) * f}px ${(dy / d) * f}px`
  })
}
const settle = (e) => e.currentTarget.querySelectorAll('li > span').forEach((el) => { el.style.translate = '' })

export default function Stack() {
  return (
    <section id="stack" className="stack-sec">
      <div className="wrap">
        <SectionHead title="The stack behind the work" text="Payments first, built on the languages and platforms your app already runs on." />
        <div>
          {STACK.map((c) => (
            <div className="s-row" key={c.title}>
              <div className="s-head"><h3>{c.title}</h3><p>{c.what}</p></div>
              <motion.ul onPointerMove={push} onPointerLeave={settle} initial="off" whileInView="on" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.05 }}>
                {c.items.map((x) => (
                  <motion.li key={x} variants={{ off: { opacity: 0, y: 50, rotate: 6 }, on: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.7, ease: EASE } } }}>
                    <span>{x}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
