'use client'
import { useEffect, useState } from 'react'

// Page entrance: a blue sheet lifts off the page. The animation is CSS; the timer removes the
// sheet even if the browser is not painting frames (background tab, slow device).
export default function Curtain() {
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setGone(true), 1200)
    return () => clearTimeout(id)
  }, [])
  if (gone) return null
  return <div className="curtain" aria-hidden="true"><span>paid</span></div>
}
