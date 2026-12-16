// Server side of the SEO landings (lib/landings.ts): which products go on each page.
import 'server-only'
import { cache } from 'react'

import type { CardProduct } from '@/components/shop'
import { payload, toCards } from '@/lib/catalog'
import type { Lang } from '@/lib/i18n'
import { LANDINGS, landingMatches, type Landing } from '@/lib/landings'
import type { Product } from '@/payload-types'

const products = cache(async (lang: Lang): Promise<Product[]> => {
  const res = await (await payload()).find({
    collection: 'products', locale: lang, depth: 1, limit: 500, pagination: false, sort: 'createdAt',
    where: { 'category.slug': { not_equals: 'sertifikatlar' } },
  })
  return res.docs.filter((p) => Array.isArray(p.variants) && p.variants.length > 0)
})

/** In-stock first, then catalog order. */
const rank = (p: Product) => (p.variants.some((v) => (v.stock ?? 0) > 0) ? 0 : 1)

export async function landingCards(l: Landing, lang: Lang, limit = 24): Promise<CardProduct[]> {
  const list = (await products(lang)).filter((p) => landingMatches(l, p))
  return toCards([...list].sort((a, b) => rank(a) - rank(b)).slice(0, limit), lang)
}

/** How many products each landing has (hubs, sitemap: an empty landing is noindex and left out). */
export const landingCounts = cache(async (lang: Lang = 'uz'): Promise<Record<string, number>> => {
  const all = await products(lang)
  return Object.fromEntries(LANDINGS.map((l) => [`${l.kind}/${l.slug}`, all.filter((p) => landingMatches(l, p)).length]))
})
