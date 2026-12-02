'use client'
import { useEffect, useRef } from 'react'

const NAME = 'HANZALAH'

// Giant name whose letters grow wider and heavier the closer the cursor gets.
export default function FootName() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const letters = [...el.children]
    let id = 0
    const move = (e) => {
      cancelAnimationFrame(id)
      id = requestAnimationFrame(() => {
        if (el.getBoundingClientRect().top > window.innerHeight) return
        letters.forEach((l) => {
          const r = l.getBoundingClientRect()
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
          const f = Math.max(0, 1 - d / 420)
          l.style.fontVariationSettings = `'wdth' ${62 + f * 56}, 'wght' ${300 + f * 600}`
        })
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(id) }
  }, [])
  return (
    <div className="footname" ref={ref} aria-hidden="true">
      {NAME.split('').map((c, i) => <span key={i}>{c}</span>)}
    </div>
  )
}
