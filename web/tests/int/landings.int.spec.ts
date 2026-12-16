// SEO landings (lib/landings.ts): content limits, links and which products land on each page.
import { describe, expect, it } from 'vitest'

import { CONCERN_PAGE, findLanding, KIND_INFO, LANDINGS, landingMatches, landingPath, productText } from '@/lib/landings'

const LANGS = ['uz', 'ru'] as const
const SUFFIX = ' — Yeppo'.length

describe('SEO landings: content', () => {
  it('unique paths', () => {
    const paths = LANDINGS.map(landingPath)
    expect(new Set(paths).size).toBe(paths.length)
  })

  it.each(LANDINGS.map((l) => [landingPath(l), l] as const))('%s: both languages, titles and descriptions fit the search snippet', (_p, l) => {
    for (const lang of LANGS) {
      expect(l.title[lang].length + SUFFIX, `${lang} title`).toBeLessThanOrEqual(60)
      expect(l.description[lang].length, `${lang} description`).toBeGreaterThanOrEqual(100)
      expect(l.description[lang].length, `${lang} description`).toBeLessThanOrEqual(160)
      expect(l.h1[lang]).toBeTruthy()
      expect(l.body[lang].length).toBeGreaterThanOrEqual(2)
      for (const f of l.faq) expect(f.q[lang] && f.a[lang]).toBeTruthy()
      for (const s of l.steps) expect(s.t[lang] && s.d[lang]).toBeTruthy()
    }
    expect(l.faq.length).toBeGreaterThanOrEqual(3)
    expect(l.steps).toHaveLength(3)
    expect(l.match.concern || l.match.skin || l.match.text).toBeTruthy()
  })

  it('hub titles and descriptions fit too', () => {
    for (const k of Object.values(KIND_INFO)) for (const lang of LANGS) {
      expect(k.title[lang].length + SUFFIX).toBeLessThanOrEqual(60)
      expect(k.description[lang].length).toBeLessThanOrEqual(160)
    }
  })

  it('related links and concern tabs point to existing landings', () => {
    const paths = new Set(LANDINGS.map((l) => `${l.kind}/${l.slug}`))
    for (const l of LANDINGS) for (const r of l.related) expect(paths, `${landingPath(l)} -> ${r}`).toContain(r)
    for (const p of Object.values(CONCERN_PAGE)) expect(paths).toContain(p.slice(1))
  })

  it('no medical promises in the copy', () => {
    const text = JSON.stringify(LANDINGS)
    expect(text).not.toMatch(/davolaydi|лечит|вылечи|100\s*%|kafolatlangan natija|гарантированн/i)
  })
})

describe('SEO landings: products', () => {
  const lexical = (s: string) => ({ root: { children: [{ type: 'paragraph', children: [{ type: 'text', text: s }] }] } })

  it('reads the ingredients rich text and the short lines', () => {
    expect(productText({ name: 'Bean Essence', need: 'Namlik', ingredients: lexical('Water, Niacinamide, Glycerin') })).toContain('Niacinamide')
  })

  it('ingredient pages match by name or INCI list', () => {
    const nia = findLanding('tarkib', 'niatsinamid')!
    expect(landingMatches(nia, { name: 'Niacinamide 10 Serum' })).toBe(true)
    expect(landingMatches(nia, { name: 'Toner', ingredients: lexical('Aqua, Niacinamide') })).toBe(true)
    expect(landingMatches(nia, { name: 'Madagascar Centella Ampoule' })).toBe(false)
    expect(landingMatches(findLanding('tarkib', 'sentella')!, { name: 'Madagascar Centella Ampoule' })).toBe(true)
    expect(landingMatches(findLanding('tarkib', 'salyangoz-mutsini')!, { name: 'Black Snail Restore Serum' })).toBe(true)
    expect(landingMatches(findLanding('tarkib', 'guruch')!, { name: 'Glow Serum', ingredients: lexical('Oryza Sativa (Rice) Bran Water') })).toBe(true)
    expect(landingMatches(findLanding('tarkib', 'guruch')!, { name: 'Licorice Serum' })).toBe(false) // "rice" inside a word
  })

  it('concern and skin pages use the catalog tags', () => {
    expect(landingMatches(findLanding('muammo', 'husnbuzar')!, { name: 'x', concerns: ['acne'] })).toBe(true)
    expect(landingMatches(findLanding('muammo', 'husnbuzar')!, { name: 'x', concerns: ['pores'] })).toBe(false)
    const dry = findLanding('teri-turi', 'quruq')!
    expect(landingMatches(dry, { name: 'x', skin: ['dry'] })).toBe(true)
    expect(landingMatches(dry, { name: 'x', concerns: ['dryness'] })).toBe(true)
    expect(landingMatches(dry, { name: 'x', skin: ['oily'] })).toBe(false)
  })
})
