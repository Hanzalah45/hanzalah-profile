'use client'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { Reveal, SectionHead } from './Motion'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const MSG_STUCK = 'Your customer paid $49, but your app never recorded the payment, so the order stays pending and someone has to check Stripe by hand.'

function Connector({ n }) {
  return <div className="conn">{n > 0 && <i key={n} className="fly" />}</div>
}

// A small payment simulation: webhook missed -> order stuck -> fix -> order paid.
export default function Demo() {
  const root = useRef(null)
  const inView = useInView(root, { once: true, amount: 0.55 })
  const [log, setLog] = useState([
    { id: 1, t: '"Payment received"', code: 'missed', cls: 'f' },
    { id: 2, t: 'Your app did not accept it' },
  ])
  const [order, setOrder] = useState({ no: 1042, status: 'pending' })
  const [payState, setPayState] = useState(['charged', 'ok'])
  const [msg, setMsg] = useState(MSG_STUCK)
  const [c1, setC1] = useState(0)
  const [c2, setC2] = useState(0)
  const [busy, setBusy] = useState(false)
  const [fixVisible, setFixVisible] = useState(true)
  const [payVisible, setPayVisible] = useState(false)
  const [breakVisible, setBreakVisible] = useState(false)
  const [codeVisible, setCodeVisible] = useState(false)
  const [showCode, setShowCode] = useState(false)
  const broken = useRef(true)
  const touched = useRef(false)
  const lineId = useRef(10)

  const addLine = (t, code, cls) => setLog((l) => [...l, { id: lineId.current++, t, code, cls }].slice(-4))
  const fly = async (set) => { set((x) => x + 1); await wait(450) }
  const setOrderStatus = (status) => setOrder((o) => ({ ...o, status }))

  // Plays the "payment goes through, app misses it" intro once, when the demo scrolls into view.
  useEffect(() => {
    if (!inView) return
    let live = true
    ;(async () => {
      if (touched.current) return
      setBusy(true); setLog([]); setOrderStatus('waiting'); setPayState(['paying', 'pend'])
      await wait(500); if (!live || touched.current) return
      setPayState(['charged', 'ok']); await fly(setC1)
      addLine('"Payment received"', 'missed', 'f'); await wait(450)
      addLine('Your app did not accept it'); await wait(350)
      setOrderStatus('pending'); setBusy(false)
    })()
    return () => { live = false }
  }, [inView])

  const pay = async () => {
    if (busy) return
    touched.current = true; setBusy(true)
    setOrder((o) => ({ no: o.no + 1, status: 'pending' })); setPayState(['processing', 'pend']); setMsg('Charging the test card...')
    await wait(600); setPayState(['succeeded', 'ok']); await fly(setC1)
    if (broken.current) {
      addLine('"Payment received"', 'missed', 'f'); await wait(350); addLine('Your app did not accept it')
      setMsg('The customer was charged $49 and got nothing. The order stays pending until someone checks Stripe by hand. This is where refunds and support emails start.')
      setFixVisible(true)
    } else {
      addLine('"Payment received"', 'heard', 'ok'); await fly(setC2); setOrderStatus('paid'); await wait(350)
      addLine('Same message sent twice', 'ignored', 'ok')
      setMsg('Paid in Stripe and paid in your database. The duplicate delivery was ignored.')
    }
    setBusy(false)
  }

  const fix = async () => {
    if (busy) return
    touched.current = true; setBusy(true)
    setFixVisible(false); setCodeVisible(true); broken.current = false
    setMsg('Applying the fix and replaying the failed event...'); setLog([])
    await wait(350); addLine('Missed message replayed', 'received', 'ok')
    await wait(420); addLine('Checked it really came from Stripe', 'verified', 'ok')
    await wait(420); addLine('Order updated in your database', 'saved', 'ok')
    await fly(setC2); setOrderStatus('paid')
    setMsg(`Fixed. Order #${order.no} is marked paid with no manual check in Stripe, and the next payment will go straight through.`)
    setBreakVisible(true); setPayVisible(true); setBusy(false)
  }

  const breakIt = () => {
    touched.current = true
    broken.current = true; setBreakVisible(false); setShowCode(false); setCodeVisible(false)
    setMsg('Broken: your app can no longer hear Stripe. Now press Pay and watch the order.')
  }

  const paid = order.status === 'paid'
  return (
    <section id="demo" className="demo-sec">
      <div className="wrap">
      <SectionHead title="An order is stuck right now" text="The customer paid and your app never found out. Press the button and watch it get fixed." />
      <Reveal className="demo-wrap">
        <div className="demo" ref={root} data-in={inView ? "true" : "false"} aria-label="Payment simulation">
          <div className="demo-top"><span>What happens after a customer pays</span><span>Simulation</span></div>
          <div className="flow">
            <div className="node">
              <span className="k">Checkout</span>
              <span className="price">$49.00</span>
              <span className={`st ${payState[1]}`}>{payState[0]}</span>
              {payVisible && <button className="btn primary" type="button" onClick={pay} disabled={busy}>Pay $49 again (test)</button>}
            </div>
            <Connector n={c1} />
            <div className="node">
              <span className="k">Stripe tells your app</span>
              <div id="log" aria-live="polite">
                <AnimatePresence initial={false}>
                  {log.map((l) => (
                    <motion.div key={l.id} className="lr" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                      <span className={l.code ? undefined : 'muted'}>{l.t}</span>
                      {l.code && <span className={`st ${l.cls}`}>{l.code}</span>}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
            <Connector n={c2} />
            <div className="node">
              <span className="k">Order #{order.no}</span>
              <motion.span
                key={order.status}
                className={`big-st st ${paid ? 'ok' : 'pend'}`}
                initial={{ scale: 0.85, opacity: 0.4 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              >
                {order.status}
              </motion.span>
              <span className="muted" style={{ fontSize: '.84rem' }}>what your customer sees</span>
            </div>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={msg} className="demo-msg" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              {msg}
            </motion.p>
          </AnimatePresence>
          <AnimatePresence initial={false}>
            {showCode && (
              <motion.div id="diff" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={{ overflow: 'hidden' }}>
                <span className="r">- $payload = $request-&gt;all();</span>
                <span className="a">+ $payload = $request-&gt;getContent();   // raw body</span>
                <span className="a">+ STRIPE_WEBHOOK_SECRET = this endpoint&apos;s whsec_ secret</span>
                <span className="a">+ if (seen($event-&gt;id)) return ok();   // idempotency</span>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="demo-ctl">
            <span style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {fixVisible && <button className="btn primary" id="fixBtn" type="button" onClick={fix} disabled={busy}>Fix it</button>}
              {breakVisible && <button className="linkbtn2" type="button" onClick={breakIt}>Break it again</button>}
              {codeVisible && <button className="linkbtn" type="button" aria-expanded={showCode} onClick={() => setShowCode((s) => !s)}>{showCode ? 'Hide the code' : 'See the code'}</button>}
            </span>
            <small>No real payment is made</small>
          </div>
        </div>
      </Reveal>
      <Reveal as="p" className="after"><a href="#contact">Is this happening in your app? Tell me what you see &rarr;</a></Reveal>
      </div>
    </section>
  )
}
