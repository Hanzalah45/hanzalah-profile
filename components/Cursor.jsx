'use client'
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from 'motion/react'
import { useFinePointer } from './Motion'

// A follower that trails the real cursor. It grows into a label over elements with data-cursor="...",
// swells over links and buttons, and stretches in the direction of fast movement.
export default function Cursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 450, damping: 34, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 450, damping: 34, mass: 0.5 })
  const vx = useVelocity(sx)
  const vy = useVelocity(sy)
  const stretch = useTransform(() => Math.min(Math.hypot(vx.get(), vy.get()) / 4000, 0.45))
  const scaleX = useTransform(stretch, (s) => 1 + s)
  const scaleY = useTransform(stretch, (s) => 1 - s * 0.6)
  const rotate = useTransform(() => (Math.atan2(vy.get(), vx.get()) * 180) / Math.PI)
  const [mode, setMode] = useState({ type: 'dot', label: '' })
  const [down, setDown] = useState(false)

  useEffect(() => {
    if (!fine || reduce) return
    const move = (e) => { x.set(e.clientX); y.set(e.clientY) }
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor],a,button,input,textarea,video')
      if (!t) return setMode({ type: 'dot', label: '' })
      if (t.dataset.cursor === 'none' || t.matches('input,textarea,video')) return setMode({ type: 'off', label: '' })
      if (t.dataset.cursor) return setMode({ type: 'label', label: t.dataset.cursor })
      setMode({ type: 'link', label: '' })
    }
    const leave = () => setMode({ type: 'off', label: '' })
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [fine, reduce, x, y])

  if (!fine || reduce) return null
  const size = mode.type === 'label' ? 92 : mode.type === 'link' ? 54 : mode.type === 'off' ? 0 : 26
  const plain = mode.type === 'dot'
  return (
    <motion.div className="cursor" aria-hidden="true" style={{ x: sx, y: sy }}>
      <motion.div style={{ rotate: plain ? rotate : 0, scaleX: plain ? scaleX : 1, scaleY: plain ? scaleY : 1 }}>
        <motion.div
          className={`cursor-ring is-${mode.type}`}
          animate={{ width: size, height: size, scale: down ? 0.82 : 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        />
      </motion.div>
      {mode.type === 'label' && (
        <motion.span key={mode.label} className="cursor-label" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}>{mode.label}</motion.span>
      )}
    </motion.div>
  )
}
