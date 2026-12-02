'use client'
import { useEffect, useRef, useState } from 'react'
import {
  motion, MotionConfig, animate, useAnimationFrame, useInView, useMotionValue,
  useReducedMotion, useScroll, useSpring, useTransform, useVelocity,
} from 'motion/react'

export const EASE = [0.16, 1, 0.3, 1]

export function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

// True only for a real mouse or trackpad. Cursor effects are switched off on touch screens.
export function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const m = window.matchMedia('(hover: hover) and (pointer: fine)')
    const set = () => setFine(m.matches)
    set()
    m.addEventListener('change', set)
    return () => m.removeEventListener('change', set)
  }, [])
  return fine
}

export function Reveal({ children, delay = 0, y = 40, as = 'div', className, ...rest }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.85, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Heading whose words rise out of a mask one after another.
export function Rise({ text, as = 'h2', className }) {
  const Tag = motion[as]
  return (
    <Tag className={className} initial="off" whileInView="on" viewport={{ once: true, amount: 0.5 }} transition={{ staggerChildren: 0.06 }} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="rise" aria-hidden="true" key={i}>
          <motion.span variants={{ off: { y: '115%', rotate: 5 }, on: { y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE } } }}>{w}</motion.span>{' '}
        </span>
      ))}
    </Tag>
  )
}

export function SectionHead({ title, text, as = 'h2', children }) {
  return (
    <div className="sh">
      <Rise text={title} as={as} />
      {text ? <Reveal as="p" delay={0.15} y={20}>{text}</Reveal> : null}
      {children}
    </div>
  )
}

// Button or link that leans towards the pointer. The label moves a little further than the body.
export function Magnetic({ children, className, as = 'a', strength = 0.3, ...rest }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16 })
  const sy = useSpring(y, { stiffness: 220, damping: 16 })
  const lx = useTransform(sx, (v) => v * 0.4)
  const ly = useTransform(sy, (v) => v * 0.4)
  const Tag = motion[as] || motion.a
  return (
    <Tag
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
        e.currentTarget.style.setProperty('--px', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--py', `${e.clientY - r.top}px`)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
      {...rest}
    >
      <motion.span className="mg" style={{ x: lx, y: ly }}>{children}</motion.span>
    </Tag>
  )
}

// Tilts in 3D towards the pointer, with a light spot that follows it.
export function Tilt({ children, className, max = 9, ...rest }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 180, damping: 18 })
  const sry = useSpring(ry, { stiffness: 180, damping: 18 })
  return (
    <motion.div
      className={`tilt ${className || ''}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        rx.set((0.5 - py) * max)
        ry.set((px - 0.5) * max)
        e.currentTarget.style.setProperty('--px', `${px * 100}%`)
        e.currentTarget.style.setProperty('--py', `${py * 100}%`)
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0) }}
      {...rest}
    >
      {children}
      <span className="glare" aria-hidden="true" />
    </motion.div>
  )
}

const GLYPHS = 'ABCDEFGHIKLMNOPRSTUVXZ0123456789$#/_'

// Shuffles characters and settles on `text` each time `run` changes.
export function Scramble({ text, run }) {
  const [out, setOut] = useState(text)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce || !run) { setOut(text); return }
    let frame = 0
    const id = setInterval(() => {
      frame += 1
      const done = Math.floor(frame / 2)
      setOut(text.split('').map((c, i) => (i < done || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''))
      if (done >= text.length) clearInterval(id)
    }, 28)
    return () => clearInterval(id)
  }, [text, run, reduce])
  return <>{out}</>
}

export function CountUp({ to, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  useEffect(() => {
    if (!inView || !ref.current) return
    const c = animate(0, to, { duration: 1.8, ease: EASE, onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix } })
    return () => c.stop()
  }, [inView, to, suffix])
  return <span ref={ref}>{to}{suffix}</span>
}

const wrap = (min, max, v) => ((((v - min) % (max - min)) + (max - min)) % (max - min)) + min

// A running band that speeds up, skews and turns around with the page scroll.
export function VelocityBand({ children, speed = 3, className }) {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false })
  const skewX = useTransform(velocity, [-2000, 2000], [8, -8])
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)
  const dir = useRef(1)
  useAnimationFrame((_, delta) => {
    if (reduce) return
    const f = factor.get()
    if (f < -0.05) dir.current = -1
    else if (f > 0.05) dir.current = 1
    const step = dir.current * speed * (Math.min(delta, 60) / 1000)
    base.set(base.get() - step * (1 + Math.abs(f)))
  })
  return (
    <div className={`band-run ${className || ''}`}>
      <motion.div className="rail" style={{ x, skewX }}>
        <div className="set">{children}</div>
        <div className="set" aria-hidden="true">{children}</div>
      </motion.div>
    </div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })
  return <motion.div className="progress" style={{ scaleX }} />
}
