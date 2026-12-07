import { CREDENTIAL, SAME_AS } from '@/lib/jsonld'
import { withSocial } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/Motion'
import JsonLd from '@/components/JsonLd'
import { DETAILED } from '@/lib/stripeErrors'
import { SITE } from '@/lib/site'
import { breadcrumbLd } from '@/lib/jsonld'

export function generateStaticParams() {
  return DETAILED.map((d) => ({ code: d.code }))
}

export async function generateMetadata({ params }) {
  const { code } = await params
  const d = DETAILED.find((x) => x.code === code)
  if (!d) return {}
  return withSocial({
    title: { absolute: d.metaTitle || (d.title.length <= 60 ? d.title : `Stripe ${d.code}: meaning, retry and fix`) },
    description: d.metaDescription || [`Stripe ${d.code}: ${d.meaning} Why it happens, whether to retry, and the fix in your code.`, `Stripe ${d.code}: ${d.meaning} What to do and whether to retry.`, `Stripe ${d.code}: ${d.meaning}`].find((t) => t.length <= 158),
    alternates: { canonical: `/stripe-errors/${d.code}/` },
  })
}

export default async function DeclinePage({ params }) {
  const { code } = await params
  const d = DETAILED.find((x) => x.code === code)
  if (!d) notFound()
  const at = DETAILED.findIndex((x) => x.code === code)
  const others = [1, 2, 3, 4, 5, 6].map((n) => DETAILED[(at + n) % DETAILED.length])
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `__SITE__/stripe-errors/${d.code}/#article`,
        name: d.title,
        headline: d.title,
        url: `__SITE__/stripe-errors/${d.code}/`,
        author: { '@type': 'Person', '@id': '__SITE__/#person', name: 'Hanzalah Seikhai', url: '__SITE__/', hasCredential: CREDENTIAL, sameAs: SAME_AS },
        about: ['Stripe', d.code],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: `What does the Stripe ${d.code} decline mean?`, acceptedAnswer: { '@type': 'Answer', text: d.meaning } },
          { '@type': 'Question', name: `Should I retry after ${d.code}?`, acceptedAnswer: { '@type': 'Answer', text: d.retry + '.' } },
          ...(d.faq || []).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        ],
      },
    ],
  }
  return (
    <div className="wrap">
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbLd([
        { name: 'Home', url: '__SITE__/' },
        { name: 'Stripe decline codes', url: '__SITE__/stripe-errors/' },
        { name: d.code, url: `__SITE__/stripe-errors/${d.code}/` },
      ])} />
      <article className="post">
        <Reveal as="p" className="kicker" y={10}>Stripe decline code · By Hanzalah Seikhai, Stripe developer</Reveal>
        <Reveal as="h1" y={22} delay={0.05}>{d.title}</Reveal>
        {d.answer && <p><strong>{d.answer}</strong></p>}
        <p><code>{d.code}</code> means: {d.meaning}</p>
        <p><b>Retry?</b> {d.retry}.</p>
        <h2>Why it happens</h2>
        <ul>{d.why.map((w) => <li key={w}>{w}</li>)}</ul>
        <h2>What to do</h2>
        <ul>{d.fix.map((w) => <li key={w}>{w}</li>)}</ul>
        {d.compare && (
          <>
            <h2>{d.code} compared with similar codes</h2>
            <div className="tablewrap">
              <table>
                <thead><tr><th>Code</th><th>What Stripe says it means</th><th>Next step</th></tr></thead>
                <tbody>{d.compare.map(([c, m, n]) => <tr key={c}><td><code>{c}</code></td><td>{m}</td><td>{n}</td></tr>)}</tbody>
              </table>
            </div>
          </>
        )}
        <h2>Where to find the code</h2>
        <p>In the Stripe Dashboard, open the failed payment and read the decline reason. In code, the error from the API has <code>decline_code</code> next to <code>code: card_declined</code>. Some errors also carry an <code>advice_code</code> that says whether a retry can work.</p>
        {d.faq && (
          <>
            <h2>Questions about {d.code}</h2>
            {d.faq.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
          </>
        )}
        {d.sources && <p className="kicker">Source: {d.sources.map((x) => <a key={x.url} href={x.url} rel="noopener">{x.label}</a>)}</p>}
        <hr />
        <p>If declines like this are hurting your conversions, I find the cause in your integration and fix it as a fixed-price job. See how I work as a <a href="/stripe-developer/">Stripe developer for hire</a> and the full list of <a href="/services/">payment services</a>. If your app is in Laravel, see <a href="/stripe-developer/laravel/">Stripe Laravel integration</a>. Hire me on <a href={SITE.upwork}>Upwork</a> or <a href="/#contact">send the error</a>. All codes are on the <a href="/stripe-errors/">Stripe decline codes</a> page.</p>
        <h2>Related decline codes</h2>
        <ul>{others.map((o) => <li key={o.code}><a href={`/stripe-errors/${o.code}/`}>{o.code}</a></li>)}</ul>
      </article>
    </div>
  )
}
