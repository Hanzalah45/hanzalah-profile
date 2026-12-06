import { Reveal } from '@/components/Motion'

export const metadata = { title: 'Message sent', alternates: { canonical: null }, robots: { index: false, follow: false } }

export default function Thanks() {
  return (
    <div className="wrap doc pageglue">
      <Reveal as="h1" y={24}>Message sent</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>
        Thank you. I read every message myself and reply by email, usually within a few hours on working days.
      </Reveal>
      <Reveal className="cta"><a className="btn primary big" href="/">Back to the home page</a></Reveal>
    </div>
  )
}
