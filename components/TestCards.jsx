'use client'
import { useMemo, useState } from 'react'
import { CARD_GROUPS } from '@/lib/testcards'

function fmt(n) {
  return n.length === 15 ? n.replace(/(\d{4})(\d{6})(\d{5})/, '$1 $2 $3') : n.replace(/(\d{4})(?=\d)/g, '$1 ')
}

function Copy({ text }) {
  const [done, setDone] = useState(false)
  return (
    <button type="button" className="linkbtn2" onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500) } catch {} }}>
      {done ? 'Copied' : 'Copy'}
    </button>
  )
}

export default function TestCards() {
  const [q, setQ] = useState('')
  const term = q.trim().toLowerCase().replace(/\s+/g, '')
  const groups = useMemo(() => CARD_GROUPS.map((g) => ({
    ...g,
    cards: g.cards.filter((c) => !term || c[0].includes(term) || c[1].toLowerCase().replace(/\s+/g, '').includes(term) || (c[2] || '').toLowerCase().replace(/\s+/g, '').includes(term)),
  })).filter((g) => g.cards.length), [term])
  return (
    <div className="tcards">
      <div className="df">
        <label htmlFor="tc-q" className="df-label">Search by card number, brand or error</label>
        <input id="tc-q" className="tl-in" value={q} onChange={(e) => setQ(e.target.value)} spellCheck="false" autoComplete="off" placeholder="visa, insufficient_funds, 3d secure, dispute, 4000" />
        <p className="tl-hint">Expiry: any future date, such as 12/34. CVC: any 3 digits, or 4 for Amex. Postal code: any valid one.</p>
      </div>
      {groups.length === 0 && <p>No card matches. Try a shorter search.</p>}
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="tc-group">
          <h2>{g.title}</h2>
          <p>{g.text}</p>
          <ul className="tc-list">
            {g.cards.map((c) => (
              <li key={c[0]} className="tc-row">
                <code className="tc-num">{fmt(c[0])}</code>
                <span className="tc-label">{c[1]}</span>
                <Copy text={c[0]} />
                {(c[2] || c[3]) && <span className="tl-hint tc-note">{c[2]}{c[3] ? <> <a href={c[3]}>What to do about it</a></> : null}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
