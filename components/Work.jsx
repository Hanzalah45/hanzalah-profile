'use client'
import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'
import { SectionHead, Reveal, Magnetic, Tilt, useFinePointer, EASE } from './Motion'
import { CASES, MORE_WORK, DEMOS } from '@/lib/site'

function Case({ c }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  return (
    <article className="case" ref={ref}>
      <motion.div className="shot-wrap" initial={{ opacity: 0, scale: 0.86 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.2, ease: EASE }}>
        <Tilt className="shot" max={7}>
          <motion.img src={c.img} alt={c.alt} loading="lazy" style={{ y, scale: 1.14 }} />
        </Tilt>
      </motion.div>
      <Reveal>
        <span className="cat">{c.cat}</span>
        <h3>{c.title}</h3>
        <p>{c.text}</p>
        {c.quote ? <q>{c.quote.replaceAll('"', '')}</q> : null}
      </Reveal>
    </article>
  )
}

// List of projects with a screenshot that floats beside the cursor.
function Index() {
  const fine = useFinePointer()
  const [active, setActive] = useState(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 24 })
  const sy = useSpring(y, { stiffness: 200, damping: 24 })
  const rotate = useTransform(useVelocity(sx), [-1500, 1500], [-12, 12])
  const enter = (i) => (e) => {
    if (e.pointerType !== 'mouse') return
    if (active === null) { x.jump(e.clientX); y.jump(e.clientY); sx.jump(e.clientX); sy.jump(e.clientY) }
    setActive(i)
  }
  return (
    <div className="index" onPointerMove={(e) => { x.set(e.clientX); y.set(e.clientY) }} onPointerLeave={() => setActive(null)}>
      <ul>
        {MORE_WORK.map((m, i) => (
          <li key={m.title} className={active !== null && active !== i ? 'dim' : undefined} onPointerEnter={enter(i)}>
            <img className="thumb" src={m.img} alt={m.alt} loading="lazy" />
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </li>
        ))}
      </ul>
      {fine && (
        <motion.div className="peek" style={{ x: sx, y: sy, rotate }} aria-hidden="true">
          <AnimatePresence>
            {active !== null && (
              <motion.div key="box" className="peek-box" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
                <motion.div className="peek-reel" initial={false} animate={{ y: `${-active * 100}%` }} transition={{ duration: 0.55, ease: EASE }}>
                  {MORE_WORK.map((m) => <img key={m.title} src={m.img} alt="" />)}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}

export default function Work() {
  return (
    <section id="work" className="sect">
      <div className="wrap">
        <SectionHead title="Recent work" text="Real client builds, each with Stripe or another gateway at the centre." />
        <div className="cases">{CASES.map((c) => <Case key={c.title} c={c} />)}</div>
        <Index />
        <Reveal className="allrow"><Magnetic className="btn solid big" href="#contact">Have a payment problem? Send the symptom</Magnetic></Reveal>
        <div className="also">
          <SectionHead as="h3" title="Open source demos" text="Small projects on GitHub that show how I structure payment and automation code." />
          <div className="demos">
            {DEMOS.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.1}>
                <a href={d.href} data-cursor="GitHub">
                  <Tilt className="shot"><img src={d.img} alt={d.alt} loading="lazy" /></Tilt>
                  <h4>{d.title}</h4>
                  <p>{d.text}</p>
                  <span>View on GitHub &rarr;</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
