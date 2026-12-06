import { Reveal } from '@/components/Motion'

export const metadata = { title: 'Page not found', alternates: { canonical: null }, robots: { index: false } }

export default function NotFound() {
  return (
    <div className="wrap doc pageglue">
      <Reveal as="h1" y={24}>This page does not exist</Reveal>
      <Reveal as="p" className="lead" delay={0.08}>The link may be old. The home page has my work, services and client videos.</Reveal>
      <Reveal className="cta"><a className="btn primary big" href="/">Go to the home page</a></Reveal>
    </div>
  )
}
