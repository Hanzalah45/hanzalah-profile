// Run with: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHmac, createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { checkSignature, signRequest, detectGateway, curlCommand, cleanHeader } from '../lib/webhookSig.js'

const vec = JSON.parse(readFileSync(new URL('./stripe-vector.json', import.meta.url)))
const at = vec.timestamp + 5

test('Stripe: header made by stripe-node verifies', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: vec.header, body: vec.body, secrets: [vec.secret], now: at })
  assert.equal(r.valid, true)
  assert.equal(r.tooOld, undefined)
})

test('Stripe: pasted "Stripe-Signature: ..." line is accepted', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: `Stripe-Signature: ${vec.header}`, body: vec.body, secrets: [vec.secret], now: at })
  assert.equal(r.valid, true)
})

test('Stripe: wrong secret fails and gives no false fix', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: vec.header, body: vec.body, secrets: ['whsec_other'], now: at })
  assert.equal(r.valid, false)
  assert.equal(r.fix, null)
})

test('Stripe: second of several secrets is reported', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: vec.header, body: vec.body, secrets: ['whsec_cli', vec.secret], now: at })
  assert.equal(r.valid, true)
  assert.equal(r.matchedSecret, 1)
})

test('Stripe: re-serialized body is detected', async () => {
  const compact = JSON.stringify(JSON.parse(vec.body))
  const r = await checkSignature({ gateway: 'stripe', header: vec.header, body: compact, secrets: [vec.secret], now: at })
  assert.equal(r.valid, false)
  assert.equal(r.fix.bodyChange, 'pretty printed with 2 spaces')
})

test('Stripe: secret with a trailing newline is detected', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: vec.header, body: vec.body, secrets: [vec.secret + '\n'], now: at })
  assert.equal(r.valid, false)
  assert.equal(r.fix.secretChange, 'whitespace removed')
})

test('Stripe: secret without whsec_ prefix is detected', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: vec.header, body: vec.body, secrets: [vec.secret.slice(6)], now: at })
  assert.equal(r.fix.secretChange, 'whsec_ prefix added')
})

test('Stripe: CRLF body is detected', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: vec.header, body: vec.body.replace(/\n/g, '\r\n'), secrets: [vec.secret], now: at })
  assert.equal(r.fix.bodyChange, 'Windows line endings to Unix')
})

test('Stripe: old timestamp is flagged but signature still matches', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: vec.header, body: vec.body, secrets: [vec.secret], now: vec.timestamp + 3600 })
  assert.equal(r.valid, true)
  assert.equal(r.tooOld, true)
})

test('Stripe: v0 only header is explained', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: `t=${vec.timestamp},v0=abc`, body: vec.body, secrets: [vec.secret], now: at })
  assert.equal(r.valid, false)
  assert.ok(r.notes.some((n) => n.text.includes('v0')))
})

test('Stripe: secret= and payload= debug hints are read', async () => {
  const tail = vec.secret.slice(-4)
  const sha = createHash('sha256').update(vec.body).digest('hex').slice(-8)
  const header = `${vec.header},secret=whsec_****${tail},destination=we_123,payload=${sha}`
  const ok = await checkSignature({ gateway: 'stripe', header, body: vec.body, secrets: [vec.secret], now: at })
  assert.equal(ok.valid, true)
  assert.equal(ok.bodyHashMatches, true)
  const bad = await checkSignature({ gateway: 'stripe', header, body: vec.body + ' ', secrets: ['whsec_wrong'], now: at })
  assert.equal(bad.bodyHashMatches, false)
  assert.ok(bad.notes.some((n) => n.text.includes(`ending in ${tail}`) && n.text.includes('we_123')))
})

test('Stripe: API key pasted as secret is flagged', async () => {
  const r = await checkSignature({ gateway: 'stripe', header: vec.header, body: vec.body, secrets: ['sk_test_123'], now: at })
  assert.ok(r.notes.some((n) => n.text.includes('API key')))
})

// Reference signatures computed with node:crypto, following each gateway's docs.
const h = (algo, key, msg, enc = 'hex') => createHmac(algo, key).update(msg).digest(enc)
const body = '{"id":"1","event":"test"}'

test('Paddle: ts:body, HMAC-SHA256 hex, 5 second tolerance', async () => {
  const t = 1800000000
  const header = `ts=${t};h1=${h('sha256', 'pdl_ntfset_k', `${t}:${body}`)}`
  assert.equal((await checkSignature({ gateway: 'paddle', header, body, secrets: ['pdl_ntfset_k'], now: t + 2 })).valid, true)
  assert.equal((await checkSignature({ gateway: 'paddle', header, body, secrets: ['pdl_ntfset_k'], now: t + 60 })).tooOld, true)
})

test('Lemon Squeezy and Razorpay: HMAC-SHA256 hex of body', async () => {
  for (const gateway of ['lemonsqueezy', 'razorpay']) {
    const r = await checkSignature({ gateway, header: h('sha256', 's3cret', body), body, secrets: ['s3cret'] })
    assert.equal(r.valid, true, gateway)
  }
})

test('Shopify: HMAC-SHA256 base64 of body', async () => {
  const r = await checkSignature({ gateway: 'shopify', header: h('sha256', 'shpss_x', body, 'base64'), body, secrets: ['shpss_x'] })
  assert.equal(r.valid, true)
})

test('Square: official docs example, and trailing slash fix', async () => {
  const doc = { header: '2kRE5qRU2tR+tBGlDwMEw2avJ7QM4ikPYD/PJ3bd9Og=', body: '{"hello":"world"}', secrets: ['asdf1234'] }
  assert.equal((await checkSignature({ gateway: 'square', ...doc, url: 'https://example.com/webhook' })).valid, true)
  const r = await checkSignature({ gateway: 'square', ...doc, url: 'https://example.com/webhook/' })
  assert.equal(r.valid, false)
  assert.ok(r.fix.why.includes('https://example.com/webhook'))
})

test('Paystack: new header and legacy header', async () => {
  const t = 1800000000
  const header = `t=${t},v1=whk_abc:${h('sha512', 'whsec_p', `${t}.${body}`)}`
  assert.equal((await checkSignature({ gateway: 'paystack', header, body, secrets: ['whsec_p'], now: t })).valid, true)
  assert.equal((await checkSignature({ gateway: 'paystack', header: h('sha512', 'sk_test_p', body), body, secrets: ['sk_test_p'] })).valid, true)
})

test('signRequest round trips for every gateway', async () => {
  for (const gateway of ['stripe', 'paddle', 'lemonsqueezy', 'razorpay', 'shopify', 'square', 'paystack']) {
    const sig = await signRequest({ gateway, body, secret: 'k', url: 'https://a.test/h' })
    const r = await checkSignature({ gateway, header: sig.value, body, secrets: ['k'], url: 'https://a.test/h' })
    assert.equal(r.valid, true, gateway)
  }
})

test('detectGateway and helpers', () => {
  assert.equal(detectGateway('t=1,v1=ab'), 'stripe')
  assert.equal(detectGateway('ts=1;h1=ab'), 'paddle')
  assert.equal(detectGateway('t=1,v1=whk_a:ab'), 'paystack')
  assert.equal(detectGateway('X-Shopify-Hmac-Sha256: abc='), 'shopify')
  assert.equal(cleanHeader('Stripe-Signature: t=1,v1=a'), 't=1,v1=a')
  assert.ok(curlCommand({ url: 'http://localhost/x', header: { name: 'X', value: 'y' }, body: "it's" }).includes(`'it'\\''s'`))
})

test('PayPal: CRC32 and signed message string', async () => {
  const { crc32, paypalMessage } = await import('../lib/webhookSig.js')
  assert.equal(crc32('123456789'), 3421780262)
  assert.equal(paypalMessage({ transmissionId: 'a1', transmissionTime: '2026-12-07T00:00:00Z', webhookId: 'WH-1', body: '123456789' }), 'a1|2026-12-07T00:00:00Z|WH-1|3421780262')
})
