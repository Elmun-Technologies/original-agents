// Page + metadata for the SEO landings; each route file under app/(frontend)/[lang]/{muammo,teri-turi,tarkib} re-exports these.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { LandingHub, LandingPage } from '@/components/pages/Landing'
import { isLang, t, type Lang } from '@/lib/i18n'
import { landingCards, landingCounts } from '@/lib/landing-data'
import { findLanding, KIND_INFO, landingPath, landingsOf, type Landing, type LandingKind } from '@/lib/landings'
import { meta } from '@/lib/seo'
import { siteUrl } from '@/lib/site'

type HubProps = { params: Promise<{ lang: string }> }
type PageProps = { params: Promise<{ lang: string; slug: string }> }

const ldScript = (ld: unknown[]) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />

function crumbs(lang: Lang, items: [string, string][]) {
  const site = siteUrl()
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site}/${lang}${path === '/' ? '' : path}` })) }
}

export function hubRoute(kind: LandingKind) {
  const info = KIND_INFO[kind]
  return {
    async generateMetadata({ params }: HubProps): Promise<Metadata> {
      const { lang } = await params
      return isLang(lang) ? meta(lang, `/${kind}`, { title: info.title[lang], description: info.description[lang], image: info.img }) : {}
    },
    async Page({ params }: HubProps) {
      const { lang } = await params
      if (!isLang(lang)) notFound()
      const counts = await landingCounts(lang)
      const site = siteUrl()
      const ld = [
        crumbs(lang, [[t(lang, 'Bosh sahifa'), '/'], [info.tab[lang], `/${kind}`]]),
        { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: landingsOf(kind).map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: l.h1[lang], url: `${site}/${lang}${landingPath(l)}` })) },
      ]
      return <><LandingHub lang={lang} kind={kind} counts={counts} />{ldScript(ld)}</>
    },
  }
}

export function landingRoute(kind: LandingKind) {
  const load = (slug: string): Landing | undefined => findLanding(kind, slug)
  return {
    async generateMetadata({ params }: PageProps): Promise<Metadata> {
      const { lang, slug } = await params
      const l = isLang(lang) ? load(slug) : undefined
      if (!l || !isLang(lang)) return {}
      const count = (await landingCounts(lang))[`${l.kind}/${l.slug}`] ?? 0
      // a landing with no products yet is thin content: keep it out of the index until the catalog fills it
      return meta(lang, landingPath(l), { title: l.title[lang], description: l.description[lang], image: l.img, ...(count === 0 ? { noindex: true, follow: true } : {}) })
    },
    async Page({ params }: PageProps) {
      const { lang, slug } = await params
      if (!isLang(lang)) notFound()
      const l = load(slug)
      if (!l) notFound()
      const cards = await landingCards(l, lang)
      const site = siteUrl()
      const ld = [
        crumbs(lang, [[t(lang, 'Bosh sahifa'), '/'], [KIND_INFO[kind].tab[lang], `/${kind}`], [l.tag[lang], landingPath(l)]]),
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: l.faq.map((f) => ({ '@type': 'Question', name: f.q[lang], acceptedAnswer: { '@type': 'Answer', text: f.a[lang] } })) },
        ...(cards.length ? [{ '@context': 'https://schema.org', '@type': 'ItemList', name: l.h1[lang], itemListElement: cards.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site}/${lang}/mahsulot/${c.slug}` })) }] : []),
      ]
      return <><LandingPage lang={lang} l={l} cards={cards} />{ldScript(ld)}</>
    },
  }
}
