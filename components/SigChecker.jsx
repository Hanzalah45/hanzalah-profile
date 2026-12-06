'use client'
import { useState } from 'react'
import { GATEWAYS, checkSignature, signRequest, curlCommand, detectGateway, paypalMessage, sha256Hex, describeSeconds } from '@/lib/webhookSig'

const ORDER = ['stripe', 'paddle', 'lemonsqueezy', 'razorpay', 'shopify', 'square', 'paystack', 'paypal']
const LABEL = { ...Object.fromEntries(Object.entries(GATEWAYS).map(([k, g]) => [k, g.name])), paypal: 'PayPal' }
const TAG = { good: 'OK', info: 'Note', warn: 'Check', bad: 'Problem' }

const SAMPLE = {
  stripe: () => JSON.stringify({ id: 'evt_1QxExample', object: 'event', api_version: '2026-11-17', created: Math.floor(Date.now() / 1000) - 2, data: { object: { id: 'in_1QxExample', object: 'invoice', amount_paid: 4900, currency: 'usd', status: 'paid' } }, livemode: false, type: 'invoice.paid' }, null, 2),
  paddle: () => JSON.stringify({ event_id: 'evt_01jexample', event_type: 'transaction.completed', occurred_at: new Date().toISOString(), notification_id: 'ntf_01jexample', data: { id: 'txn_01jexample', status: 'completed' } }),
  lemonsqueezy: () => JSON.stringify({ meta: { event_name: 'order_created' }, data: { type: 'orders', id: '1', attributes: { status: 'paid', total: 4900 } } }),
  razorpay: () => JSON.stringify({ entity: 'event', event: 'payment.captured', payload: { payment: { entity: { id: 'pay_Example', amount: 49900, currency: 'INR', status: 'captured' } } } }),
  shopify: () => JSON.stringify({ id: 820982911946154500, email: 'jon@example.com', financial_status: 'paid', total_price: '49.00' }),
  square: () => JSON.stringify({ merchant_id: 'MLEXAMPLE', type: 'payment.updated', event_id: 'e7f1example', data: { type: 'payment', id: 'KkAkexample', object: { payment: { status: 'COMPLETED' } } } }),
  paystack: () => JSON.stringify({ event: 'charge.success', data: { id: 302961, status: 'success', reference: 'qTPrJoy9Bx', amount: 490000, currency: 'NGN' } }),
}
const SAMPLE_SECRET = {
  stripe: 'whsec_9f2c4e7a1b3d5f60c8e2a4b6d8f0a1c3', paddle: 'pdl_ntfset_01jexample_9f2c4e7a1b3d5f60', lemonsqueezy: 'my-signing-secret-2026',
  razorpay: 'rzp-webhook-secret-2026', shopify: 'example-app-client-secret', square: 'sq-signature-key-9f2c4e7a', paystack: 'whsec_ps_9f2c4e7a1b3d5f60c8e2',
}

function Copy({ text }) {
  const [done, setDone] = useState(false)
  return (
    <button type="button" className="tl-copy" onClick={() => { navigator.clipboard?.writeText(text); setDone(true); setTimeout(() => setDone(false), 1400) }}>
      {done ? 'Copied' : 'Copy'}
    </button>
  )
}

function Field({ id, label, hint, children }) {
  return (
    <div className="tl-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <p className="tl-hint">{hint}</p>}
    </div>
  )
}

function Verdict({ r, g }) {
  if (r.valid && !r.tooOld) return <div className="tl-verdict ok"><b>Valid signature</b><span>{r.matchedSecret > 0 || r.multi ? `Matched secret ${r.matchedSecret + 1}. ` : ''}The body, header and secret all line up. If your server still rejects this request, your code is not getting this exact body or secret.</span></div>
  if (r.valid && r.tooOld) return <div className="tl-verdict warn"><b>Signature matches, timestamp too old</b><span>The secret and body are right. Only the time check fails, which is expected for a request copied from logs.</span></div>
  return <div className="tl-verdict bad"><b>Not valid</b><span>{r.fix ? 'Found the likely cause below.' : `The ${g.name} signature does not match what these inputs produce.`}</span></div>
}

export default function SigChecker() {
  const [mode, setMode] = useState('check')
  const [gw, setGw] = useState('stripe')
  const [header, setHeader] = useState('')
  const [secrets, setSecrets] = useState('')
  const [body, setBody] = useState('')
  const [url, setUrl] = useState('')
  const [tol, setTol] = useState('')
  const [res, setRes] = useState(null)
  const [busy, setBusy] = useState(false)
  const [signOut, setSignOut] = useState(null)
  const [target, setTarget] = useState('http://localhost:8000/webhook')
  const [pp, setPp] = useState({ transmissionId: '', transmissionTime: '', webhookId: '' })

  const g = GATEWAYS[gw]
  const guess = detectGateway(header)

  function pick(k) { setGw(k); setRes(null); setSignOut(null); setTol('') }

  async function example() {
    if (gw === 'paypal') {
      setPp({ transmissionId: '69cd13f0-d67a-11e5-baa3-778b53f4ae55', transmissionTime: '2026-12-07T10:15:30Z', webhookId: '1JE4291016473214C' })
      setBody(JSON.stringify({ id: 'WH-2WR32451HC0233532-67976317FL4543714', event_type: 'PAYMENT.CAPTURE.COMPLETED', resource: { id: '7NW873794T343360M', status: 'COMPLETED' } }))
      return
    }
    const b = SAMPLE[gw]()
    const s = SAMPLE_SECRET[gw]
    const u = gw === 'square' ? 'https://example.com/webhooks/square' : ''
    const sig = await signRequest({ gateway: gw, body: b, secret: s, url: u })
    let value = sig.value
    if (gw === 'stripe') value += `,secret=whsec_****************************${s.slice(-4)},payload=${(await sha256Hex(b)).slice(-8)}`
    setBody(b); setSecrets(s); setUrl(u); setHeader(value); setRes(null)
  }

  async function run(e) {
    e?.preventDefault()
    setBusy(true)
    try {
      const list = secrets.split('\n').filter((x) => x.trim() !== '')
      const r = await checkSignature({ gateway: gw, header, body, secrets: list, url, tolerance: tol === '' ? undefined : Number(tol) })
      r.multi = list.length > 1
      setRes(r)
    } finally { setBusy(false) }
  }

  async function sign(e) {
    e?.preventDefault()
    const secret = secrets.split('\n')[0] || ''
    if (!body || !secret) { setSignOut({ error: 'Add a body and a secret first.' }); return }
    const h = await signRequest({ gateway: gw, body, secret, url })
    setSignOut({ header: h, curl: curlCommand({ url: target, header: h, body }) })
  }

  return (
    <div className="tl">
      <div className="tl-tabs" role="tablist" aria-label="Tool mode">
        <button type="button" role="tab" aria-selected={mode === 'check'} className={mode === 'check' ? 'on' : ''} onClick={() => setMode('check')}>Check a signature</button>
        <button type="button" role="tab" aria-selected={mode === 'sign'} className={mode === 'sign' ? 'on' : ''} onClick={() => setMode('sign')}>Sign a test request</button>
      </div>

      <fieldset className="tl-gw">
        <legend>Gateway</legend>
        {ORDER.filter((k) => mode === 'check' || k !== 'paypal').map((k) => (
          <label key={k} className={gw === k ? 'on' : ''}>
            <input type="radio" name="gw" value={k} checked={gw === k} onChange={() => pick(k)} />
            {LABEL[k]}
          </label>
        ))}
      </fieldset>

      {gw === 'paypal' ? (
        <div className="tl-grid">
          <div className="tl-form">
            <p className="tl-hint">PayPal does not sign with a shared secret, so there is no HMAC to check here. It signs a short message with its own private key, and you check it with the certificate from the <code>paypal-cert-url</code> header, or by calling the verify-webhook-signature API. Most failures come from a wrong webhook ID or a changed body. This builds the exact message PayPal signed, so you can compare it with what your code builds.</p>
            <Field id="pp1" label="paypal-transmission-id header"><input id="pp1" className="tl-in" value={pp.transmissionId} onChange={(e) => setPp({ ...pp, transmissionId: e.target.value })} spellCheck="false" /></Field>
            <Field id="pp2" label="paypal-transmission-time header"><input id="pp2" className="tl-in" value={pp.transmissionTime} onChange={(e) => setPp({ ...pp, transmissionTime: e.target.value })} spellCheck="false" /></Field>
            <Field id="pp3" label="Webhook ID" hint="From your app in the PayPal Developer Dashboard. It is not in the request. Sandbox and live webhooks have different IDs."><input id="pp3" className="tl-in" value={pp.webhookId} onChange={(e) => setPp({ ...pp, webhookId: e.target.value })} spellCheck="false" /></Field>
            <Field id="ppb" label="Raw body, exactly as received"><textarea id="ppb" className="tl-in" rows={8} value={body} onChange={(e) => setBody(e.target.value)} spellCheck="false" /></Field>
            <div className="tl-actions"><button type="button" className="btn" onClick={example}>Load an example</button></div>
          </div>
          <div className="tl-out" aria-live="polite">
            <p className="kicker">Message PayPal signed</p>
            <pre className="tl-pre">{paypalMessage({ ...pp, body })}</pre>
            <Copy text={paypalMessage({ ...pp, body })} />
            <p className="tl-hint">The last part is the CRC32 of the raw body, in decimal. If your code gets a different number for the same request, it is not using the raw body. Read more on <a href="/blog/paypal-webhook-not-working-verify-signature/">fixing PayPal webhook verification</a>.</p>
          </div>
        </div>
      ) : (
        <div className="tl-grid">
          <form className="tl-form" onSubmit={mode === 'check' ? run : sign}>
            {mode === 'check' && (
              <Field id="h" label={`${g.header} header`} hint={guess && guess !== gw ? <>This looks like a {GATEWAYS[guess].name} header. <button type="button" className="tl-link" onClick={() => pick(guess)}>Switch to {GATEWAYS[guess].name}</button></> : 'Paste the value, or the whole line with the header name.'}>
                <input id="h" className="tl-in" value={header} onChange={(e) => setHeader(e.target.value)} spellCheck="false" autoComplete="off" />
              </Field>
            )}
            <Field id="s" label={g.secretLabel} hint={mode === 'check' ? 'Not sure which one is right? Put each secret on its own line, for example test, live and the stripe listen secret. The result tells you which one matched.' : 'Use a test secret.'}>
              <textarea id="s" className="tl-in" rows={2} value={secrets} onChange={(e) => setSecrets(e.target.value)} spellCheck="false" autoComplete="off" />
            </Field>
            {g.needsUrl && (
              <Field id="u" label="Notification URL" hint="Exactly as saved in the Square webhook subscription.">
                <input id="u" className="tl-in" value={url} onChange={(e) => setUrl(e.target.value)} spellCheck="false" />
              </Field>
            )}
            <Field id="b" label="Raw body, exactly as received">
              <textarea id="b" className="tl-in" rows={10} value={body} onChange={(e) => setBody(e.target.value)} spellCheck="false" />
            </Field>
            {mode === 'check' && g.tolerance > 0 && (
              <Field id="t" label="Timestamp tolerance in seconds" hint={`${g.name} default: ${g.tolerance}. Set 0 to skip the time check.`}>
                <input id="t" className="tl-in short" type="number" min="0" value={tol} placeholder={String(g.tolerance)} onChange={(e) => setTol(e.target.value)} />
              </Field>
            )}
            {mode === 'sign' && (
              <Field id="tg" label="Your endpoint URL, for the curl command">
                <input id="tg" className="tl-in" value={target} onChange={(e) => setTarget(e.target.value)} spellCheck="false" />
              </Field>
            )}
            <div className="tl-actions">
              <button type="submit" className="btn solid" disabled={busy}>{mode === 'check' ? 'Check signature' : 'Sign request'}</button>
              <button type="button" className="btn" onClick={example}>Load an example</button>
            </div>
          </form>

          <div className="tl-out" aria-live="polite">
            {mode === 'check' && !res && <p className="tl-empty">Paste a real request, or load an example and then change one character in the body or the secret to see how the check explains it.</p>}
            {mode === 'check' && res && (
              <>
                <Verdict r={res} g={g} />
                {res.fix && (
                  <div className="tl-fix">
                    <p className="kicker">Likely cause</p>
                    <p>{res.fix.why}</p>
                    <p className="tl-hint">It matched after this change: secret {res.fix.secretChange}, body {res.fix.bodyChange}.</p>
                  </div>
                )}
                {res.notes.length > 0 && (
                  <ul className="tl-notes">
                    {res.notes.map((n, i) => <li key={i} className={n.level}><span>{TAG[n.level]}</span>{n.text}</li>)}
                  </ul>
                )}
                {res.event && (
                  <dl className="tl-dl">
                    {res.event.type && <><dt>Event</dt><dd>{res.event.type}</dd></>}
                    {res.event.id && <><dt>ID</dt><dd>{res.event.id}</dd></>}
                    {typeof res.event.livemode === 'boolean' && <><dt>Mode</dt><dd>{res.event.livemode ? 'Live' : 'Test'}</dd></>}
                  </dl>
                )}
                {res.timestamp != null && <p className="tl-hint">Signed at {new Date(res.timestamp * 1000).toUTCString()}, {res.age >= 0 ? `${describeSeconds(res.age)} ago` : `${describeSeconds(-res.age)} from now`}.</p>}
                {res.expected.length > 0 && (
                  <details className="tl-more">
                    <summary>Expected signature for each secret</summary>
                    {res.expected.map((x, i) => <pre key={i} className="tl-pre">{res.expected.length > 1 ? `Secret ${i + 1}: ` : ''}{x}</pre>)}
                  </details>
                )}
              </>
            )}
            {mode === 'sign' && !signOut && <p className="tl-empty">Make a correctly signed request with the current time, then send it to your own endpoint. If your server rejects it, the problem is in how your code reads the body or the secret, not in {g.name}.</p>}
            {mode === 'sign' && signOut?.error && <p className="tl-empty">{signOut.error}</p>}
            {mode === 'sign' && signOut?.header && (
              <>
                <p className="kicker">{signOut.header.name}</p>
                <pre className="tl-pre">{signOut.header.value}</pre>
                <Copy text={signOut.header.value} />
                <p className="kicker" style={{ marginTop: 22 }}>curl</p>
                <pre className="tl-pre">{signOut.curl}</pre>
                <Copy text={signOut.curl} />
                {g.tolerance > 0 && <p className="tl-hint">The timestamp is now. {g.name} rejects it after {describeSeconds(g.tolerance)}, so send it soon or sign again.</p>}
              </>
            )}
          </div>
        </div>
      )}
      <p className="tl-privacy">Runs in your browser with Web Crypto. Nothing you paste is sent anywhere or saved. A test secret is still the safer thing to paste.</p>
    </div>
  )
}
