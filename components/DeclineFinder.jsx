'use client'
import { useMemo, useState } from 'react'

// Advice codes, from Stripe's card decline docs, in plain words.
const ADVICE = {
  do_not_try_again: 'Do not charge this card again for this payment. The customer needs another card or a call to the bank.',
  try_again_later: 'The bank declined for now. A retry later can work. If it keeps failing, the customer should call the bank.',
  confirm_card_data: 'Some card details were wrong. Ask the customer to check the number, expiry, CVC and postal code.',
}

function findCodes(text, known) {
  const out = { decline: [], advice: null, errorCode: null, network: null }
  const t = text.trim()
  if (!t) return out
  try {
    const j = JSON.parse(t)
    const e = j.error || j.last_payment_error || j.outcome || j.data?.object?.last_payment_error || j
    const pick = (...vals) => vals.find((v) => typeof v === 'string' && v)
    const d = pick(e.decline_code, e.reason, j.data?.object?.outcome?.reason)
    if (d && known.has(d)) out.decline.push(d)
    out.advice = pick(e.advice_code, j.data?.object?.outcome?.advice_code) || null
    out.errorCode = pick(e.code) || null
    out.network = pick(e.network_decline_code) || null
    if (out.errorCode && known.has(out.errorCode) && !out.decline.length) out.decline.push(out.errorCode)
    if (out.decline.length) return out
  } catch { /* plain text, scan below */ }
  const words = t.toLowerCase().match(/[a-z_]{4,}/g) || []
  for (const w of words) if (known.has(w) && !out.decline.includes(w)) out.decline.push(w)
  for (const a of Object.keys(ADVICE)) if (t.includes(a) && !out.decline.includes(a)) out.advice = out.advice || a
  if (t.includes('card_declined')) out.errorCode = 'card_declined'
  return out
}

export default function DeclineFinder({ codes }) {
  const [q, setQ] = useState('')
  const byCode = useMemo(() => new Map(codes.map((c) => [c.code, c])), [codes])
  const known = useMemo(() => new Set(codes.map((c) => c.code)), [codes])
  const found = useMemo(() => findCodes(q, known), [q, known])
  const term = q.trim().toLowerCase()
  const partial = !found.decline.length && term.length >= 3 && !term.includes('{')
    ? codes.filter((c) => c.code.includes(term.replace(/\s+/g, '_')) || c.meaning.toLowerCase().includes(term)).slice(0, 8)
    : []
  const hits = found.decline.map((c) => byCode.get(c)).filter(Boolean)
  const list = hits.length ? hits : partial

  return (
    <div className="df">
      <label htmlFor="df-q" className="df-label">Type a code, or paste the whole Stripe error</label>
      <textarea id="df-q" className="tl-in" rows={3} value={q} onChange={(e) => setQ(e.target.value)} spellCheck="false"
        placeholder='insufficient_funds, or {"error": {"code": "card_declined", "decline_code": "do_not_honor", ...}}' />
      {term && (
        <div className="df-out" aria-live="polite">
          {found.errorCode === 'card_declined' && <p className="tl-hint"><code>card_declined</code> only says the bank said no. The reason is in <code>decline_code</code>{hits.length ? ', shown below.' : '. Look for it next to code in the error.'}</p>}
          {list.map((c) => (
            <div key={c.code} className="df-hit">
              <p><code>{c.code}</code></p>
              <p>{c.meaning}</p>
              <p className="tl-hint"><b>Retry?</b> {c.retry}.{c.detail && <> <a href={`/stripe-errors/${c.code}/`}>Full fix for {c.code}</a></>}</p>
            </div>
          ))}
          {found.advice && ADVICE[found.advice] && <div className="df-hit"><p><code>advice_code: {found.advice}</code></p><p>{ADVICE[found.advice]}</p></div>}
          {found.network && <p className="tl-hint">network_decline_code {found.network} is the raw code from the card network. Its meaning depends on the card brand, so go by decline_code and advice_code first.</p>}
          {!list.length && !found.advice && !found.errorCode && <p className="tl-hint">No Stripe decline code found in that text. Check the spelling, or paste the error object from the API or the Dashboard.</p>}
        </div>
      )}
    </div>
  )
}
