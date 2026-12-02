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
  const [sending, setSending] = useState(false)
  // Static site: the form posts to Web3Forms, which emails the message. Without a key it falls back to the visitor's email app.
  // Web3Forms access keys are public by design, so a default is kept here.
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '9a50cac5-3f3f-4113-820f-45050f0b5b89'
  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    if (d.get('botcheck')) return
    if (!key) {
      const subject = encodeURIComponent(`Payment problem from ${d.get('name')}`)
      const body = encodeURIComponent(`${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`)
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
      setNote(`Your email app should now be open. Press send there. If nothing opened, email ${SITE.email}`)
      return
    }
    setSending(true)
    setNote('')
    d.append('access_key', key)
    d.append('subject', `Payment problem from ${d.get('name')}`)
    d.append('from_name', 'Portfolio site')
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: d })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      form.reset()
      window.location.href = '/thanks/'
    } catch {
      setNote(`The message did not send. Please email ${SITE.email}`)
    } finally {
      setSending(false)
    }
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
              <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="field"><input id="f-name" name="name" required autoComplete="name" placeholder=" " /><label htmlFor="f-name">Your name</label></div>
              <div className="field"><input id="f-email" name="email" type="email" required autoComplete="email" placeholder=" " /><label htmlFor="f-email">Your email</label></div>
              <div className="field"><textarea id="f-msg" name="message" rows={4} required placeholder=" " /><label htmlFor="f-msg">What is going wrong?</label></div>
              <p className="eg">For example: customers pay, but orders stay on pending.</p>
              <Magnetic as="button" className="btn solid big" type="submit" strength={0.2} disabled={sending}>{sending ? 'Sending...' : 'Send message'}</Magnetic>
              {note ? <p className="formnote" role="status">{note}</p> : null}
            </form>
          </Reveal>
        </div>
      </div>
    </>
  )
}
