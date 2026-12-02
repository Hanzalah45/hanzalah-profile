'use client'
import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { SectionHead } from './Motion'
import { PROCESS } from '@/lib/site'

function Line({ i, title, text, p }) {
  const at = 0.04 + i * 0.2
  const opacity = useTransform(p, [at, at + 0.16], [0.12, 1])
  const x = useTransform(p, [at, at + 0.16], [-18, 0])
  return (
    <motion.li style={{ opacity, x }}>
      <b>{i + 1}</b>
      <div><h3>{title}</h3><p>{text}</p></div>
    </motion.li>
  )
}

// The four steps print onto a receipt as you scroll; the stamp lands when the last line is done.
export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 80%'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  const stampScale = useTransform(p, [0.86, 0.96], [2.6, 1])
  const stampOpacity = useTransform(p, [0.86, 0.94], [0, 1])
  const head = useTransform(p, [0, 0.92], ['0%', '97%'])
  return (
    <section id="process" className="sect wrap proc">
      <div className="proc-head">
        <SectionHead title="How a job runs" text="Four steps, and you see working code before you commit to more." />
      </div>
      <div className="receipt" ref={ref}>
        <motion.i className="printhead" style={{ top: head }} aria-hidden="true" />
        <p className="r-top"><span>Job receipt</span><span>4 steps</span></p>
        <ol>{PROCESS.map(([t, d], i) => <Line key={t} i={i} title={t} text={d} p={p} />)}</ol>
        <p className="r-top r-end"><span>Handover</span><span>in writing</span></p>
        <motion.span className="stamp" style={{ scale: stampScale, opacity: stampOpacity }} aria-hidden="true">Handed over</motion.span>
      </div>
    </section>
  )
}
