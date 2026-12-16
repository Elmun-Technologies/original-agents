// <title> wording for catalog and brand pages, taken from how people in Uzbekistan actually search
// (Google Keyword Planner, Dec 2025 – Nov 2026: docs/seo/keyword-planner-2026-12.md).
// Only the <title> changes; the visible names (menu, H1) stay as they are in the CMS.
// Titles are without the " — Yeppo" suffix and stay <= 52 chars (tests/int/search-titles).

type Txt = { uz: string; ru: string }

/** category slug -> search title. People search "maska", not "niqob"; "spf крем" (1,900/mo), "крем для лица", "сыворотка для лица". */
export const CATEGORY_TITLES: Record<string, Txt> = {
  krem: { uz: 'Yuz uchun kremlar: original koreys kremlari', ru: 'Крем для лица: корейские увлажняющие кремы' },
  niqoblar: { uz: 'Yuz uchun maska: koreys matoli va gil maskalar', ru: 'Маски для лица: корейские тканевые и глиняные' },
  spf: { uz: 'Quyoshdan himoya kremi SPF: koreys sanskrinlari', ru: 'SPF крем корейский: солнцезащитные кремы' },
  serum: { uz: 'Yuz uchun serum va ampulalar: Koreya, original', ru: 'Сыворотка для лица: корейские сыворотки' },
  toner: { uz: 'Yuz uchun toner: original koreys tonerlari', ru: 'Тонер для лица: корейские тонеры' },
  tozalash: { uz: 'Yuz yuvish uchun koʻpik va gidrofil moy', ru: 'Пенка для умывания и гидрофильное масло' },
}

export const categoryTitle = (slug: string, lang: 'uz' | 'ru', fallback: string) => CATEGORY_TITLES[slug]?.[lang] ?? fallback

/** Brand names are the biggest queries ("round lab", "anua", "medicube": 2,400/mo each) — add the buying intent. */
export const brandTitle = (name: string, lang: 'uz' | 'ru') =>
  lang === 'ru' ? `${name} — оригинал, купить в Ташкенте` : `${name}: original koreys kosmetikasi Toshkentda`
