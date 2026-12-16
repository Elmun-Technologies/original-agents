import { describe, expect, it } from 'vitest'

import { brandTitle, CATEGORY_TITLES, categoryTitle } from '@/lib/search-titles'

describe('search titles', () => {
  it('category titles fit the <title> limit with the " — Yeppo" suffix', () => {
    for (const [slug, t] of Object.entries(CATEGORY_TITLES)) {
      for (const lang of ['uz', 'ru'] as const) expect(`${t[lang]} — Yeppo`.length, `${slug}/${lang}`).toBeLessThanOrEqual(60)
    }
  })
  it('unknown categories keep the CMS title', () => {
    expect(categoryTitle('toplamlar', 'uz', 'Toʻplamlar')).toBe('Toʻplamlar')
    expect(categoryTitle('niqoblar', 'uz', 'Niqoblar')).toMatch(/maska/)
  })
  it('brand titles carry the buying intent in both languages', () => {
    expect(brandTitle('Round Lab', 'uz')).toBe('Round Lab: original koreys kosmetikasi Toshkentda')
    expect(brandTitle('Beauty of Joseon', 'ru')).toBe('Beauty of Joseon — оригинал, купить в Ташкенте')
  })
})
