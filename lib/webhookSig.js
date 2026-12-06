// Webhook signature checks for Stripe and other payment gateways.
// Runs in the browser with Web Crypto. Nothing is sent over the network.
// Schemes follow each gateway's own docs:
// Stripe   docs.stripe.com/webhooks (Stripe-Signature, t and v1, HMAC-SHA256 hex of "t.body")
// Paddle   developer.paddle.com/webhooks/signature-verification (ts and h1, HMAC-SHA256 hex of "ts:body")
// Lemon Squeezy docs.lemonsqueezy.com/help/webhooks/signing-requests (X-Signature, HMAC-SHA256 hex of body)
// Razorpay razorpay.com/docs/webhooks/validate-test (X-Razorpay-Signature, HMAC-SHA256 hex of body)
// Shopify  shopify.dev (X-Shopify-Hmac-SHA256, HMAC-SHA256 base64 of body)
// Square   developer.squareup.com/docs/webhooks/step3validate (HMAC-SHA256 base64 of URL + body)
// Paystack paystack.com/docs/payments/webhooks (Paystack-Signature: HMAC-SHA512 hex of "t.body", or x-paystack-signature: HMAC-SHA512 hex of body)

export const GATEWAYS = {
  stripe: {
    name: 'Stripe', header: 'Stripe-Signature', secretLabel: 'Endpoint signing secret (whsec_...)',
    tolerance: 300, algo: 'SHA-256', enc: 'hex', signed: 't + "." + raw body', key: 'The whole whsec_ string, prefix included',
  },
  paddle: {
    name: 'Paddle', header: 'Paddle-Signature', secretLabel: 'Notification destination secret key (pdl_ntfset_...)',
    tolerance: 5, algo: 'SHA-256', enc: 'hex', signed: 'ts + ":" + raw body', key: 'The destination secret key as text',
  },
  lemonsqueezy: {
    name: 'Lemon Squeezy', header: 'X-Signature', secretLabel: 'Webhook signing secret',
    tolerance: 0, algo: 'SHA-256', enc: 'hex', signed: 'raw body', key: 'The signing secret you typed when you made the webhook',
  },
  razorpay: {
    name: 'Razorpay', header: 'X-Razorpay-Signature', secretLabel: 'Webhook secret',
    tolerance: 0, algo: 'SHA-256', enc: 'hex', signed: 'raw body', key: 'The webhook secret, not the API key secret',
  },
  shopify: {
    name: 'Shopify', header: 'X-Shopify-Hmac-SHA256', secretLabel: 'App client secret',
    tolerance: 0, algo: 'SHA-256', enc: 'base64', signed: 'raw body', key: 'The app client secret',
  },
  square: {
    name: 'Square', header: 'x-square-hmacsha256-signature', secretLabel: 'Subscription signature key',
    tolerance: 0, algo: 'SHA-256', enc: 'base64', signed: 'notification URL + raw body', key: 'The signature key of the webhook subscription', needsUrl: true,
  },
  paystack: {
    name: 'Paystack', header: 'Paystack-Signature or x-paystack-signature', secretLabel: 'Signing secret (whsec_...) or, for x-paystack-signature, your secret key',
    tolerance: 300, algo: 'SHA-512', enc: 'hex', signed: 't + "." + raw body (Paystack-Signature) or raw body (x-paystack-signature)', key: 'Whole whsec_ string, or the secret key for the older header',
  },
}

const enc = new TextEncoder()
const subtle = () => globalThis.crypto.subtle

function toHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}
function toB64(buf) {
  let s = ''
  for (const b of new Uint8Array(buf)) s += String.fromCharCode(b)
  return btoa(s)
}

export async function hmac(algo, key, message, encoding = 'hex') {
  const k = await subtle().importKey('raw', enc.encode(key), { name: 'HMAC', hash: algo }, false, ['sign'])
  const sig = await subtle().sign('HMAC', k, enc.encode(message))
  return encoding === 'base64' ? toB64(sig) : toHex(sig)
}

export async function sha256Hex(text) {
  return toHex(await subtle().digest('SHA-256', enc.encode(text)))
}

// Accept a bare value, or a pasted "Header-Name: value" line.
export function cleanHeader(raw) {
  let v = String(raw || '').trim()
  const m = v.match(/^([A-Za-z0-9-]+)\s*:\s*(.+)$/s)
  if (m && /signature|hmac/i.test(m[1])) v = m[2].trim()
  return v.replace(/^["']|["']$/g, '').replace(/\s*\n\s*/g, '')
}

// Guess the gateway from what the header looks like.
export function detectGateway(rawHeader) {
  const raw = String(rawHeader || '').trim()
  const name = (raw.match(/^([A-Za-z0-9-]+)\s*:/) || [])[1]?.toLowerCase()
  if (name === 'stripe-signature') return 'stripe'
  if (name === 'paddle-signature') return 'paddle'
  if (name === 'x-razorpay-signature') return 'razorpay'
  if (name === 'x-shopify-hmac-sha256') return 'shopify'
  if (name === 'x-square-hmacsha256-signature') return 'square'
  if (name === 'paystack-signature' || name === 'x-paystack-signature') return 'paystack'
  const v = cleanHeader(raw)
  if (/(^|,)t=\d+/.test(v) && /v1=whk_/.test(v)) return 'paystack'
  if (/(^|,)t=\d+/.test(v) && /v1=/.test(v)) return 'stripe'
  if (/(^|;)ts=\d+/.test(v) && /h1=/.test(v)) return 'paddle'
  if (/^[0-9a-f]{128}$/i.test(v)) return 'paystack'
  return null
}

export function parseStripeHeader(v) {
  const out = { t: null, v1: [], v0: [], secretHint: null, destination: null, payload: null, unknown: [] }
  for (const part of v.split(',')) {
    const i = part.indexOf('=')
    if (i < 0) continue
    const k = part.slice(0, i).trim()
    const val = part.slice(i + 1).trim()
    if (k === 't') out.t = /^\d+$/.test(val) ? Number(val) : NaN
    else if (k === 'v1') out.v1.push(val)
    else if (k === 'v0') out.v0.push(val)
    else if (k === 'secret') out.secretHint = val
    else if (k === 'destination') out.destination = val
    else if (k === 'payload') out.payload = val
    else out.unknown.push(k)
  }
  return out
}

export function parsePaddleHeader(v) {
  const out = { t: null, h1: [] }
  for (const part of v.split(';')) {
    const i = part.indexOf('=')
    if (i < 0) continue
    const k = part.slice(0, i).trim()
    const val = part.slice(i + 1).trim()
    if (k === 'ts') out.t = /^\d+$/.test(val) ? Number(val) : NaN
    else if (k === 'h1') out.h1.push(val)
  }
  return out
}

export function parsePaystackHeader(v) {
  if (!/(^|,)\s*t=/.test(v)) return { legacy: true, t: null, sigs: [v.trim()] }
  const out = { legacy: false, t: null, sigs: [], kids: [] }
  for (const part of v.split(',')) {
    const i = part.indexOf('=')
    if (i < 0) continue
    const k = part.slice(0, i).trim()
    const val = part.slice(i + 1).trim()
    if (k === 't') out.t = /^\d+$/.test(val) ? Number(val) : NaN
    else if (k === 'v1') {
      const j = val.indexOf(':')
      if (j > 0) { out.kids.push(val.slice(0, j)); out.sigs.push(val.slice(j + 1)) }
    }
  }
  return out
}

// What the gateway signs, and the signatures to compare against.
function plan(gateway, header, body, url) {
  const v = cleanHeader(header)
  if (gateway === 'stripe') {
    const p = parseStripeHeader(v)
    return { t: p.t, sigs: p.v1, message: (b) => `${p.t}.${b}`, parsed: p }
  }
  if (gateway === 'paddle') {
    const p = parsePaddleHeader(v)
    return { t: p.t, sigs: p.h1, message: (b) => `${p.t}:${b}`, parsed: p }
  }
  if (gateway === 'paystack') {
    const p = parsePaystackHeader(v)
    return p.legacy
      ? { t: null, sigs: p.sigs, message: (b) => b, parsed: p, noTolerance: true }
      : { t: p.t, sigs: p.sigs, message: (b) => `${p.t}.${b}`, parsed: p }
  }
  if (gateway === 'square') return { t: null, sigs: [v], message: (b) => `${url || ''}${b}`, parsed: {} }
  return { t: null, sigs: [v], message: (b) => b, parsed: {} }
}

function same(a, b, encoding) {
  if (!a || !b) return false
  return encoding === 'hex' ? a.toLowerCase() === b.toLowerCase() : a === b
}

async function firstMatch(gateway, pl, secret, body) {
  const g = GATEWAYS[gateway]
  const expected = await hmac(g.algo, secret, pl.message(body), g.enc)
  const idx = pl.sigs.findIndex((s) => same(s, expected, g.enc))
  return { expected, idx }
}

// Body changes that frameworks and copy and paste often make.
function bodyVariants(body) {
  const out = []
  const add = (label, text, why) => { if (text !== body && !out.some((o) => o.text === text)) out.push({ label, text, why }) }
  add('trailing newline removed', body.replace(/\r?\n$/, ''), 'The body you pasted ends with a newline that was not in the request.')
  add('trailing newline added', body + '\n', 'The request body ended with a newline that is missing from what you pasted.')
  add('trimmed', body.trim(), 'The body you pasted has extra spaces or blank lines at the start or end.')
  add('Windows line endings to Unix', body.replace(/\r\n/g, '\n'), 'Line endings were changed from \\n to \\r\\n somewhere, for example by a Windows editor or a log tool.')
  add('Unix line endings to Windows', body.replace(/\r?\n/g, '\r\n'), 'Line endings were changed from \\r\\n to \\n somewhere on the way.')
  try {
    const obj = JSON.parse(body)
    add('pretty printed with 2 spaces', JSON.stringify(obj, null, 2), 'The body was parsed and turned back into compact JSON before the check. The gateway sent it pretty printed. Your code must read the raw body before any JSON parser runs.')
    add('compact JSON', JSON.stringify(obj), 'The body you pasted was reformatted (pretty printed) after it arrived, for example by a logger or a JSON viewer. The gateway sent compact JSON.')
    add('compact JSON with escaped slashes', JSON.stringify(obj).replace(/\//g, '\\/'), 'The body was re-encoded with escaped slashes, which is what PHP json_encode does by default.')
  } catch { /* not JSON, skip */ }
  return out
}

function secretVariants(gateway, secret) {
  const out = []
  const add = (label, text, why) => { if (text && text !== secret && !out.some((o) => o.text === text)) out.push({ label, text, why }) }
  add('whitespace removed', secret.trim(), 'Your secret has a space or a newline at the start or end. This often comes from an .env file or a copy from the dashboard.')
  add('quotes removed', secret.trim().replace(/^["']|["']$/g, ''), 'Your secret is wrapped in quotes. Remove them from the value your code reads.')
  if (gateway === 'stripe' && !secret.trim().startsWith('whsec_')) add('whsec_ prefix added', 'whsec_' + secret.trim(), 'Your secret is missing the whsec_ prefix. Stripe uses the whole string, prefix included, as the HMAC key.')
  if ((gateway === 'stripe' || gateway === 'paystack') && secret.trim().startsWith('whsec_')) add('whsec_ prefix removed', secret.trim().slice(6), 'This only matched with the whsec_ prefix removed, which is unusual. Check where the secret came from.')
  return out
}

function stripeEventInfo(body) {
  try {
    const e = JSON.parse(body)
    if (!e || typeof e !== 'object') return null
    return { id: e.id, type: e.type, livemode: e.livemode, created: e.created, apiVersion: e.api_version, object: e.object }
  } catch { return null }
}

// Main check. secrets is an array of strings. now is unix seconds.
export async function checkSignature({ gateway, header, body, secrets, url = '', tolerance, now = Math.floor(Date.now() / 1000) }) {
  const g = GATEWAYS[gateway]
  const notes = []
  const res = { gateway, valid: false, matchedSecret: -1, matchedSignature: -1, expected: [], notes, timestamp: null, age: null, event: null, fix: null }
  const rawHeader = String(header || '')
  const v = cleanHeader(rawHeader)
  body = String(body ?? '')
  secrets = (secrets || []).filter((s) => s !== '')
  const tol = tolerance ?? g.tolerance

  const other = detectGateway(rawHeader)
  if (other && other !== gateway) notes.push({ level: 'warn', text: `This header looks like a ${GATEWAYS[other].name} signature, not ${g.name}. Switch the gateway above.` })
  if (!v) { notes.push({ level: 'bad', text: `The ${g.header} header is empty. Read it by name from the request headers and pass the whole value.` }); return res }
  if (!body) { notes.push({ level: 'bad', text: 'The raw body is empty. Paste the body exactly as it reached your server.' }); return res }
  if (!secrets.length) { notes.push({ level: 'bad', text: 'Add the signing secret.' }); return res }
  if (g.needsUrl && !url) notes.push({ level: 'warn', text: 'Square signs the notification URL plus the body. Add the exact URL from the webhook subscription, including https and any trailing slash.' })
  if (/^Array\s*\(|\[object Object\]|^object\(/.test(body.trim())) notes.push({ level: 'bad', text: 'The body looks like a printed object, not the raw request text. Log the raw body string instead.' })

  const pl = plan(gateway, rawHeader, body, url)
  if (gateway === 'stripe') {
    const p = pl.parsed
    if (p.t === null || Number.isNaN(p.t)) notes.push({ level: 'bad', text: 'No valid t= timestamp in the header. Pass the full Stripe-Signature value, not only the v1 part.' })
    if (!p.v1.length) notes.push({ level: 'bad', text: p.v0.length ? 'The header has only a v0 entry. v0 is a fake signature on sandbox events and is never valid. A real delivery always has v1.' : 'No v1= signature in the header. Pass the header exactly as received.' })
    if (p.v1.length > 1) notes.push({ level: 'info', text: `The header has ${p.v1.length} v1 signatures. This is normal for up to 7 days after a secret is rolled. Any one match is valid.` })
    res.event = stripeEventInfo(body)
    if (!res.event && body.trim()) notes.push({ level: 'warn', text: 'The body is not valid JSON. A Stripe event body is always JSON.' })
  }
  if (gateway === 'paddle') {
    const p = pl.parsed
    if (p.t === null || Number.isNaN(p.t)) notes.push({ level: 'bad', text: 'No ts= timestamp in the header. It should look like ts=1671552777;h1=...' })
    if (!p.h1.length) notes.push({ level: 'bad', text: 'No h1= signature in the header.' })
  }
  if (gateway === 'paystack') {
    const p = pl.parsed
    if (p.legacy && !/^[0-9a-f]{128}$/i.test(v)) notes.push({ level: 'warn', text: 'A legacy x-paystack-signature is 128 hex characters. This value is not.' })
    if (!p.legacy && !p.sigs.length) notes.push({ level: 'bad', text: 'No v1=whk_...:signature entry in the Paystack-Signature header.' })
  }

  secrets.forEach((s, i) => {
    const t = s.trim()
    const n = secrets.length > 1 ? ` (secret ${i + 1})` : ''
    if (/^(sk|rk|pk)_(test|live)_/.test(t)) notes.push({ level: 'bad', text: `That looks like a Stripe API key${n}, not a webhook secret. Use the endpoint signing secret that starts with whsec_.` })
    if (gateway === 'paddle' && !t.startsWith('pdl_ntfset_')) notes.push({ level: 'warn', text: `Paddle destination secret keys start with pdl_ntfset_${n}. Make sure this is the secret of the notification destination, not an API key.` })
    if (gateway === 'razorpay' && /^rzp_(test|live)_/.test(t)) notes.push({ level: 'bad', text: `That is a Razorpay API key id${n}. Use the webhook secret you set on the webhook.` })
  })

  // Exact check
  for (let i = 0; i < secrets.length; i++) {
    const { expected, idx } = await firstMatch(gateway, pl, secrets[i], body)
    res.expected.push(expected)
    if (idx >= 0 && !res.valid) { res.valid = true; res.matchedSecret = i; res.matchedSignature = idx }
  }

  // Timestamp
  if (pl.t != null && !Number.isNaN(pl.t)) {
    res.timestamp = pl.t
    res.age = now - pl.t
    if (tol > 0 && Math.abs(res.age) > tol) {
      res.tooOld = true
      const ago = describeSeconds(Math.abs(res.age))
      notes.push({
        level: res.valid ? 'warn' : 'info',
        text: res.age > 0
          ? `The timestamp is ${ago} old. ${g.name} libraries reject anything older than ${describeSeconds(tol)}. A request copied from logs will always fail this. Real deliveries, including retries, are signed again with a fresh time. If live requests fail this, your server clock is off.`
          : `The timestamp is ${ago} in the future. Your clock or the clock of the machine running this page is wrong. Sync it with NTP.`,
      })
    }
  }

  // Stripe debug metadata
  if (gateway === 'stripe') {
    const p = pl.parsed
    if (p.payload) {
      const digest = await sha256Hex(body)
      res.bodyHashMatches = digest.endsWith(p.payload.toLowerCase())
      notes.push(res.bodyHashMatches
        ? { level: 'good', text: 'The payload= hint in the header matches the SHA-256 of the body you pasted. The body is the exact body Stripe signed.' }
        : { level: 'bad', text: 'The payload= hint in the header does not match the SHA-256 of the body you pasted. The body changed after Stripe sent it. Something parsed, reformatted or re-encoded it before the check.' })
    }
    if (p.secretHint) {
      const tail = p.secretHint.replace(/^whsec_\**/, '')
      const hits = secrets.map((s) => tail && s.trim().endsWith(tail))
      res.secretHintTail = tail
      if (tail) notes.push(hits.some(Boolean)
        ? { level: 'good', text: `The secret= hint shows Stripe signed with a secret ending in ${tail}. Your secret ends the same way.` }
        : { level: 'bad', text: `The secret= hint shows Stripe signed with a secret ending in ${tail}. Your secret does not. You are using the secret of another endpoint, another mode, or the Stripe CLI.${p.destination ? ` Open endpoint ${p.destination} in the Dashboard and copy its secret.` : ''}` })
    }
    if (res.event) {
      const e = res.event
      if (typeof e.livemode === 'boolean') notes.push({ level: 'info', text: e.livemode ? 'This is a live mode event. It needs the live endpoint secret.' : 'This is a test mode event. It needs the test endpoint secret, or the stripe listen secret if it came through the CLI.' })
      if (e.created && pl.t && pl.t - e.created > 600) notes.push({ level: 'info', text: `This delivery was signed ${describeSeconds(pl.t - e.created)} after the event was created. It is a retry or a resend. That is fine, and each retry carries a fresh signature.` })
    }
  }

  // Look for the cause when nothing matched
  if (!res.valid && pl.sigs.length && pl.sigs.some(Boolean)) {
    outer: for (let i = 0; i < secrets.length; i++) {
      const sVars = [{ label: 'as pasted', text: secrets[i], why: '' }, ...secretVariants(gateway, secrets[i])]
      const bVars = [{ label: 'as pasted', text: body, why: '' }, ...bodyVariants(body)]
      for (const sv of sVars) {
        for (const bv of bVars) {
          if (sv.label === 'as pasted' && bv.label === 'as pasted') continue
          const { idx } = await firstMatch(gateway, pl, sv.text, bv.text)
          if (idx >= 0) {
            res.fix = { secret: i, secretChange: sv.label, bodyChange: bv.label, why: [sv.why, bv.why].filter(Boolean).join(' ') }
            break outer
          }
        }
      }
    }
    if (gateway === 'square' && !res.fix && url) {
      const alt = url.endsWith('/') ? url.slice(0, -1) : url + '/'
      for (let i = 0; i < secrets.length && !res.fix; i++) {
        const p2 = plan('square', rawHeader, body, alt)
        const { idx } = await firstMatch('square', p2, secrets[i], body)
        if (idx >= 0) res.fix = { secret: i, secretChange: 'as pasted', bodyChange: 'as pasted', why: `It matches with the URL ${alt}. Square signs the URL exactly as saved in the subscription, so a missing or extra trailing slash breaks it.` }
      }
    }
    const hintSaysWrongSecret = notes.some((n) => n.level === 'bad' && n.text.startsWith('The secret= hint'))
    if (!res.fix && !hintSaysWrongSecret) notes.push({ level: 'bad', text: secrets.length > 1 ? 'None of your secrets match, and no common change to the body or secret explains it. The secret is most likely from another endpoint or mode, or the body was changed in a way that cannot be undone, such as keys reordered.' : 'The signature does not match, and no common change to the body or secret explains it. The secret is most likely from another endpoint or mode, or the body was changed in a way that cannot be undone, such as keys reordered.' })
  }
  return res
}

export function describeSeconds(s) {
  s = Math.round(s)
  if (s === 1) return '1 second'
  if (s < 90) return `${s} seconds`
  if (s < 5400) return `${Math.round(s / 60)} minutes`
  if (s < 172800) return `${Math.round(s / 3600)} hours`
  return `${Math.round(s / 86400)} days`
}

// Build a valid header so you can test your own endpoint.
export async function signRequest({ gateway, body, secret, url = '', t = Math.floor(Date.now() / 1000) }) {
  const g = GATEWAYS[gateway]
  if (gateway === 'stripe') return { name: 'Stripe-Signature', value: `t=${t},v1=${await hmac(g.algo, secret, `${t}.${body}`, g.enc)}` }
  if (gateway === 'paddle') return { name: 'Paddle-Signature', value: `ts=${t};h1=${await hmac(g.algo, secret, `${t}:${body}`, g.enc)}` }
  if (gateway === 'paystack') return { name: 'Paystack-Signature', value: `t=${t},v1=whk_test:${await hmac(g.algo, secret, `${t}.${body}`, g.enc)}` }
  if (gateway === 'square') return { name: 'x-square-hmacsha256-signature', value: await hmac(g.algo, secret, url + body, g.enc) }
  const names = { lemonsqueezy: 'X-Signature', razorpay: 'X-Razorpay-Signature', shopify: 'X-Shopify-Hmac-SHA256' }
  return { name: names[gateway], value: await hmac(g.algo, secret, body, g.enc) }
}

export function curlCommand({ url, header, body }) {
  const q = (s) => `'${String(s).replace(/'/g, `'\\''`)}'`
  return `curl -X POST ${q(url || 'http://localhost:8000/webhook')} \\\n  -H 'Content-Type: application/json' \\\n  -H ${q(`${header.name}: ${header.value}`)} \\\n  --data-binary ${q(body)}`
}

// PayPal does not use a shared secret. It signs "transmissionId|timeStamp|webhookId|crc32" with RSA (SHA256withRSA),
// using the certificate from the paypal-cert-url header. This builds that message so you can compare it with your code.
const CRC_TABLE = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()

export function crc32(text) {
  let c = 0xffffffff
  for (const b of enc.encode(text)) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

export function paypalMessage({ transmissionId, transmissionTime, webhookId, body }) {
  return `${String(transmissionId || '').trim()}|${String(transmissionTime || '').trim()}|${String(webhookId || '').trim()}|${crc32(String(body ?? ''))}`
}
