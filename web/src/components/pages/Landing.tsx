// SEO landings (/muammo, /teri-turi, /tarkib): one template in the style of the "Kim uchun" page (Segment.tsx).
import Link from 'next/link'

import { Icon } from '@/components/icons'
import { ProductCard } from '@/components/ProductCard'
import type { CardProduct } from '@/components/shop'
import { href, t, tn, type Lang } from '@/lib/i18n'
import { KIND_INFO, LANDINGS, landingPath, landingsOf, type Landing, type LandingKind } from '@/lib/landings'

const crumb = { color: '#6B5F59' }
const KINDS = Object.keys(KIND_INFO) as LandingKind[]

function KindSwitch({ lang, kind }: { lang: Lang; kind?: LandingKind }) {
  return (
    <div className="hs" style={{ marginTop: '12px' }}>
      {KINDS.map((k) => (
        <Link key={k} href={href(lang, `/${k}`)} aria-current={k === kind ? 'page' : undefined} className={k === kind ? 'pill dark' : 'pill ghost'} style={{ flex: 'none' }}>{KIND_INFO[k].tab[lang]}</Link>
      ))}
    </div>
  )
}

export function LandingPage({ lang, l, cards }: { lang: Lang; l: Landing; cards: CardProduct[] }) {
  const tr = (s: string) => t(lang, s)
  const L = (p: string) => href(lang, p)
  const info = KIND_INFO[l.kind]
  const related = l.related.map((r) => LANDINGS.find((x) => `${x.kind}/${x.slug}` === r)).filter((x): x is Landing => !!x)
  return (
    <div className="wrap" style={{ marginTop: '16px' }}>
      <nav aria-label={tr('Yoʻl')} className="muted" style={{ fontSize: '13px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <Link href={L('/')} style={crumb}>{tr('Bosh sahifa')}</Link><span>/</span>
        <Link href={L(`/${l.kind}`)} style={crumb}>{info.tab[lang]}</Link><span>/</span>
        <span style={{ color: '#2A211E' }}>{l.tag[lang]}</span>
      </nav>
      <div role="list" className="hs" style={{ marginTop: '12px' }}>
        {landingsOf(l.kind).map((x) => (
          <Link key={x.slug} role="listitem" href={L(landingPath(x))} aria-current={x.slug === l.slug ? 'page' : undefined} className={x.slug === l.slug ? 'pill dark' : 'pill ghost'} style={{ minHeight: '52px', flex: 'none', paddingLeft: '6px', gap: '10px' }}>
            <img src={x.img} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', objectPosition: x.pos }} />{x.tag[lang]}
          </Link>
        ))}
      </div>

      <section className="card" style={{ marginTop: '14px', minHeight: '340px', display: 'flex', flexWrap: 'wrap', background: '#F2D6D0' }} aria-labelledby="ln-h">
        <div className="pad-m" style={{ flex: '1 1 520px', padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '14px' }}>
          <span className="chip" style={{ alignSelf: 'flex-start', background: '#FBFAF7' }}>{info.tab[lang]}</span>
          <h1 id="ln-h" className="h h1" style={{ fontSize: '46px', lineHeight: 1.05 }}>{l.h1[lang]}</h1>
          <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: '#4A3F3A', maxWidth: '560px' }}>{l.say[lang]}</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
            {cards.length > 0 && <a href="#mahsulotlar" className="pill dark">{tr('Mahsulotlarni koʻrish')}</a>}
            <Link href={L('/maslahatchi')} className="pill">{tr('Maslahat soʻrash')}</Link>
          </div>
        </div>
        <div style={{ flex: '1 1 420px', minHeight: '340px', position: 'relative' }}><img fetchPriority="high" decoding="async" className="ph" src={l.img} alt="" style={{ position: 'absolute', inset: 0, objectPosition: l.pos }} /></div>
      </section>

      <section style={{ marginTop: '16px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div className="card pad-m" style={{ flex: '3 1 480px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2 className="h" style={{ fontSize: '26px' }}>{tr('Nima bilish kerak')}</h2>
          {l.body[lang].map((p) => <p key={p.slice(0, 24)} style={{ margin: 0, lineHeight: 1.65, fontSize: '15px', color: '#4A3F3A' }}>{p}</p>)}
        </div>
        <div className="card pad-m" style={{ flex: '2 1 340px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h2 className="h" style={{ fontSize: '26px', marginBottom: '8px' }}>{tr('Qanday qoʻllash: 3 qadam')}</h2>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {l.steps.map((s, i) => (
              <li key={s.t.uz} style={{ display: 'flex', gap: '14px', padding: '12px 0', borderTop: i ? '1px solid #EFE9E3' : 'none' }}>
                <span className="num" style={{ flex: 'none', width: '32px', height: '32px', borderRadius: '50%', background: '#F2D6D0', display: 'grid', placeItems: 'center', fontSize: '14px' }}>{i + 1}</span>
                <span><b style={{ fontWeight: 600, fontSize: '15px' }}>{s.t[lang]}</b><span className="muted" style={{ display: 'block', marginTop: '4px', lineHeight: 1.5, fontSize: '14px' }}>{s.d[lang]}</span></span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="mahsulotlar" style={{ marginTop: '32px', scrollMarginTop: '80px' }} aria-labelledby="ln-g">
        <div className="sec-h">
          <h2 id="ln-g" className="h h2" style={{ fontSize: '34px' }}>{tr('Mos mahsulotlar')} {cards.length > 0 && <span className="muted" style={{ font: '500 16px Inter, sans-serif', letterSpacing: 0 }}>{tn(lang, '[N] ta mahsulot', cards.length)}</span>}</h2>
          <Link href={L('/yuz-parvarishi')} className="pill line">{tr('Katalogni ochish')} <Icon name="right" size={16} /></Link>
        </div>
        {cards.length > 0
          ? <div className="pgrid">{cards.map((p) => <ProductCard key={p.slug} p={p} lang={lang} />)}</div>
          : <p className="muted" style={{ margin: 0 }}>{tr('Bu yoʻnalish uchun mahsulotlar tez orada qoʻshiladi.')}</p>}
      </section>

      <section style={{ marginTop: '32px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {l.avoid.length > 0 && (
          <div className="card pad-m" style={{ flex: '1 1 420px', padding: '28px', background: '#2A211E', color: '#FBFAF7', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2 className="h" style={{ fontSize: '24px' }}>{tr('Bir narsadan ehtiyot boʻling')}</h2>
            {l.avoid.map((a) => <span key={a.uz} style={{ display: 'flex', gap: '10px', lineHeight: 1.55, fontSize: '15px', color: '#E9E1DC' }}><span style={{ color: '#F2D6D0' }}>—</span>{a[lang]}</span>)}
            <span style={{ fontSize: '12px', color: '#B9ADA6', marginTop: 'auto' }}>{tr('Bu umumiy maslahat. Muammo kuchli boʻlsa — dermatologga murojaat qiling.')}</span>
          </div>
        )}
        <div className="card pad-m" style={{ flex: '1 1 420px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h2 className="h" style={{ fontSize: '24px', marginBottom: '8px' }}>{tr('Koʻp soʻrashadi')}</h2>
          {l.faq.map((f) => <div key={f.q.uz} style={{ padding: '12px 0', borderTop: '1px solid #EFE9E3' }}><h3 style={{ margin: 0, fontWeight: 600, fontSize: '15px' }}>{f.q[lang]}</h3><p className="muted" style={{ margin: '6px 0 0', lineHeight: 1.55, fontSize: '14px' }}>{f.a[lang]}</p></div>)}
        </div>
      </section>

      {related.length > 0 && (
        <section style={{ marginTop: '32px' }} aria-labelledby="ln-r">
          <h2 id="ln-r" className="h" style={{ fontSize: '26px' }}>{tr('Yana koʻring')}</h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
            {related.map((x) => (
              <Link key={landingPath(x)} href={L(landingPath(x))} className="pill ghost" style={{ minHeight: '52px', paddingLeft: '6px', gap: '10px' }}>
                <img loading="lazy" src={x.img} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', objectPosition: x.pos }} />{x.tag[lang]}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export function LandingHub({ lang, kind, counts }: { lang: Lang; kind: LandingKind; counts: Record<string, number> }) {
  const tr = (s: string) => t(lang, s)
  const L = (p: string) => href(lang, p)
  const info = KIND_INFO[kind]
  return (
    <div className="wrap" style={{ marginTop: '16px' }}>
      <nav aria-label={tr('Yoʻl')} className="muted" style={{ fontSize: '13px', display: 'flex', gap: '8px' }}>
        <Link href={L('/')} style={crumb}>{tr('Bosh sahifa')}</Link><span>/</span><span style={{ color: '#2A211E' }}>{info.tab[lang]}</span>
      </nav>
      <KindSwitch lang={lang} kind={kind} />
      <section className="card" style={{ marginTop: '14px', minHeight: '280px', display: 'flex', flexWrap: 'wrap', background: '#F2D6D0' }} aria-labelledby="hub-h">
        <div className="pad-m" style={{ flex: '1 1 520px', padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '14px' }}>
          <h1 id="hub-h" className="h h1" style={{ fontSize: '44px', lineHeight: 1.05 }}>{info.h1[lang]}</h1>
          <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: '#4A3F3A', maxWidth: '560px' }}>{info.say[lang]}</p>
        </div>
        <div style={{ flex: '1 1 380px', minHeight: '280px', position: 'relative' }}><img fetchPriority="high" decoding="async" className="ph" src={info.img} alt="" style={{ position: 'absolute', inset: 0, objectPosition: '50% 35%' }} /></div>
      </section>
      <ul style={{ listStyle: 'none', margin: '16px 0 0', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
        {landingsOf(kind).map((x) => (
          <li key={x.slug}>
            <Link href={L(landingPath(x))} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', textDecoration: 'none', overflow: 'hidden' }}>
              <span className="zoom" style={{ display: 'block', aspectRatio: '4/3', position: 'relative', overflow: 'hidden' }}><img loading="lazy" decoding="async" className="ph" src={x.img} alt="" style={{ objectPosition: x.pos }} /></span>
              <span style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                <h2 className="h" style={{ fontSize: '22px' }}>{x.tag[lang]}</h2>
                <span className="muted" style={{ fontSize: '14px', lineHeight: 1.5 }}>{x.say[lang]}</span>
                <span style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                  <span className="muted">{counts[`${x.kind}/${x.slug}`] ? tn(lang, '[N] ta mahsulot', counts[`${x.kind}/${x.slug}`]) : ''}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>{tr('Batafsil')} <Icon name="right" size={16} /></span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
