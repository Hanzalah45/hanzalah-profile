'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'motion/react'
import Logo from './Logo'
import { ScrollProgress, Magnetic, EASE } from './Motion'
import { NAV2 } from '@/lib/site'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [hover, setHover] = useState(null)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > 240 && y > prev && !open)
  })
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])
  return (
    <>
      <ScrollProgress />
      <motion.header className="nav" animate={{ y: hidden ? '-100%' : '0%' }} transition={{ duration: 0.45, ease: EASE }} onFocus={() => setHidden(false)}>
        <div className="wrap">
          <Logo />
          <nav className="nav-links" aria-label="Sections" onPointerLeave={() => setHover(null)}>
            {NAV2.map((l) => (
              <a key={l.href} href={l.href} onPointerEnter={() => setHover(l.href)} className={hover === l.href ? 'on' : undefined}>
                {hover === l.href && <motion.span layoutId="navblock" className="navblock" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span className="roll" data-t={l.label}><span>{l.label}</span></span>
              </a>
            ))}
          </nav>
          <div className="nav-right">
            <Magnetic className="btn solid nav-cta" href="/#contact">Get in touch</Magnetic>
            <button className="menu-btn" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <i /><i />
            </button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(160% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            {NAV2.map((l, i) => (
              <motion.a key={l.href} href={l.href} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: EASE }}>{l.label}</motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
