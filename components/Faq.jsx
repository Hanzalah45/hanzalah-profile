'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal, SectionHead, EASE } from './Motion'
import { GLANCE, FAQ } from '@/lib/site'

function Q({ q, a, open, onClick }) {
  return (
    <div className={`faq-item${open ? ' open' : ''}`}>
      <button type="button" className="faq-q" aria-expanded={open} onClick={onClick}>
        <span>{q}</span>
        <motion.span className="pm" animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.4, ease: EASE }}>
          <svg width="18" height="18" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" /></svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="wrap sect">
      <div className="two">
        <div>
          <SectionHead title="At a glance" text="The short version, if you are comparing developers." />
          <dl className="glance">
            {GLANCE.map(([k, v], i) => (<Reveal key={k} delay={i * 0.06} y={20}><dt>{k}</dt><dd>{v}</dd></Reveal>))}
          </dl>
        </div>
        <div>
          <SectionHead title="Questions" />
          <Reveal className="faq-list">
            {FAQ.map(([q, a], i) => (<Q key={q} q={q} a={a} open={o === i} onClick={() => setO(o === i ? -1 : i)} />))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
