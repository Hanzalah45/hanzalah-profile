'use client'
import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'motion/react'
import { Magnetic } from './Motion'
import { SITE } from '@/lib/site'

export default function Fab() {
  const [show, setShow] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 600))
  return (
    <div className="fab">
      <AnimatePresence>
        {show && (
          <motion.div key="fab" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }}>
            <Magnetic className="wa" href={SITE.whatsapp} aria-label="WhatsApp">
              <svg viewBox="0 0 24 24"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.3 18.8z" /></svg>
            </Magnetic>
            <Magnetic as="button" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <svg viewBox="0 0 48 48" className="ring"><motion.circle cx="24" cy="24" r="22" style={{ pathLength: scrollYProgress }} /></svg>
              <svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
