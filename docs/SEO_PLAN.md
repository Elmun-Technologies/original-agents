# Yeppo — SEO reja va sahifalar xaritasi

Sana: 2026-12-16. **Real raqamlar (Google Keyword Planner, Oʻzbekiston):** [seo/keyword-planner-2026-12.md](seo/keyword-planner-2026-12.md). Oldingi taxminiy tadqiqot: [seo/keywords-2026-12-16.md](seo/keywords-2026-12-16.md).

## Asosiy qaror

Yeppo organik qidiruv orqali oʻsadi. Raqobat holati (2026-12-16 qidiruv natijalari, Google; aniq Google.uz/Yandex natijasi emas):
- Tijoriy soʻrovlarning deyarli hammasida **Uzum Market** sotuvchi sahifalari. Ularda muammo yoki tarkib boʻyicha indekslanadigan sahifa yoʻq (faqat filtrlar).
- Mustaqil doʻkonlardan asosiysi **bloombeauty.uz**: katalog, brend, mahsulot bor; muammo/tarkib sahifalari va blog yoʻq.
- Oʻzbek tilidagi maslahat kontenti kam va eskirgan (kun.uz 2018, daryo.uz 2020–21).

Boʻsh joy: **muammo, teri turi va ingredient boʻyicha sahifalar + oʻzbekcha qoʻllanmalar**. Shu yerdan boshlaymiz.

> Quyidagi High/Med/Low baholar Keyword Planner raqamlari bilan yangilandi (yuqoridagi havola). Asosiy farq: Google'da qidiruvning ~75% ruscha, brend va tarkib soʻzlari eng katta. Domen ochilgach Search Console va Yandex Wordstat (bepul, login kerak) bilan tekshiriladi.

## Qurilgan sahifalar (PR: SEO landings)

Matn kodda: `web/src/lib/landings.ts` (uz + ru). Mahsulotlar katalogdan avtomatik olinadi. Mahsuloti yoʻq sahifa `noindex` va sitemap’da yoʻq — katalog toʻlgach oʻzi ochiladi.

| URL | Asosiy soʻrov (uz / ru) | Mahsulot tanlovi |
|---|---|---|
| `/muammo` | — (hub) | — |
| `/muammo/husnbuzar` | husnbuzarga qarshi krem / крем от прыщей | `concerns = acne` |
| `/muammo/husnbuzar-izlari` | husnbuzar izlari / постакне (480) | `concerns = pigment` yoki niatsinamid |
| `/muammo/kengaygan-poralar` | qora nuqtalar, poralar / сужение пор | `concerns = pores` |
| `/muammo/pigment-doglar` | dogʻ, sepkil ketkazish / от пигментации | `concerns = pigment` |
| `/muammo/ajinlar` | ajinga qarshi krem / крем от морщин | `concerns = wrinkles` |
| `/muammo/xira-teri` | xira teri / для сияния кожи | `concerns = dull` |
| `/teri-turi` | — (hub) | — |
| `/teri-turi/quruq` | quruq teri uchun krem / для сухой кожи | `skin = dry` yoki `concerns = dryness` |
| `/teri-turi/yogli` | yogʻli teri uchun / для жирной кожи | `skin = oily` |
| `/teri-turi/aralash` | aralash teri / комбинированная кожа | `skin = combo` |
| `/teri-turi/sezgir` | sezgir teri / для чувствительной кожи | `skin = sens` |
| `/tarkib` | — (hub, «Ingredientlar lugʻati») | — |
| `/tarkib/niatsinamid` | niatsinamid / ниацинамид | nom/tarkibda *niacinamide* |
| `/tarkib/sentella` | centella, cica / центелла | *centella, cica, madecassoside* |
| `/tarkib/salyangoz-mutsini` | ulitka, salyangoz / муцин улитки | *snail* |
| `/tarkib/gialuron-kislotasi` | gialuron / гиалуроновая кислота | *hyaluronic* |
| `/tarkib/retinol` | retinol / ретинол | *retinol, retinal* |
| `/tarkib/guruch` | guruchli toner / рисовый тонер | *rice, oryza* |

Har sahifada: H1, 2 abzats izoh, «3 qadam», mahsulotlar, «ehtiyot boʻling», FAQ (FAQPage sxema), breadcrumb sxema, mahsulotlar roʻyxati (ItemList), «Yana koʻring» ichki havolalari. Qoʻshimcha: footer «Bilim» ustuni, katalogdagi «Nima bezovta qilyapti?» tablariga «Batafsil» havolasi, sitemap, llms.txt, bosh sahifa sarlavhasi «Original koreys kosmetikasi Toshkentda».

**Muhim:** tarkib sahifalari mahsulotning `ingredients` maydoniga qaraydi. Haqiqiy mahsulot kiritishda **Tarkib (INCI)** ni toʻliq yozing — shunda mahsulot oʻzi tegishli sahifaga tushadi.

## Keyingi bosqichlar (navbat bilan)

1. **Domen ochilgach (1-hafta):** Search Console + Yandex Vebmaster, sitemap, IndexNow (Admin → Integratsiyalar). Brend sahifalariga noyob matn: Beauty of Joseon, COSRX, SKIN1004, Anua, Medicube.
2. **Jurnal (oyiga 4–6 maqola, oʻzbekcha birinchi):** originalni ajratish, koreyscha parvarish bosqichlari, SPF tanlash, niatsinamid nima, husnbuzardan qutulish, dogʻlar, teri turini aniqlash, retinolni boshlash, toner/tonik/essensiya, 2026 top mahsulotlar. Har maqola tegishli landingga havola beradi.
3. **Yangi kategoriya:** koʻz osti patchlari (`/katalog/koz-osti-patchlari`) — talab bor, katalogda yoʻq.
4. **Bitta yetkazish sahifasi** viloyatlar roʻyxati bilan (har shahar uchun alohida sahifa emas — «doorway» xavfi).
5. **Search Console maʼlumoti kelgach (4–6 hafta):** taassurot bor, lekin klik kam sahifalarning title/description’ini yangilash; yangi muammo/tarkib sahifalari (BHA/AHA, vitamin C, heartleaf, xira teri → glass skin).


## Keyword Planner'dan keyin (2026-12-16)

- `/tarkib/salitsil-kislotasi` qoʻshildi (салициловая кислота 3,600/oy).
- Brend va kategoriya sahifalarining title'lari real soʻrovlarga moslandi: `web/src/lib/search-titles.ts`.
- Keyingi qadam: Yandex Wordstat, domen ochilgach Search Console.
