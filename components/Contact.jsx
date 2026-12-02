'use client'
import { useState } from 'react'
import { Reveal, Rise, Magnetic, VelocityBand, SectionHead } from './Motion'
import { SITE, CTA_CHIPS } from '@/lib/site'

function CopyBtn({ text }) {
  const [done, setDone] = useState(false)
  return (
    <button type="button" className="linkbtn2" onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1800) } catch {} }}>
      {done ? 'Copied' : 'Copy'}
    </button>
  )
}

export default function Contact() {
  const [note, setNote] = useState('')
  // The site is static, so the form opens the visitor's own email app with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Payment problem from ${d.get('name')}`)
    const body = encodeURIComponent(`${d.get('message')}

${d.get('name')}
${d.get('email')}`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
    setNote(`Your email app should now be open. Press send there. If nothing opened, email ${SITE.email}`)
  }
  return (
    <>
      <section className="shout">
        <div className="wrap">
          <Rise text="Got a payment that will not go through?" className="shout-h" />
          <Reveal as="p" delay={0.1}>Send the error or two lines on what is wrong. I reply with the first thing I would check.</Reveal>
          <Reveal className="cta" delay={0.18}>
            <Magnetic className="btn light big" href="#contact">Send the symptom</Magnetic>
            <Magnetic className="btn ghost big" href={SITE.upwork}>Hire me on Upwork</Magnetic>
          </Reveal>
        </div>
        <VelocityBand speed={2} className="chips">{CTA_CHIPS.map((c) => <span key={c}>{c}<i /></span>)}</VelocityBand>
      </section>
      <div id="contact" className="wrap sect">
        <SectionHead title="Contact" text="Use whichever way is easiest for you." />
        <div className="contact-card">
          <Reveal as="ul" className="ways">
            <li><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a><CopyBtn text={SITE.email} /></li>
            <li><span>WhatsApp</span><a href={SITE.whatsapp}>{SITE.phoneLabel}</a><CopyBtn text={SITE.phone} /></li>
            <li><span>LinkedIn</span><a href={SITE.linkedin}>Message me on LinkedIn</a></li>
            <li><span>Upwork</span><a href={SITE.upwork}>Hire me through Upwork</a></li>
            <li><span>GitHub</span><a href={SITE.github}>Hanzalah45</a></li>
          </Reveal>
          <Reveal delay={0.1}>
            <form className="form" name="symptom" onSubmit={onSubmit}>
              <div className="field"><input id="f-name" name="name" required autoComplete="name" placeholder=" " /><label htmlFor="f-name">Your name</label></div>
              <div className="field"><input id="f-email" name="email" type="email" required autoComplete="email" placeholder=" " /><label htmlFor="f-email">Your email</label></div>
              <div className="field"><textarea id="f-msg" name="message" rows={4} required placeholder=" " /><label htmlFor="f-msg">What is going wrong?</label></div>
              <p className="eg">For example: customers pay, but orders stay on pending.</p>
              <Magnetic as="button" className="btn solid big" type="submit" strength={0.2}>Send by email</Magnetic>
              {note ? <p className="formnote" role="status">{note}</p> : null}
            </form>
          </Reveal>
        </div>
      </div>
    </>
  )
}
