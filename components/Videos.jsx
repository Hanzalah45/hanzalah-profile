'use client'
import { useRef, useState } from 'react'
import { SectionHead, Reveal, Tilt } from './Motion'
import { VIDEOS, REVIEWS, SITE } from '@/lib/site'

export default function Videos() {
  const refs = useRef([])
  const strip = useRef(null)
  const drag = useRef(null)
  const [on, setOn] = useState({})
  const play = (i) => {
    refs.current.forEach((v, j) => { if (v && j !== i) v.pause() })
    const v = refs.current[i]
    v.controls = true
    v.play()
    setOn((o) => ({ ...o, [i]: true }))
  }
  // Mouse drag to scroll; touch and keyboard use the native scrolling.
  const start = (e) => {
    if (e.pointerType !== 'mouse') return
    drag.current = { x: e.clientX, left: strip.current.scrollLeft }
    strip.current.setPointerCapture(e.pointerId)
    strip.current.classList.add('dragging')
  }
  const move = (e) => { if (drag.current) strip.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x) * 1.3 }
  const end = () => { drag.current = null; strip.current.classList.remove('dragging') }

  return (
    <section id="clients" className="clients">
      <div className="wrap">
        <SectionHead title="What clients say" text="Short phrases from written Upwork reviews, then three clients on camera." />
      </div>
      <div className="quotes" ref={strip} data-cursor="Drag" tabIndex={0} aria-label="Client review quotes" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
        {REVIEWS.map((r, i) => (
          <Reveal as="figure" key={r.who} delay={i * 0.08}>
            <blockquote>{r.quote.replaceAll('"', '')}</blockquote>
            <figcaption><b>{r.who}</b><span>{r.what}</span></figcaption>
          </Reveal>
        ))}
      </div>
      <div className="wrap">
        <div className="vids">
          {VIDEOS.map((v, i) => (
            <Reveal as="figure" key={v.src} delay={i * 0.12} y={80}>
              <Tilt className="vid" max={on[i] ? 0 : 10}>
                <video ref={(el) => { refs.current[i] = el }} preload="none" playsInline poster={v.poster} src={v.src} style={v.zoom ? { transform: 'scale(1.04)' } : undefined} />
                {!on[i] && <button type="button" className="playbtn" data-cursor="Play" aria-label={`Play video from ${v.name}`} onClick={() => play(i)}><i /></button>}
              </Tilt>
              <figcaption><b>{v.name}</b><span>{v.meta}</span></figcaption>
            </Reveal>
          ))}
        </div>
        <Reveal as="p" className="more">The written reviews are on <a href={SITE.upwork}>my Upwork profile</a>.</Reveal>
      </div>
    </section>
  )
}
