'use client'
import { useState } from 'react'
import { motion } from 'motion/react'
import { SectionHead, Scramble, Reveal } from './Motion'
import { PROBLEMS } from '@/lib/site'

// [what you see when it is broken, what you see once fixed], in the same order as PROBLEMS.
const STATES = [
  ['HTTP 400', 'HTTP 200'],
  ['PENDING', 'PAID'],
  ['CHARGED x2', 'CHARGED x1'],
  ['PAST DUE', 'ACTIVE'],
  ['PAYOUT HELD', 'PAYOUT SENT'],
  ['NO PLUGIN', 'CONNECTED'],
]

// The fill enters from the side the pointer came from and leaves the same way.
const side = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  return e.clientY < r.top + r.height / 2 ? 'top' : 'bottom'
}

function Row({ title, text, states, i }) {
  const [on, setOn] = useState(false)
  const [from, setFrom] = useState('bottom')
  const [run, setRun] = useState(0)
  const set = (v) => { setOn(v); setRun((n) => n + 1) }
  const hover = (v) => (e) => {
    if (e.pointerType !== 'mouse') return
    setFrom(side(e)); set(v)
  }
  return (
    <Reveal as="li" delay={i * 0.05}>
      <button
        type="button"
        className={`fault${on ? ' on' : ''}`}
        data-cursor={on ? 'Fixed' : 'Fix'}
        aria-pressed={on}
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
        onClick={(e) => { if (e.nativeEvent.pointerType !== 'mouse') set(!on) }}
      >
        <motion.span className="fill" aria-hidden="true" style={{ originY: from === 'top' ? 0 : 1 }} initial={false} animate={{ scaleY: on ? 1 : 0 }} transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }} />
        <span className="t">{title}</span>
        <span className="d">{text}</span>
        <span className="code"><Scramble text={states[on ? 1 : 0]} run={run} /></span>
      </button>
    </Reveal>
  )
}

export default function Problems() {
  return (
    <section id="problems" className="sect">
      <div className="wrap">
        <SectionHead title="Where payments usually break" text="Six problems I fix in live apps, most often in Laravel, PHP and Node.js." />
      </div>
      <ul className="faults">
        {PROBLEMS.map(([t, p], i) => (<Row key={t} i={i} title={t} text={p} states={STATES[i]} />))}
      </ul>
    </section>
  )
}
