'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { CountUp, Reveal } from './Motion'
import { STATEMENT2, STATS2 } from '@/lib/site'

function Word({ w, hl, range, p }) {
  const o = useTransform(p, range, [0.12, 1])
  const y = useTransform(p, range, [14, 0])
  const mark = useTransform(p, [range[1], Math.min(1, range[1] + 0.12)], ['0% 100%', '100% 100%'])
  return (
    <>
      <motion.span className={hl ? 'w hlw' : 'w'} style={hl ? { opacity: o, y, backgroundSize: mark } : { opacity: o, y }}>{w}</motion.span>{' '}
    </>
  )
}

export default function Statement() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const words = STATEMENT2.flatMap(([t, hl]) => t.split(/\s+/).filter(Boolean).map((w) => [w, hl]))
  return (
    <section className="wrap sect">
      <p className="statement" ref={ref}>
        {words.map(([w, hl], i) => (
          <Word key={i} w={w} hl={hl} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]} />
        ))}
      </p>
      <dl className="stats">
        {STATS2.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}><dt><CountUp to={s.n} suffix={s.s} /></dt><dd>{s.label}</dd></Reveal>
        ))}
      </dl>
    </section>
  )
}
