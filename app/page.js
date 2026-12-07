import Hero from '@/components/Hero'
import Ticker from '@/components/Ticker'
import Statement from '@/components/Statement'
import Problems from '@/components/Problems'
import Demo from '@/components/Demo'
import Services from '@/components/Services'
import Stack from '@/components/Stack'
import Work from '@/components/Work'
import Process from '@/components/Process'
import Videos from '@/components/Videos'
import HireLinks from '@/components/HireLinks'
import Faq from '@/components/Faq'
import Contact from '@/components/Contact'
import JsonLd from '@/components/JsonLd'
import { homeLd } from '@/lib/jsonld'
import { TITLE, TICKER } from '@/lib/site'

export const metadata = { title: { absolute: TITLE } }

export default function Home() {
  return (
    <>
      <JsonLd data={homeLd} />
      <Hero />
      <Ticker items={TICKER} />
      <Statement />
      <Problems />
      <Demo />
      <Services />
      <Stack />
      <Work />
      <Process />
      <Videos />
      <HireLinks />
      <Faq />
      <Contact />
    </>
  )
}
