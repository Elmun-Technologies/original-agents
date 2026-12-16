// SEO landing pages: skin concern (/muammo), skin type (/teri-turi) and ingredient (/tarkib).
// Content lives here (uz + ru) and is versioned with the code; the product grid is live, filtered from the catalog.
// Keyword map behind the slugs and titles: docs/SEO_PLAN.md. Rules: no medical promises ("davolaydi"/"лечит"),
// no invented numbers, a dermatologist line on concern pages. Titles <= 60 chars, descriptions <= 160 (tests/int/landings).

export type LandingKind = 'muammo' | 'teri-turi' | 'tarkib'

type Txt = { uz: string; ru: string }
type Faq = { q: Txt; a: Txt }

export type Landing = {
  kind: LandingKind
  slug: string
  /** what selects the products: a concern / skin value of the catalog, or text patterns for an ingredient */
  match: { concern?: string; skin?: string; text?: RegExp }
  img: string
  pos?: string
  tag: Txt // short name: tabs, chips, hub cards
  h1: Txt
  title: Txt // <title> without " — Yeppo"
  description: Txt
  say: Txt // one or two sentences under the H1
  body: { uz: string[]; ru: string[] } // the explanatory text (2 short paragraphs)
  steps: { t: Txt; d: Txt }[] // "how to use it" in 3 steps
  avoid: Txt[]
  faq: Faq[]
  related: string[] // "<kind>/<slug>"
}

export const KIND_INFO: Record<LandingKind, { tab: Txt; h1: Txt; title: Txt; description: Txt; say: Txt; img: string }> = {
  muammo: {
    tab: { uz: 'Muammo boʻyicha', ru: 'По проблеме' },
    h1: { uz: 'Teri muammosi boʻyicha koreys kosmetikasi', ru: 'Корейская косметика по проблеме кожи' },
    title: { uz: 'Teri muammosi boʻyicha koreys kosmetikasi', ru: 'Корейская косметика по проблемам кожи' },
    description: {
      uz: 'Husnbuzar, kengaygan poralar, pigment dogʻlar, ajinlar va xira rang uchun original koreys vositalari. Muammoni tanlang — mos parvarishni koʻrsatamiz.',
      ru: 'Оригинальные корейские средства от прыщей, расширенных пор, пигментации, морщин и тусклого цвета. Выберите проблему — покажем подходящий уход.',
    },
    say: { uz: 'Nima bezovta qilyapti? Muammoni tanlang — tarkib, qadamlar va mos mahsulotlar bir sahifada.', ru: 'Что беспокоит? Выберите проблему — состав, шаги и подходящие средства на одной странице.' },
    img: '/img/face-touch.jpg',
  },
  'teri-turi': {
    tab: { uz: 'Teri turi boʻyicha', ru: 'По типу кожи' },
    h1: { uz: 'Teri turingizga mos koreys kosmetikasi', ru: 'Корейская косметика по типу кожи' },
    title: { uz: 'Teri turi boʻyicha koreys kosmetikasi', ru: 'Корейская косметика по типу кожи' },
    description: {
      uz: 'Quruq, yogʻli, aralash va sezgir teri uchun original koreys krem, serum va tonerlar. Teri turingizni tanlang va mos parvarishni oling.',
      ru: 'Оригинальные корейские кремы, сыворотки и тонеры для сухой, жирной, комбинированной и чувствительной кожи. Выберите свой тип кожи.',
    },
    say: { uz: 'Bir krem hammaga mos kelmaydi. Teri turingizni tanlang — qolganini biz tanlab beramiz.', ru: 'Один крем подходит не всем. Выберите тип кожи — остальное подберём мы.' },
    img: '/img/face-soft.jpg',
  },
  tarkib: {
    tab: { uz: 'Tarkib boʻyicha', ru: 'По составу' },
    h1: { uz: 'Ingredientlar: koreys kosmetikasida nima ishlaydi', ru: 'Ингредиенты: что работает в корейской косметике' },
    title: { uz: 'Ingredientlar boʻyicha koreys kosmetikasi', ru: 'Корейская косметика по ингредиентам' },
    description: {
      uz: 'Niatsinamid, centella, salyangoz mutsini, gialuron kislotasi, retinol va guruch: har biri nima qiladi, kimga mos va qaysi mahsulotlarda bor.',
      ru: 'Ниацинамид, центелла, муцин улитки, гиалуроновая кислота, ретинол и рис: что делает каждый, кому подходит и в каких средствах есть.',
    },
    say: { uz: 'Ingredient nomini bilsangiz — mahsulot tanlash oson. Har birining qisqa izohi va mos mahsulotlar.', ru: 'Зная ингредиент, выбирать проще. Короткое объяснение по каждому и подходящие средства.' },
    img: '/img/dropper-hand.jpg',
  },
}

const DERM: Txt = { uz: 'Muammo kuchli yoki uzoq davom etsa, dermatologga koʻrining.', ru: 'Если проблема сильная или долго не проходит — покажитесь дерматологу.' }
const SPF_STEP: { t: Txt; d: Txt } = {
  t: { uz: 'Ertalab — SPF', ru: 'Утром — SPF' },
  d: { uz: 'Quyosh dogʻlarni toʻqlashtiradi va terini qaritadi. Har kuni, qishda ham SPF 30–50.', ru: 'Солнце усиливает пятна и старит кожу. Каждый день, даже зимой, SPF 30–50.' },
}

export const LANDINGS: Landing[] = [
  // ───────────── muammo ─────────────
  {
    kind: 'muammo', slug: 'husnbuzar', match: { concern: 'acne' }, img: '/img/centella-hand.jpg', pos: '50% 40%',
    tag: { uz: 'Husnbuzar', ru: 'Прыщи и акне' },
    h1: { uz: 'Husnbuzarga qarshi koreys kosmetikasi', ru: 'Корейская косметика от акне и прыщей' },
    title: { uz: 'Husnbuzarga qarshi original krem va serumlar', ru: 'Корейские средства от акне и прыщей' },
    description: {
      uz: 'Husnbuzar va qizarishga moyil teri uchun original koreys tonerlar, serumlar va kremlar: centella, BHA, choy daraxti. Toshkent va viloyatlarga yetkazamiz.',
      ru: 'Оригинальные корейские тонеры, сыворотки и кремы для кожи, склонной к прыщам: центелла, BHA, чайное дерево. Доставка по Ташкенту и регионам.',
    },
    say: { uz: 'Husnbuzarni kuchli vositalar bilan «quritish» shart emas. Avval terini tinchlantiramiz, keyin poralarni yumshoq tozalaymiz.', ru: 'Прыщи не нужно «сушить» агрессивными средствами. Сначала успокаиваем кожу, потом мягко очищаем поры.' },
    body: {
      uz: [
        'Husnbuzar koʻpincha ortiqcha yogʻ, bekilgan poralar va yalligʻlanishdan paydo boʻladi. Spirtli losonlar va qattiq skrablar terini quritadi — javoban teri yana koʻproq yogʻ ishlab chiqaradi. Koreys parvarishi boshqa yoʻldan boradi: yumshoq tozalash, tinchlantirish va yengil namlik.',
        'Tarkibga qarang: centella (cica) va choy daraxti qizarishni tinchlantiradi, BHA (salitsil kislotasi) poralar ichini tozalaydi, niatsinamid yogʻlanishni va dogʻ qoldigʻini kamaytirishga yordam beradi. Yangi vositani bittadan qoʻshing, natijani 4–6 hafta kuzating.',
      ],
      ru: [
        'Прыщи чаще всего появляются из-за лишнего себума, забитых пор и воспаления. Спиртовые лосьоны и жёсткие скрабы пересушивают кожу — в ответ она выделяет ещё больше жира. Корейский уход идёт другим путём: мягкое очищение, успокоение и лёгкое увлажнение.',
        'Смотрите на состав: центелла (cica) и чайное дерево успокаивают покраснения, BHA (салициловая кислота) очищает поры изнутри, ниацинамид помогает уменьшить жирность и следы постакне. Вводите новые средства по одному и оценивайте результат через 4–6 недель.',
      ],
    },
    steps: [
      { t: { uz: 'Yumshoq tozalash', ru: 'Мягкое очищение' }, d: { uz: 'Ertalab va kechqurun past pH li koʻpik yoki gel. Teri «gʻirchillamasin».', ru: 'Утром и вечером пенка или гель с низким pH. Кожа не должна «скрипеть».' } },
      { t: { uz: 'Tinchlantirish va poralar', ru: 'Успокоение и поры' }, d: { uz: 'Centella toner yoki serum har kuni, BHA toner haftasiga 2–3 marta kechqurun.', ru: 'Тонер или сыворотка с центеллой каждый день, BHA-тонер 2–3 раза в неделю вечером.' } },
      { t: { uz: 'Yengil krem va SPF', ru: 'Лёгкий крем и SPF' }, d: { uz: 'Gel-krem poralarni bekitmaydi. Ertalab yengil SPF — qoldiq dogʻlar toʻqlashmasin.', ru: 'Гель-крем не забивает поры. Утром лёгкий SPF, чтобы следы постакне не темнели.' } },
    ],
    avoid: [
      { uz: 'Husnbuzarni siqmang: dogʻ va chandiq qolishi mumkin.', ru: 'Не выдавливайте прыщи: могут остаться пятна и рубцы.' },
      { uz: 'Bir vaqtda bir nechta kislota va retinolni boshlamang — teri tirnashadi.', ru: 'Не начинайте сразу несколько кислот и ретинол — кожа раздражится.' },
      DERM,
    ],
    faq: [
      { q: { uz: 'Koreys kosmetikasi husnbuzarga yordam beradimi?', ru: 'Помогает ли корейская косметика от прыщей?' }, a: { uz: 'Yengil va oʻrtacha toshmalarda toʻgʻri tanlangan parvarish terini tinchlantiradi va poralarni tozalashga yordam beradi. Kuchli, ogʻriqli husnbuzarda avval dermatologga murojaat qiling.', ru: 'При лёгких и умеренных высыпаниях правильно подобранный уход успокаивает кожу и помогает очищать поры. При сильных болезненных воспалениях сначала обратитесь к дерматологу.' } },
      { q: { uz: 'Natija qachon koʻrinadi?', ru: 'Когда будет результат?' }, a: { uz: 'Odatda 4–6 haftada: teri yangilanish sikli taxminan shuncha davom etadi. Har kuni vositani almashtirmang.', ru: 'Обычно через 4–6 недель: примерно столько длится цикл обновления кожи. Не меняйте средства каждый день.' } },
      { q: { uz: 'Yogʻli teriga ham krem kerakmi?', ru: 'Нужен ли крем жирной коже?' }, a: { uz: 'Ha. Namlik yetishmasa teri koʻproq yogʻ ishlab chiqaradi. Yengil gel-krem tanlang.', ru: 'Да. Без увлажнения кожа выделяет больше себума. Выбирайте лёгкий гель-крем.' } },
    ],
    related: ['muammo/husnbuzar-izlari', 'tarkib/salitsil-kislotasi', 'tarkib/sentella', 'muammo/kengaygan-poralar'],
  },
  {
    kind: 'muammo', slug: 'husnbuzar-izlari', match: { concern: 'pigment', text: /постакне|post.?acne|blemish|niacinamid|niatsinamid|ниацинамид/i }, img: '/img/face-soft.jpg', pos: '50% 35%',
    tag: { uz: 'Husnbuzar izlari', ru: 'Постакне' },
    h1: { uz: 'Husnbuzardan qolgan dogʻ va izlar uchun', ru: 'Средства от постакне и пятен после прыщей' },
    title: { uz: 'Husnbuzar izlari va dogʻlariga qarshi vositalar', ru: 'Средства от постакне: корейский уход' },
    description: {
      uz: 'Husnbuzardan keyin qolgan qizil va qora dogʻlar uchun original koreys serumlari: niatsinamid, centella, vitamin C va har kungi SPF. Toshkent boʻylab yetkazamiz.',
      ru: 'Оригинальные корейские сыворотки от постакне и пятен после прыщей: ниацинамид, центелла, витамин C и ежедневный SPF. Доставка по Ташкенту и регионам.',
    },
    say: { uz: 'Husnbuzar ketdi, dogʻ qoldi. Bu dogʻlar odatda vaqt bilan oqaradi — toʻgʻri parvarish va SPF bu jarayonni tezlashtiradi.', ru: 'Прыщ прошёл, пятно осталось. Такие следы обычно светлеют со временем — правильный уход и SPF помогают этому процессу.' },
    body: {
      uz: [
        'Husnbuzar izlari ikki xil boʻladi: yalligʻlanishdan keyin qolgan qizil yoki qoramtir dogʻ va teri tekisligi buzilgan chuqurcha (chandiq). Birinchisi parvarishga yaxshi javob beradi, ikkinchisi bilan kosmetolog ishlaydi.',
        'Dogʻlar uchun niatsinamid va vitamin C rangni tekislashga yordam beradi, centella qizarishni tinchlantiradi. Eng muhimi — har kuni SPF: quyosh dogʻlarni toʻqlashtiradi va natijani orqaga qaytaradi.',
      ],
      ru: [
        'Постакне бывает двух видов: красные или тёмные пятна после воспаления и неровности кожи (рубцы). Пятна хорошо отвечают на уход, с рубцами работает косметолог.',
        'Ниацинамид и витамин C помогают выровнять тон, центелла успокаивает покраснение. Главное — ежедневный SPF: солнце делает пятна темнее и сводит результат на нет.',
      ],
    },
    steps: [
      { t: { uz: 'Yangi toshmalarni tinchlantirish', ru: 'Успокоить новые высыпания' }, d: { uz: 'Centella toner yoki serum — yangi dogʻlar paydo boʻlmasin.', ru: 'Тонер или сыворотка с центеллой — чтобы не появлялись новые пятна.' } },
      { t: { uz: 'Dogʻlarga serum', ru: 'Сыворотка на пятна' }, d: { uz: 'Niatsinamid yoki vitamin C serum, kuniga bir marta butun yuzga.', ru: 'Сыворотка с ниацинамидом или витамином C раз в день на всё лицо.' } },
      SPF_STEP,
    ],
    avoid: [
      { uz: 'Dogʻni skrab bilan «ishqalab ketkazishga» urinmang — teri yana yalligʻlanadi.', ru: 'Не пытайтесь «стереть» пятно скрабом — кожа снова воспалится.' },
      { uz: 'Chuqur chandiqlar kremdan yoʻqolmaydi — kosmetolog bilan maslahatlashing.', ru: 'Глубокие рубцы кремом не убрать — посоветуйтесь с косметологом.' },
      DERM,
    ],
    faq: [
      { q: { uz: 'Husnbuzar izlari qancha vaqtda oqaradi?', ru: 'Сколько времени светлеют пятна постакне?' }, a: { uz: 'Odatda bir necha oy. Parvarish va SPF bilan tezroq; SPF siz uzoq qolishi mumkin.', ru: 'Обычно несколько месяцев. С уходом и SPF быстрее; без SPF пятна держатся дольше.' } },
      { q: { uz: 'Qaysi tarkib eng koʻp yordam beradi?', ru: 'Какой ингредиент помогает больше всего?' }, a: { uz: 'Niatsinamid koʻpchilikka mos va yaxshi chidaladi. Vitamin C ham ishlaydi, lekin sezgir teri uni sekin boshlashi kerak.', ru: 'Ниацинамид подходит большинству и хорошо переносится. Витамин C тоже работает, но чувствительной коже лучше вводить его постепенно.' } },
      { q: { uz: 'Yangi husnbuzar chiqsa-chi?', ru: 'А если появляются новые прыщи?' }, a: { uz: 'Avval yangi toshmalarni kamaytiring — aks holda yangi dogʻlar qoʻshilaveradi. Husnbuzar sahifasiga qarang.', ru: 'Сначала уменьшите новые высыпания — иначе будут появляться новые пятна. Смотрите страницу про акне.' } },
    ],
    related: ['muammo/husnbuzar', 'tarkib/niatsinamid', 'muammo/pigment-doglar', 'tarkib/sentella'],
  },
  {
    kind: 'muammo', slug: 'kengaygan-poralar', match: { concern: 'pores' }, img: '/img/face-light.jpg', pos: '50% 35%',
    tag: { uz: 'Kengaygan poralar', ru: 'Расширенные поры' },
    h1: { uz: 'Kengaygan poralar va qora nuqtalarga qarshi', ru: 'Средства от расширенных пор и чёрных точек' },
    title: { uz: 'Qora nuqta va kengaygan poralarga qarshi', ru: 'Средства от чёрных точек и расширенных пор' },
    description: {
      uz: 'Kengaygan poralar va qora nuqtalar uchun BHA tonerlar, gidrofil moy, gil maskalar va niatsinamid serumlar. Original koreys brendlari, yetkazib berish bilan.',
      ru: 'BHA-тонеры, гидрофильные масла, глиняные маски и сыворотки с ниацинамидом от расширенных пор и чёрных точек. Оригинал, доставка по Узбекистану.',
    },
    say: { uz: 'Poralarni butunlay «yopib» boʻlmaydi, lekin ularni toza tutsangiz koʻzga kamroq tashlanadi.', ru: 'Поры нельзя «закрыть» навсегда, но если держать их чистыми, они заметно меньше бросаются в глаза.' },
    body: {
      uz: [
        'Poralar (teri gʻovaklari) yogʻ va oʻlik hujayralar bilan toʻlganda kengroq koʻrinadi, burun va iyakda qora nuqtalar paydo boʻladi. Poralar hajmi asosan irsiyat va teri turiga bogʻliq, shuning uchun maqsad — ularni muntazam tozalab, teri tusini tekislash.',
        'Ikki bosqichli tozalash (gidrofil moy, keyin koʻpik) kosmetika va SPF ni toʻliq yuvadi. BHA kislotasi yogʻda eriydi va pora ichiga kiradi, niatsinamid yogʻlanishni kamaytirishga yordam beradi, gil maska haftasiga bir-ikki marta ortiqcha yogʻni tortib oladi.',
      ],
      ru: [
        'Поры выглядят шире, когда забиты себумом и ороговевшими клетками, а на носу и подбородке появляются чёрные точки. Размер пор во многом зависит от генетики и типа кожи, поэтому цель — регулярно их очищать и выравнивать тон.',
        'Двухэтапное очищение (гидрофильное масло, затем пенка) полностью смывает макияж и SPF. BHA-кислота растворима в жирах и проникает в пору, ниацинамид помогает уменьшить жирность, глиняная маска раз-два в неделю вытягивает лишний себум.',
      ],
    },
    steps: [
      { t: { uz: 'Kechqurun ikki bosqichli tozalash', ru: 'Вечером двойное очищение' }, d: { uz: 'Avval gidrofil moy yoki balzam, keyin yumshoq koʻpik.', ru: 'Сначала гидрофильное масло или бальзам, затем мягкая пенка.' } },
      { t: { uz: 'BHA va niatsinamid', ru: 'BHA и ниацинамид' }, d: { uz: 'BHA toner haftasiga 2–3 marta, niatsinamid serum har kuni.', ru: 'BHA-тонер 2–3 раза в неделю, сыворотка с ниацинамидом каждый день.' } },
      { t: { uz: 'Haftada bir — gil maska', ru: 'Раз в неделю — глиняная маска' }, d: { uz: 'Faqat yogʻli zonaga (burun, peshona, iyak) 10 daqiqa.', ru: 'Только на Т-зону (нос, лоб, подбородок) на 10 минут.' } },
    ],
    avoid: [
      { uz: 'Qora nuqtalarni barmoq bilan siqmang — pora yanada kengayadi.', ru: 'Не выдавливайте чёрные точки пальцами — пора растягивается ещё больше.' },
      { uz: 'Har kuni skrab ishlatmang: teri tirnashadi va yogʻ koʻpayadi.', ru: 'Не используйте скраб каждый день: кожа раздражается и жирнеет сильнее.' },
    ],
    faq: [
      { q: { uz: 'Poralarni butunlay yoʻqotish mumkinmi?', ru: 'Можно ли убрать поры совсем?' }, a: { uz: 'Yoʻq, poralar terining tabiiy qismi. Muntazam tozalash va toʻgʻri parvarish ularni kamroq koʻrinadigan qiladi.', ru: 'Нет, поры — естественная часть кожи. Регулярное очищение и правильный уход делают их менее заметными.' } },
      { q: { uz: 'BHA ni har kuni ishlatsa boʻladimi?', ru: 'Можно ли использовать BHA каждый день?' }, a: { uz: 'Boshlanishda haftasiga 2–3 marta. Teri koʻniksa, koʻproq qilish mumkin. Ertalab SPF majburiy.', ru: 'Начинайте с 2–3 раз в неделю. Когда кожа привыкнет, можно чаще. Утром SPF обязателен.' } },
      { q: { uz: 'Poralar uchun pore-strip (yopishqoq plastir) foydalimi?', ru: 'Полезны ли очищающие полоски для носа?' }, a: { uz: 'Ular faqat yuzadagi qismini oladi va terini tirnashtiradi. Gidrofil moy va BHA yumshoqroq va samaraliroq.', ru: 'Они снимают только верхнюю часть пробки и травмируют кожу. Гидрофильное масло и BHA мягче и эффективнее.' } },
    ],
    related: ['tarkib/salitsil-kislotasi', 'tarkib/niatsinamid', 'muammo/husnbuzar', 'teri-turi/yogli'],
  },
  {
    kind: 'muammo', slug: 'pigment-doglar', match: { concern: 'pigment' }, img: '/img/face-freckle.jpg', pos: '50% 35%',
    tag: { uz: 'Pigment dogʻlar', ru: 'Пигментация' },
    h1: { uz: 'Yuzdagi dogʻlar, pigment va sepkilga qarshi', ru: 'Средства от пигментных пятен и веснушек' },
    title: { uz: 'Yuzdagi dogʻlar va sepkilga qarshi vositalar', ru: 'Средства от пигментации и веснушек' },
    description: {
      uz: 'Yuzdagi pigment dogʻlar, sepkil va husnbuzar qoldigʻiga qarshi original koreys serum va kremlar: niatsinamid, vitamin C, arbutin. Yetkazib berish bilan.',
      ru: 'Сыворотки и кремы из Кореи от пигментных пятен, веснушек и следов постакне: ниацинамид, витамин C, арбутин. Оригинал, доставка по Узбекистану.',
    },
    say: { uz: 'Dogʻlar bir haftada ketmaydi, lekin toʻgʻri serum va har kungi SPF bilan rang asta tekislanadi.', ru: 'Пятна не уходят за неделю, но с правильной сывороткой и ежедневным SPF тон постепенно выравнивается.' },
    body: {
      uz: [
        'Pigment dogʻlar quyosh, husnbuzar qoldigʻi va gormonal oʻzgarishlardan paydo boʻladi. Toshkent quyoshi yil boʻyi kuchli, shuning uchun SPF siz har qanday oqartiruvchi serum befoyda: dogʻ yana qorayadi.',
        'Rangni tekislashda niatsinamid, vitamin C, arbutin, galactomyces va guruch ekstrakti koʻp ishlatiladi. Ular pigment hosil boʻlishini sekinlashtiradi va terini yorqinroq qiladi. Natija odatda 6–8 haftada koʻrinadi — sabr kerak.',
      ],
      ru: [
        'Пигментные пятна появляются от солнца, следов постакне и гормональных изменений. Ташкентское солнце сильное круглый год, поэтому без SPF любая осветляющая сыворотка бесполезна: пятна снова темнеют.',
        'Для выравнивания тона чаще всего используют ниацинамид, витамин C, арбутин, галактомисис и экстракт риса. Они замедляют образование пигмента и придают коже сияние. Результат обычно заметен через 6–8 недель — нужно терпение.',
      ],
    },
    steps: [
      { t: { uz: 'Rangni tekislovchi serum', ru: 'Сыворотка для выравнивания тона' }, d: { uz: 'Niatsinamid yoki vitamin C serum — kuniga bir-ikki marta, tozalash va tonerdan keyin.', ru: 'Сыворотка с ниацинамидом или витамином C — один-два раза в день после очищения и тонера.' } },
      { t: { uz: 'Yumshoq eksfoliatsiya', ru: 'Мягкая эксфолиация' }, d: { uz: 'AHA yoki PHA haftasiga 1–2 marta kechqurun — eski hujayralar ketadi.', ru: 'AHA или PHA 1–2 раза в неделю вечером — уходят ороговевшие клетки.' } },
      SPF_STEP,
    ],
    avoid: [
      { uz: 'Simob yoki gidroxinon boʻlgan «tez oqartiruvchi» kremlardan saqlaning.', ru: 'Избегайте «быстро отбеливающих» кремов с ртутью или гидрохиноном неизвестного происхождения.' },
      { uz: 'SPF ni oʻtkazib yubormang — bir kun quyosh bir oylik natijani yoʻqqa chiqarishi mumkin.', ru: 'Не пропускайте SPF — один день на солнце может свести на нет месяц ухода.' },
      DERM,
    ],
    faq: [
      { q: { uz: 'Sepkilni butunlay yoʻqotsa boʻladimi?', ru: 'Можно ли полностью убрать веснушки?' }, a: { uz: 'Sepkil — tabiiy pigment, kosmetika uni biroz ochroq qiladi, lekin butunlay yoʻqotmaydi. Quyoshdan himoya yangi sepkillarni kamaytiradi.', ru: 'Веснушки — природный пигмент: косметика может их немного осветлить, но не убрать полностью. Защита от солнца уменьшает появление новых.' } },
      { q: { uz: 'Niatsinamid va vitamin C ni birga ishlatsa boʻladimi?', ru: 'Можно ли сочетать ниацинамид и витамин C?' }, a: { uz: 'Ha, zamonaviy formulalarda ular birga ishlaydi. Sezgir teri boʻlsa, vitamin C ni ertalab, niatsinamidni kechqurun surting.', ru: 'Да, в современных формулах они совместимы. Для чувствительной кожи наносите витамин C утром, ниацинамид — вечером.' } },
      { q: { uz: 'Husnbuzar qoldigʻi ham ketadimi?', ru: 'Уйдут ли следы постакне?' }, a: { uz: 'Qizgʻish va qoramtir qoldiqlar odatda bir necha oyda ochiladi; serum va SPF bu jarayonni tezlashtiradi. Chuqur chandiqlar kosmetika bilan ketmaydi.', ru: 'Красные и тёмные следы обычно светлеют за несколько месяцев, сыворотка и SPF ускоряют процесс. Глубокие рубцы косметикой не убрать.' } },
    ],
    related: ['muammo/husnbuzar-izlari', 'tarkib/niatsinamid', 'tarkib/guruch', 'muammo/xira-teri'],
  },
  {
    kind: 'muammo', slug: 'ajinlar', match: { concern: 'wrinkles' }, img: '/img/mature-1.jpg', pos: '50% 30%',
    tag: { uz: 'Ajinlar', ru: 'Морщины' },
    h1: { uz: 'Ajinlarga qarshi koreys kosmetikasi', ru: 'Корейская косметика от морщин' },
    title: { uz: 'Ajinga qarshi krem va serumlar (original)', ru: 'Крем от морщин: корейские оригиналы' },
    description: {
      uz: 'Birinchi ajinlar va elastiklik uchun original koreys serum va kremlar: retinol, peptidlar, salyangoz mutsini. 25+ va 35+ yosh uchun, yetkazib beramiz.',
      ru: 'Оригинальные корейские сыворотки и кремы от первых морщин: ретинол, пептиды, муцин улитки. Уход для 25+ и 35+, доставка по Узбекистану.',
    },
    say: { uz: 'Ajinga qarshi eng ishonchli uchlik: har kungi SPF, kechqurun retinol va yaxshi namlik.', ru: 'Самая надёжная тройка против морщин: ежедневный SPF, ретинол вечером и хорошее увлажнение.' },
    body: {
      uz: [
        'Ajinlar yosh, quyosh va namlik yetishmasligi tufayli chuqurlashadi. Quruq terida mayda chiziqlar tezroq koʻrinadi, shuning uchun parvarish namlikdan boshlanadi. Quyosh esa qarish belgilarining asosiy tashqi sababi hisoblanadi.',
        'Retinol teri yangilanishini tezlashtiradi va eng koʻp oʻrganilgan ingredientlardan biri. Peptidlar, salyangoz mutsini va seramidlar terini mustahkamlab, elastikligini saqlashga yordam beradi. Koreys formulalari odatda yumshoq — retinolni endi boshlayotganlar uchun qulay.',
      ],
      ru: [
        'Морщины углубляются с возрастом, от солнца и нехватки увлажнения. На сухой коже мелкие линии видны быстрее, поэтому уход начинается с увлажнения. Солнце — главная внешняя причина признаков старения.',
        'Ретинол ускоряет обновление кожи и относится к самым изученным ингредиентам. Пептиды, муцин улитки и керамиды укрепляют кожу и помогают сохранить упругость. Корейские формулы обычно мягкие — удобно тем, кто только начинает ретинол.',
      ],
    },
    steps: [
      { t: { uz: 'Kechqurun — retinol', ru: 'Вечером — ретинол' }, d: { uz: 'Haftasiga 2 marta boshlang, teri koʻniksa — har kuni. Homiladorlikda ishlatilmaydi.', ru: 'Начните с 2 раз в неделю, привыкнет кожа — каждый день. Не используется при беременности.' } },
      { t: { uz: 'Namlik va tiklash', ru: 'Увлажнение и восстановление' }, d: { uz: 'Peptid yoki salyangoz mutsinli serum, ustidan seramidli krem.', ru: 'Сыворотка с пептидами или муцином улитки, сверху крем с керамидами.' } },
      SPF_STEP,
    ],
    avoid: [
      { uz: 'Retinolni kislotalar bilan bir kechada boshlamang — terini tirnashtiradi.', ru: 'Не начинайте ретинол в один вечер с кислотами — кожа раздражится.' },
      { uz: 'Homiladorlik va emizish davrida retinoldan voz keching.', ru: 'Откажитесь от ретинола при беременности и кормлении грудью.' },
    ],
    faq: [
      { q: { uz: 'Ajinga qarshi kremni nechchi yoshdan boshlash kerak?', ru: 'С какого возраста начинать уход от морщин?' }, a: { uz: 'Yoshdan koʻra teri holati muhim. SPF va namlik — 20 yoshdan, retinol odatda 25–30 yoshdan, birinchi mayda chiziqlar paydo boʻlganda.', ru: 'Важнее состояние кожи, чем возраст. SPF и увлажнение — с 20 лет, ретинол обычно с 25–30, когда появляются первые мелкие линии.' } },
      { q: { uz: 'Koʻz atrofiga alohida krem kerakmi?', ru: 'Нужен ли отдельный крем для век?' }, a: { uz: 'Shart emas, lekin koʻz atrofi terisi yupqa: tirnashtirmaydigan, yumshoq formulani tanlang.', ru: 'Не обязательно, но кожа вокруг глаз тонкая: выбирайте мягкую, нераздражающую формулу.' } },
      { q: { uz: 'Natijani qachon koʻraman?', ru: 'Когда будет заметен результат?' }, a: { uz: 'Namlik darhol seziladi, mayda chiziqlardagi oʻzgarish odatda 2–3 oy muntazam parvarishdan keyin koʻrinadi.', ru: 'Увлажнение чувствуется сразу, изменения мелких морщин обычно заметны через 2–3 месяца регулярного ухода.' } },
    ],
    related: ['tarkib/retinol', 'tarkib/salyangoz-mutsini', 'teri-turi/quruq', 'muammo/pigment-doglar'],
  },
  {
    kind: 'muammo', slug: 'xira-teri', match: { concern: 'dull' }, img: '/img/face-glow.jpg', pos: '50% 35%',
    tag: { uz: 'Xira rang', ru: 'Тусклый цвет' },
    h1: { uz: 'Xira va charchagan teri uchun koreys kosmetikasi', ru: 'Корейская косметика для тусклой кожи' },
    title: { uz: 'Xira teriga yorqinlik: koreys vositalari', ru: 'Корейская косметика для сияния кожи' },
    description: {
      uz: 'Xira, charchagan teri uchun ferment essensiyalar, vitamin C, guruch va niatsinamidli original koreys vositalari. Teriga yorqinlik qaytaring, yetkazib beramiz.',
      ru: 'Эссенции с ферментами, витамин C, рис и ниацинамид для тусклой уставшей кожи. Оригинальная корейская косметика с доставкой по Узбекистану.',
    },
    say: { uz: 'Koreyscha «glass skin» — bu namlik va silliq yuza. Uni bir qadamda emas, qatlamma-qatlam olasiz.', ru: 'Корейская «стеклянная кожа» — это увлажнение и гладкая поверхность. Её получают не одним шагом, а слоями.' },
    body: {
      uz: [
        'Teri xira koʻrinishining sabablari oddiy: yuzada oʻlik hujayralar yigʻiladi, namlik yetishmaydi, uyqu va quyosh ham taʼsir qiladi. Silliq va nam teri yorugʻlikni yaxshiroq qaytaradi — shuning uchun yorqinlikning sirli formulasi yoʻq.',
        'Ferment (galactomyces) essensiyalar, guruch ekstrakti, vitamin C va niatsinamid rangni jonlantiradi; yumshoq AHA/PHA yuzani silliqlaydi. Namlikni qatlamlab bering: toner, essensiya, krem.',
      ],
      ru: [
        'Причины тусклого цвета простые: на поверхности копятся ороговевшие клетки, не хватает увлажнения, влияют сон и солнце. Гладкая увлажнённая кожа лучше отражает свет — поэтому никакой тайной формулы сияния нет.',
        'Эссенции с ферментами (галактомисис), экстракт риса, витамин C и ниацинамид оживляют цвет, мягкие AHA/PHA выравнивают поверхность. Увлажнение наносите слоями: тонер, эссенция, крем.',
      ],
    },
    steps: [
      { t: { uz: 'Qatlamli namlik', ru: 'Увлажнение слоями' }, d: { uz: 'Tonerni 2–3 qatlam, keyin essensiya. Teri «toʻyganini» sezasiz.', ru: 'Тонер в 2–3 слоя, затем эссенция. Почувствуете, что кожа «напилась».' } },
      { t: { uz: 'Yorqinlik serumi', ru: 'Сыворотка для сияния' }, d: { uz: 'Vitamin C ertalab yoki niatsinamid — kuniga bir marta.', ru: 'Витамин C утром или ниацинамид — раз в день.' } },
      { t: { uz: 'Haftada 1–2 marta eksfoliatsiya', ru: 'Эксфолиация 1–2 раза в неделю' }, d: { uz: 'Yumshoq AHA/PHA toner yoki ferment pudra.', ru: 'Мягкий AHA/PHA-тонер или энзимная пудра.' } },
    ],
    avoid: [
      { uz: 'Har kuni skrab — yorqinlik emas, tirnash beradi.', ru: 'Скраб каждый день даёт не сияние, а раздражение.' },
      { uz: 'Yorqinlik uchun SPF siz ishlash — dogʻlar va xiralik qaytadi.', ru: 'Уход для сияния без SPF — пятна и тусклость вернутся.' },
    ],
    faq: [
      { q: { uz: '«Glass skin» nima?', ru: 'Что такое «glass skin»?' }, a: { uz: 'Koreyscha parvarish atamasi: shunchalik nam va silliq teriki, u shishadek yorugʻlik qaytaradi. Bunga qatlamli namlik va yumshoq eksfoliatsiya bilan erishiladi.', ru: 'Термин корейского ухода: настолько увлажнённая и гладкая кожа, что отражает свет как стекло. Достигается увлажнением слоями и мягкой эксфолиацией.' } },
      { q: { uz: 'Essensiya nima uchun kerak?', ru: 'Зачем нужна эссенция?' }, a: { uz: 'Essensiya tonerdan keyingi yengil namlik qadami: terini keyingi vositalarga tayyorlaydi va yorqinlik beradi.', ru: 'Эссенция — лёгкий увлажняющий шаг после тонера: готовит кожу к следующим средствам и придаёт сияние.' } },
      { q: { uz: 'Natija tez boʻladimi?', ru: 'Быстрый ли результат?' }, a: { uz: 'Namlik darhol seziladi, rang tekisligi esa 3–4 haftada koʻrinadi.', ru: 'Увлажнение чувствуется сразу, ровность тона — через 3–4 недели.' } },
    ],
    related: ['tarkib/guruch', 'tarkib/niatsinamid', 'muammo/pigment-doglar', 'tarkib/gialuron-kislotasi'],
  },

  // ───────────── teri turi ─────────────
  {
    kind: 'teri-turi', slug: 'quruq', match: { skin: 'dry', concern: 'dryness' }, img: '/img/face-cream.jpg', pos: '50% 35%',
    tag: { uz: 'Quruq teri', ru: 'Сухая кожа' },
    h1: { uz: 'Quruq teri uchun koreys kosmetikasi', ru: 'Корейская косметика для сухой кожи' },
    title: { uz: 'Quruq teri uchun original krem va serumlar', ru: 'Корейские кремы для сухой кожи: оригинал' },
    description: {
      uz: 'Quruq, tortishadigan va qipiqlanadigan teri uchun namlovchi koreys krem, serum va tonerlar: gialuron, seramidlar, salyangoz mutsini. Yetkazib berish bilan.',
      ru: 'Увлажняющие корейские кремы, сыворотки и тонеры для сухой, стянутой и шелушащейся кожи: гиалуроновая кислота, керамиды, муцин улитки. Доставка.',
    },
    say: { uz: 'Quruq teriga ikkita narsa kerak: suv (namlik) va uni ushlab turadigan «qopqoq» (krem).', ru: 'Сухой коже нужны две вещи: вода (увлажнение) и «крышка», которая её удержит (крем).' },
    body: {
      uz: [
        'Quruq terida yogʻ kam ishlab chiqariladi va himoya qatlami zaif — namlik tez bugʻlanadi. Natijada teri tortishadi, qipiqlanadi va mayda chiziqlar koʻproq koʻrinadi. Toshkentning quruq havosi va qishki isitish buni kuchaytiradi.',
        'Gialuron kislotasi va glitserin suvni tortadi, seramidlar va moylar uni ushlab turadi, salyangoz mutsini va pantenol tiklaydi. Yuvishda koʻpik emas, krem yoki moy tozalovchi tanlang.',
      ],
      ru: [
        'Сухая кожа вырабатывает мало себума, её защитный барьер ослаблен — влага быстро испаряется. Кожа стягивается, шелушится, мелкие линии заметнее. Сухой воздух Ташкента и зимнее отопление это усиливают.',
        'Гиалуроновая кислота и глицерин притягивают воду, керамиды и масла её удерживают, муцин улитки и пантенол восстанавливают. Для умывания выбирайте не пенку, а кремовое или масляное очищение.',
      ],
    },
    steps: [
      { t: { uz: 'Yumshoq tozalash', ru: 'Мягкое очищение' }, d: { uz: 'Krem yoki moy tozalovchi; ertalab faqat suv ham yetarli.', ru: 'Кремовое или масляное очищение; утром можно просто водой.' } },
      { t: { uz: 'Namlik qatlamlari', ru: 'Слои увлажнения' }, d: { uz: 'Nam teriga toner, keyin gialuron yoki salyangoz mutsinli serum.', ru: 'На влажную кожу тонер, затем сыворотка с гиалуроном или муцином улитки.' } },
      { t: { uz: 'Zich krem', ru: 'Плотный крем' }, d: { uz: 'Seramidli krem namlikni «qulflaydi». Ertalab — SPF.', ru: 'Крем с керамидами «запечатывает» влагу. Утром — SPF.' } },
    ],
    avoid: [
      { uz: 'Spirtli tonerlar va issiq suv terini yanada quritadi.', ru: 'Спиртовые тонеры и горячая вода сушат кожу ещё сильнее.' },
      { uz: 'Gialuron serumni quruq havoda kremsiz qoldirmang.', ru: 'Не оставляйте гиалуроновую сыворотку без крема в сухом воздухе.' },
    ],
    faq: [
      { q: { uz: 'Quruq va suvsizlangan teri farqi nima?', ru: 'Чем сухая кожа отличается от обезвоженной?' }, a: { uz: 'Quruq teri — teri turi (yogʻ kam). Suvsizlanish — holat: yogʻli teri ham suvsizlanishi mumkin. Ikkalasiga ham namlik kerak, quruq teriga esa zichroq krem.', ru: 'Сухая кожа — тип (мало себума). Обезвоженность — состояние: даже жирная кожа может быть обезвожена. Обеим нужно увлажнение, сухой — ещё и плотный крем.' } },
      { q: { uz: 'Qishda qanday krem tanlash kerak?', ru: 'Какой крем выбрать зимой?' }, a: { uz: 'Seramid, moy yoki skvalan boʻlgan zichroq krem. Kechqurun qalinroq qatlam surtish mumkin.', ru: 'Более плотный крем с керамидами, маслами или скваланом. Вечером можно нанести слой потолще.' } },
      { q: { uz: 'Quruq teriga SPF kerakmi?', ru: 'Нужен ли SPF сухой коже?' }, a: { uz: 'Ha, har kuni. Namlovchi kremli SPF ni tanlang — u qoʻshimcha namlik ham beradi.', ru: 'Да, каждый день. Выбирайте SPF с кремовой текстурой — он дополнительно увлажняет.' } },
    ],
    related: ['tarkib/gialuron-kislotasi', 'tarkib/salyangoz-mutsini', 'teri-turi/sezgir', 'muammo/ajinlar'],
  },
  {
    kind: 'teri-turi', slug: 'yogli', match: { skin: 'oily' }, img: '/img/gel.jpg', pos: '50% 50%',
    tag: { uz: 'Yogʻli teri', ru: 'Жирная кожа' },
    h1: { uz: 'Yogʻli teri uchun koreys kosmetikasi', ru: 'Корейская косметика для жирной кожи' },
    title: { uz: 'Yogʻli teri uchun krem, toner va serumlar', ru: 'Корейский уход для жирной кожи' },
    description: {
      uz: 'Yogʻli teri uchun yengil koreys gel-kremlar, BHA tonerlar va niatsinamid serumlar. Yogʻ va yaltirashni kamaytiring, poralarni toza tuting. Original, yetkazamiz.',
      ru: 'Лёгкие корейские гель-кремы, BHA-тонеры и сыворотки с ниацинамидом для жирной кожи. Меньше блеска, чище поры. Оригинал, доставка по Узбекистану.',
    },
    say: { uz: 'Yogʻli teriga ham namlik kerak — faqat yengil, poralarni bekitmaydigan teksturada.', ru: 'Жирной коже тоже нужно увлажнение — просто лёгкое, не забивающее поры.' },
    body: {
      uz: [
        'Yogʻli terida yogʻ bezlari faol ishlaydi: yuz kun oʻrtasiga kelib yaltiraydi, poralar koʻzga tashlanadi, toshmalar tez-tez chiqadi. Lekin yogʻni butunlay «oʻchirib» qoʻyish xato — quritilgan teri yana koʻproq yogʻ ishlab chiqaradi.',
        'Yengil gel teksturalar, niatsinamid, BHA, centella va choy daraxti yogʻli teri bilan yaxshi ishlaydi. Yuvish uchun yumshoq koʻpik, kechqurun makiyaj va SPF boʻlsa — avval gidrofil moy.',
      ],
      ru: [
        'У жирной кожи активно работают сальные железы: к середине дня лицо блестит, поры заметны, высыпания появляются часто. Но «выключать» себум полностью — ошибка: пересушенная кожа выделяет ещё больше жира.',
        'С жирной кожей хорошо работают лёгкие гелевые текстуры, ниацинамид, BHA, центелла и чайное дерево. Для умывания — мягкая пенка, а вечером, если был макияж и SPF, сначала гидрофильное масло.',
      ],
    },
    steps: [
      { t: { uz: 'Yumshoq koʻpik', ru: 'Мягкая пенка' }, d: { uz: 'Kuniga ikki marta, kechqurun makiyaj boʻlsa — avval gidrofil moy.', ru: 'Два раза в день, вечером при макияже — сначала гидрофильное масло.' } },
      { t: { uz: 'BHA yoki niatsinamid', ru: 'BHA или ниацинамид' }, d: { uz: 'Niatsinamid serum har kuni, BHA toner haftasiga 2–3 marta.', ru: 'Сыворотка с ниацинамидом ежедневно, BHA-тонер 2–3 раза в неделю.' } },
      { t: { uz: 'Gel-krem va yengil SPF', ru: 'Гель-крем и лёгкий SPF' }, d: { uz: 'Yogʻsiz gel-krem; SPF — suyuq yoki gel teksturada.', ru: 'Гель-крем без масел; SPF — флюид или гель.' } },
    ],
    avoid: [
      { uz: 'Spirtli losonlar bilan kuniga bir necha marta artish — yogʻ koʻpayadi.', ru: 'Протирать лицо спиртовым лосьоном несколько раз в день — жирности станет больше.' },
      { uz: 'Kremni butunlay tashlab qoʻyish ham xato.', ru: 'Отказ от крема — тоже ошибка.' },
    ],
    faq: [
      { q: { uz: 'Yogʻli teriga krem kerakmi?', ru: 'Нужен ли крем жирной коже?' }, a: { uz: 'Ha, yengil gel-krem. Namlik yetishmasa teri buni yogʻ bilan qoplashga harakat qiladi.', ru: 'Да, лёгкий гель-крем. Без увлажнения кожа пытается компенсировать это себумом.' } },
      { q: { uz: 'Kun davomida yaltirashni qanday kamaytirish mumkin?', ru: 'Как уменьшить блеск в течение дня?' }, a: { uz: 'Ertalab niatsinamid va matlovchi SPF, kun davomida matlovchi salfetka. Yuzni qayta-qayta yuvmang.', ru: 'Утром ниацинамид и матирующий SPF, в течение дня — матирующие салфетки. Не умывайтесь много раз.' } },
      { q: { uz: 'Aralash teri uchun ham shu parvarish mosmi?', ru: 'Подойдёт ли этот уход для комбинированной кожи?' }, a: { uz: 'Qisman. Aralash terida yogʻli zonaga yengil, quruq yonoqlarga esa koʻproq namlik kerak — alohida sahifamizni koʻring.', ru: 'Частично. Комбинированной коже нужен лёгкий уход на Т-зону и больше увлажнения на щёки — смотрите отдельную страницу.' } },
    ],
    related: ['tarkib/niatsinamid', 'muammo/kengaygan-poralar', 'muammo/husnbuzar', 'teri-turi/aralash'],
  },
  {
    kind: 'teri-turi', slug: 'aralash', match: { skin: 'combo' }, img: '/img/face-white.jpg', pos: '50% 35%',
    tag: { uz: 'Aralash teri', ru: 'Комбинированная кожа' },
    h1: { uz: 'Aralash teri uchun koreys kosmetikasi', ru: 'Корейская косметика для комбинированной кожи' },
    title: { uz: 'Aralash teri uchun koreys parvarishi', ru: 'Уход для комбинированной кожи из Кореи' },
    description: {
      uz: 'Aralash teri uchun original koreys tonerlar, serumlar va yengil kremlar: yogʻli zonaga — tozalash, yonoqlarga — namlik. Toshkent va viloyatlarga yetkazamiz.',
      ru: 'Оригинальные корейские тонеры, сыворотки и лёгкие кремы для комбинированной кожи: Т-зоне — очищение, щекам — увлажнение. Доставка по Узбекистану.',
    },
    say: { uz: 'Peshona va burun yaltiraydi, yonoqlar esa tortishadi? Bu aralash teri — unga «zonali» parvarish kerak.', ru: 'Лоб и нос блестят, а щёки стягивает? Это комбинированная кожа — ей нужен «зональный» уход.' },
    body: {
      uz: [
        'Aralash teri eng koʻp uchraydigan turlardan biri: T-zona (peshona, burun, iyak) yogʻli, yonoqlar normal yoki quruq. Shuning uchun bitta «yogʻli teri uchun» yoki «quruq teri uchun» vosita hamma joyga mos kelmaydi.',
        'Asos — yengil namlik butun yuzga (toner, essensiya, yengil krem). Unga qoʻshimcha: BHA yoki gil maska faqat T-zonaga, quruq joylarga esa qoʻshimcha krem qatlami. Niatsinamid va centella ikkala zona bilan ham yaxshi ishlaydi.',
      ],
      ru: [
        'Комбинированная кожа — один из самых частых типов: Т-зона (лоб, нос, подбородок) жирная, щёки нормальные или сухие. Поэтому одно средство «для жирной» или «для сухой» кожи не подходит всему лицу.',
        'Основа — лёгкое увлажнение на всё лицо (тонер, эссенция, лёгкий крем). Дополнительно: BHA или глиняная маска только на Т-зону, а на сухие участки — ещё слой крема. Ниацинамид и центелла хорошо работают с обеими зонами.',
      ],
    },
    steps: [
      { t: { uz: 'Butun yuzga yengil namlik', ru: 'Лёгкое увлажнение на всё лицо' }, d: { uz: 'Toner va yengil essensiya yoki niatsinamid serum.', ru: 'Тонер и лёгкая эссенция или сыворотка с ниацинамидом.' } },
      { t: { uz: 'T-zonaga — BHA', ru: 'На Т-зону — BHA' }, d: { uz: 'Haftasiga 2–3 marta faqat peshona, burun va iyakka.', ru: '2–3 раза в неделю только на лоб, нос и подбородок.' } },
      { t: { uz: 'Yonoqlarga — qoʻshimcha krem', ru: 'На щёки — дополнительный крем' }, d: { uz: 'Yengil krem hamma joyga, quruq joylarga ikkinchi qatlam. Ertalab SPF.', ru: 'Лёгкий крем везде, на сухие участки — второй слой. Утром SPF.' } },
    ],
    avoid: [
      { uz: 'Butun yuzni yogʻli teri vositalari bilan quritmang.', ru: 'Не сушите всё лицо средствами для жирной кожи.' },
      { uz: 'Zich kremni T-zonaga surtish poralarni bekitishi mumkin.', ru: 'Плотный крем на Т-зоне может забивать поры.' },
    ],
    faq: [
      { q: { uz: 'Teri turim aralash ekanini qanday bilaman?', ru: 'Как понять, что у меня комбинированная кожа?' }, a: { uz: 'Yuvib, 1 soat hech narsa surtmang. Peshona va burun yaltirasa, yonoqlar esa normal yoki tortishsa — teringiz aralash.', ru: 'Умойтесь и час ничего не наносите. Если лоб и нос блестят, а щёки нормальные или стянуты — кожа комбинированная.' } },
      { q: { uz: 'Ikki xil krem sotib olish kerakmi?', ru: 'Нужно ли покупать два разных крема?' }, a: { uz: 'Shart emas. Bitta yengil krem va quruq joylarga qoʻshimcha qatlam koʻpincha yetarli.', ru: 'Не обязательно. Часто хватает одного лёгкого крема и дополнительного слоя на сухие участки.' } },
      { q: { uz: 'Fasl almashganda parvarish oʻzgaradimi?', ru: 'Меняется ли уход при смене сезона?' }, a: { uz: 'Ha: yozda yengilroq, qishda yonoqlarga zichroq krem kerak boʻladi.', ru: 'Да: летом легче, зимой щекам нужен более плотный крем.' } },
    ],
    related: ['teri-turi/yogli', 'teri-turi/quruq', 'tarkib/niatsinamid', 'muammo/kengaygan-poralar'],
  },
  {
    kind: 'teri-turi', slug: 'sezgir', match: { skin: 'sens' }, img: '/img/face-flower.jpg', pos: '50% 35%',
    tag: { uz: 'Sezgir teri', ru: 'Чувствительная кожа' },
    h1: { uz: 'Sezgir teri uchun koreys kosmetikasi', ru: 'Корейская косметика для чувствительной кожи' },
    title: { uz: 'Sezgir teri uchun tinchlantiruvchi vositalar', ru: 'Косметика для чувствительной кожи из Кореи' },
    description: {
      uz: 'Qizarish va tirnashga moyil teri uchun tinchlantiruvchi koreys krem va tonerlar: centella, heartleaf, pantenol, seramidlar. Original, yetkazib berish bilan.',
      ru: 'Успокаивающие корейские кремы и тонеры для кожи, склонной к покраснениям: центелла, хауттюйния, пантенол, керамиды. Оригинал, доставка.',
    },
    say: { uz: 'Sezgir teriga kam, lekin toʻgʻri vosita kerak: qisqa tarkib, hidsiz va tinchlantiruvchi.', ru: 'Чувствительной коже нужно немного, но правильных средств: короткий состав, без отдушек, с успокаивающими компонентами.' },
    body: {
      uz: [
        'Sezgir teri tez qizaradi, achishadi yoki qichishadi — yangi vosita, shamol, issiq suv hammasi taʼsir qiladi. Koʻpincha sabab himoya qatlamining zaifligi: teri tashqi taʼsirdan yaxshi himoyalanmaydi.',
        'Centella asiatica, heartleaf (houttuynia), pantenol, madekassosid va seramidlar terini tinchlantirib, himoya qatlamini tiklashga yordam beradi. Koreys brendlarida «sezgir teri uchun» qisqa tarkibli liniyalar koʻp.',
      ],
      ru: [
        'Чувствительная кожа быстро краснеет, щиплет или зудит — реагирует на новые средства, ветер, горячую воду. Часто причина в ослабленном защитном барьере: кожа плохо защищается от внешних воздействий.',
        'Центелла азиатская, хауттюйния (heartleaf), пантенол, мадекассосид и керамиды успокаивают кожу и помогают восстановить барьер. У корейских брендов много линеек с коротким составом для чувствительной кожи.',
      ],
    },
    steps: [
      { t: { uz: 'Patch-test', ru: 'Патч-тест' }, d: { uz: 'Yangi vositani 2–3 kun quloq orqasiga yoki jagʻ ostiga surtib koʻring.', ru: 'Новое средство 2–3 дня наносите за ухо или под челюсть.' } },
      { t: { uz: 'Tinchlantiruvchi toner va serum', ru: 'Успокаивающий тонер и сыворотка' }, d: { uz: 'Centella yoki heartleaf — kuniga ikki marta, yumshoq tozalashdan keyin.', ru: 'Центелла или хауттюйния — дважды в день после мягкого очищения.' } },
      { t: { uz: 'Himoya kremi va mineral SPF', ru: 'Защитный крем и минеральный SPF' }, d: { uz: 'Seramidli krem, ertalab mineral (fizik) filtrli SPF.', ru: 'Крем с керамидами, утром SPF с минеральными фильтрами.' } },
    ],
    avoid: [
      { uz: 'Hidli (parfyumli) vositalar va kuchli kislotalar — tirnashning eng koʻp sababi.', ru: 'Отдушки и сильные кислоты — самые частые причины раздражения.' },
      { uz: 'Bir vaqtda bir nechta yangi vositani boshlamang.', ru: 'Не вводите несколько новых средств одновременно.' },
      DERM,
    ],
    faq: [
      { q: { uz: 'Sezgir teri va allergiya bir xilmi?', ru: 'Чувствительная кожа и аллергия — одно и то же?' }, a: { uz: 'Yoʻq. Sezgir teri koʻp narsaga yengil taʼsirlanadi, allergiya esa aniq bir moddaga kuchli javob. Kuchli shish va qichishishda vositani toʻxtatib, shifokorga murojaat qiling.', ru: 'Нет. Чувствительная кожа слегка реагирует на многое, аллергия — сильная реакция на конкретное вещество. При сильном отёке и зуде прекратите использование и обратитесь к врачу.' } },
      { q: { uz: 'Centella va heartleaf farqi nima?', ru: 'Чем отличаются центелла и хауттюйния?' }, a: { uz: 'Ikkalasi ham tinchlantiradi. Centella koʻproq tiklashga, heartleaf esa yogʻli va toshmaga moyil sezgir teriga koʻproq tavsiya qilinadi.', ru: 'Обе успокаивают. Центеллу чаще выбирают для восстановления, хауттюйнию — для жирной чувствительной кожи, склонной к высыпаниям.' } },
      { q: { uz: 'Sezgir teri retinol ishlatsa boʻladimi?', ru: 'Можно ли чувствительной коже ретинол?' }, a: { uz: 'Ehtiyotkorlik bilan: past konsentratsiya, haftasiga 1–2 marta, krem ustidan. Tirnash boʻlsa toʻxtating.', ru: 'Осторожно: низкая концентрация, 1–2 раза в неделю, поверх крема. При раздражении остановитесь.' } },
    ],
    related: ['tarkib/sentella', 'teri-turi/quruq', 'muammo/husnbuzar', 'tarkib/salyangoz-mutsini'],
  },

  // ───────────── tarkib ─────────────
  {
    kind: 'tarkib', slug: 'niatsinamid', match: { text: /niacinamid|niatsinamid|ниацинамид/i }, img: '/img/p-cosdebaha.jpg', pos: '50% 50%',
    tag: { uz: 'Niatsinamid', ru: 'Ниацинамид' },
    h1: { uz: 'Niatsinamidli koreys kosmetikasi', ru: 'Корейская косметика с ниацинамидом' },
    title: { uz: 'Niatsinamidli original serum va kremlar', ru: 'Ниацинамид: корейские сыворотки и кремы' },
    description: {
      uz: 'Niatsinamid (vitamin B3) yogʻlanishni, poralarni va dogʻlarni kamaytirishga yordam beradi. Original koreys serum, toner va kremlar, yetkazib berish bilan.',
      ru: 'Ниацинамид (витамин B3) помогает уменьшить жирность, поры и пигментацию. Оригинальные корейские сыворотки, тонеры и кремы с доставкой по Узбекистану.',
    },
    say: { uz: 'Niatsinamid — eng «universal» ingredientlardan biri: deyarli har qanday teri turiga mos.', ru: 'Ниацинамид — один из самых универсальных ингредиентов: подходит почти любому типу кожи.' },
    body: {
      uz: [
        'Niatsinamid — vitamin B3 ning bir shakli. U yogʻ ishlab chiqarilishini muvozanatlashga, poralarni kamroq koʻrinadigan qilishga, rangni tekislashga va himoya qatlamini mustahkamlashga yordam beradi. Shuning uchun u yogʻli, aralash va dogʻga moyil teri uchun koʻp tanlanadi.',
        'Serumlarda odatda 2–10% boʻladi. Yuqori foiz har doim yaxshi degani emas: sezgir teri uchun 2–5% yetarli. Niatsinamid retinol, gialuron va centella bilan yaxshi ishlaydi.',
      ],
      ru: [
        'Ниацинамид — одна из форм витамина B3. Он помогает регулировать выработку себума, делает поры менее заметными, выравнивает тон и укрепляет защитный барьер. Поэтому его часто выбирают для жирной, комбинированной и склонной к пигментации кожи.',
        'В сыворотках обычно 2–10%. Больший процент — не всегда лучше: чувствительной коже достаточно 2–5%. Ниацинамид хорошо сочетается с ретинолом, гиалуроновой кислотой и центеллой.',
      ],
    },
    steps: [
      { t: { uz: 'Tozalash va toner', ru: 'Очищение и тонер' }, d: { uz: 'Toza, biroz nam teriga.', ru: 'На чистую, слегка влажную кожу.' } },
      { t: { uz: 'Niatsinamid serum', ru: 'Сыворотка с ниацинамидом' }, d: { uz: '2–3 tomchi, ertalab yoki kechqurun (yoki ikkalasida).', ru: '2–3 капли утром или вечером (или оба раза).' } },
      { t: { uz: 'Krem va SPF', ru: 'Крем и SPF' }, d: { uz: 'Ustidan krem, ertalab SPF.', ru: 'Сверху крем, утром SPF.' } },
    ],
    avoid: [
      { uz: 'Boshlanishda 10% dan yuqori konsentratsiya sezgir terida qizarish berishi mumkin.', ru: 'Концентрация выше 10% на старте может вызвать покраснение у чувствительной кожи.' },
    ],
    faq: [
      { q: { uz: 'Niatsinamidni vitamin C bilan ishlatsa boʻladimi?', ru: 'Можно ли ниацинамид с витамином C?' }, a: { uz: 'Ha, zamonaviy formulalarda bu mumkin. Sezgir teri boʻlsa, ularni ertalab va kechqurunga ajrating.', ru: 'Да, в современных формулах это допустимо. Для чувствительной кожи разнесите их на утро и вечер.' } },
      { q: { uz: 'Niatsinamid husnbuzarga yordam beradimi?', ru: 'Помогает ли ниацинамид от прыщей?' }, a: { uz: 'U yogʻlanish va qizarishni kamaytirishga, husnbuzar qoldigʻini ochishga yordam beradi. Faol toshmada BHA va centella bilan birga ishlatiladi.', ru: 'Он помогает уменьшить жирность и покраснение, осветлить следы постакне. При активных высыпаниях его сочетают с BHA и центеллой.' } },
      { q: { uz: 'Homiladorlikda ishlatsa boʻladimi?', ru: 'Можно ли при беременности?' }, a: { uz: 'Niatsinamid odatda xavfsiz hisoblanadi, lekin homiladorlikda har qanday yangi vositani shifokor bilan kelishing.', ru: 'Ниацинамид обычно считается безопасным, но любое новое средство при беременности согласуйте с врачом.' } },
    ],
    related: ['muammo/kengaygan-poralar', 'muammo/pigment-doglar', 'teri-turi/yogli', 'tarkib/sentella'],
  },
  {
    kind: 'tarkib', slug: 'sentella', match: { text: /centella|cica\b|madecass|центелл|sentella/i }, img: '/img/p-centella-amp.jpg', pos: '50% 50%',
    tag: { uz: 'Centella (cica)', ru: 'Центелла (cica)' },
    h1: { uz: 'Centella (cica) bilan koreys kosmetikasi', ru: 'Корейская косметика с центеллой (cica)' },
    title: { uz: 'Centellali krem, toner va ampulalar', ru: 'Косметика с центеллой азиатской' },
    description: {
      uz: 'Centella asiatica (cica) qizarishni tinchlantiradi va terini tiklashga yordam beradi. SKIN1004, COSRX va boshqa brendlarning original mahsulotlari, yetkazamiz.',
      ru: 'Центелла азиатская (cica) успокаивает покраснения и помогает восстановлению кожи. Оригинальные SKIN1004, COSRX и другие бренды, доставка по Узбекистану.',
    },
    say: { uz: 'Centella — koreys parvarishining «tinchlantiruvchi» belgisi. Qizargan, tirnashgan teri uchun birinchi tanlov.', ru: 'Центелла — символ успокаивающего корейского ухода. Первый выбор для покрасневшей, раздражённой кожи.' },
    body: {
      uz: [
        'Centella asiatica (cica, «yoʻlbars oʻti») tarkibida madekassosid va azyatikozid kabi moddalar bor. Ular qizarish va tirnashni tinchlantirishga, terining himoya qatlamini tiklashga yordam beradi.',
        'Centella sezgir, husnbuzarga moyil va kislota yoki retinoldan keyin «charchagan» teriga mos. Ampula, toner, krem va maska shaklida uchraydi; Madagascar Centella liniyasi eng mashhurlaridan.',
      ],
      ru: [
        'В центелле азиатской (cica, «тигровая трава») есть мадекассосид и азиатикозид. Они помогают успокоить покраснения и раздражение, восстановить защитный барьер кожи.',
        'Центелла подходит чувствительной, склонной к высыпаниям коже и коже, «уставшей» после кислот или ретинола. Встречается в ампулах, тонерах, кремах и масках; линейка Madagascar Centella — одна из самых известных.',
      ],
    },
    steps: [
      { t: { uz: 'Toner yoki pad', ru: 'Тонер или пэды' }, d: { uz: 'Tozalashdan keyin — qizargan joylarga.', ru: 'После очищения — на покрасневшие участки.' } },
      { t: { uz: 'Centella ampula', ru: 'Ампула с центеллой' }, d: { uz: 'Kuniga ikki marta, yengil bosib singdiring.', ru: 'Дважды в день, мягко вбивая.' } },
      { t: { uz: 'Cica krem', ru: 'Cica-крем' }, d: { uz: 'Kechqurun yoki tirnash boʻlganda qalinroq qatlam.', ru: 'Вечером или при раздражении — слой потолще.' } },
    ],
    avoid: [
      { uz: 'Centella yalligʻlangan husnbuzarni yoʻqotmaydi, faqat tinchlantiradi — kerak boʻlsa BHA bilan birga.', ru: 'Центелла не убирает воспалённые прыщи, а успокаивает — при необходимости сочетайте с BHA.' },
    ],
    faq: [
      { q: { uz: 'Cica va centella bir narsami?', ru: 'Cica и центелла — одно и то же?' }, a: { uz: 'Ha, «cica» — Centella asiatica oʻsimligining qisqa nomi.', ru: 'Да, «cica» — сокращённое название растения Centella asiatica.' } },
      { q: { uz: 'Yogʻli teri uchun ham mosmi?', ru: 'Подходит ли жирной коже?' }, a: { uz: 'Ha, centella deyarli hamma teri turiga mos. Yogʻli teriga ampula yoki toner, quruq teriga krem yaxshiroq.', ru: 'Да, центелла подходит почти всем. Жирной коже лучше ампула или тонер, сухой — крем.' } },
      { q: { uz: 'Retinol bilan birga ishlatsa boʻladimi?', ru: 'Можно ли вместе с ретинолом?' }, a: { uz: 'Ha, centella retinoldan keyingi tirnashni kamaytirishga yordam beradi.', ru: 'Да, центелла помогает снизить раздражение от ретинола.' } },
    ],
    related: ['teri-turi/sezgir', 'muammo/husnbuzar', 'tarkib/niatsinamid', 'tarkib/retinol'],
  },
  {
    kind: 'tarkib', slug: 'salyangoz-mutsini', match: { text: /snail|salyangoz|ulitka|улитк/i }, img: '/img/p-iunik-snail.jpg', pos: '50% 50%',
    tag: { uz: 'Salyangoz mutsini', ru: 'Муцин улитки' },
    h1: { uz: 'Salyangoz (ulitka) mutsini bilan koreys kosmetikasi', ru: 'Корейская косметика с муцином улитки' },
    title: { uz: 'Salyangoz mutsinli krem va essensiyalar', ru: 'Корейская косметика с муцином улитки' },
    description: {
      uz: 'Salyangoz (ulitka) mutsini terini namlaydi, tiklaydi va silliqlaydi. COSRX Snail Mucin va boshqa original koreys mahsulotlari, Oʻzbekiston boʻylab yetkazamiz.',
      ru: 'Муцин улитки увлажняет, восстанавливает и смягчает кожу. COSRX Snail Mucin и другие оригинальные корейские средства с доставкой по Узбекистану.',
    },
    say: { uz: 'Eshitilishi gʻalati, lekin salyangoz mutsini — koreys parvarishining eng mashhur tiklovchi ingredientlaridan.', ru: 'Звучит странно, но муцин улитки — один из самых популярных восстанавливающих ингредиентов корейского ухода.' },
    body: {
      uz: [
        'Salyangoz mutsini (Snail Secretion Filtrate) — tabiiy namlovchi moddalar, aminokislotalar va glikoproteinlar aralashmasi. U terini namlaydi, quruqlik va tortishishni kamaytiradi, husnbuzardan keyin tiklanishga yordam beradi.',
        'Mutsin yengil, biroz yopishqoq essensiya yoki serum shaklida boʻladi va quruq, suvsizlangan, xira teriga yaxshi mos keladi. Allergiyaga moyil boʻlsangiz, avval kichik joyda sinab koʻring.',
      ],
      ru: [
        'Муцин улитки (Snail Secretion Filtrate) — смесь естественных увлажняющих веществ, аминокислот и гликопротеинов. Он увлажняет кожу, уменьшает сухость и стянутость, помогает восстановлению после высыпаний.',
        'Муцин бывает в виде лёгкой, слегка тянущейся эссенции или сыворотки и хорошо подходит сухой, обезвоженной и тусклой коже. Если склонны к аллергии, сначала протестируйте на небольшом участке.',
      ],
    },
    steps: [
      { t: { uz: 'Toner', ru: 'Тонер' }, d: { uz: 'Toza teriga namlovchi toner.', ru: 'Увлажняющий тонер на чистую кожу.' } },
      { t: { uz: 'Mutsin essensiya', ru: 'Эссенция с муцином' }, d: { uz: 'Kaftga bir-ikki bosim, yuzga yengil bosib surting.', ru: 'Одно-два нажатия на ладонь, распределите похлопывающими движениями.' } },
      { t: { uz: 'Krem', ru: 'Крем' }, d: { uz: 'Namlikni ushlab turish uchun ustidan krem, ertalab SPF.', ru: 'Сверху крем, чтобы удержать влагу; утром SPF.' } },
    ],
    avoid: [
      { uz: 'Mollyuskalarga allergiyangiz boʻlsa, ehtiyot boʻling va patch-test qiling.', ru: 'При аллергии на моллюсков будьте осторожны и сделайте патч-тест.' },
    ],
    faq: [
      { q: { uz: 'Mutsin salyangozga zarar yetkazib olinadimi?', ru: 'Вредит ли сбор муцина улиткам?' }, a: { uz: 'Brendlar mutsinni salyangozlarga zarar yetkazmaydigan usulda yigʻishini aytadi. Aniq maʼlumotni brend sahifasida koʻring.', ru: 'Бренды заявляют, что собирают муцин без вреда для улиток. Подробности — на сайте конкретного бренда.' } },
      { q: { uz: 'Yogʻli teriga mosmi?', ru: 'Подходит ли жирной коже?' }, a: { uz: 'Ha, mutsin yengil va yogʻsiz. Yogʻli teri uni krem oʻrniga ham ishlatishi mumkin.', ru: 'Да, муцин лёгкий и нежирный. Жирная кожа может использовать его даже вместо крема.' } },
      { q: { uz: 'Husnbuzar qoldigʻiga yordam beradimi?', ru: 'Помогает ли со следами постакне?' }, a: { uz: 'U tiklanishni qoʻllab-quvvatlaydi; dogʻlar uchun uni niatsinamid va SPF bilan birga ishlating.', ru: 'Он поддерживает восстановление; для пятен сочетайте его с ниацинамидом и SPF.' } },
    ],
    related: ['teri-turi/quruq', 'muammo/ajinlar', 'tarkib/gialuron-kislotasi', 'muammo/xira-teri'],
  },
  {
    kind: 'tarkib', slug: 'gialuron-kislotasi', match: { text: /hyaluron|gialuron|гиалурон/i }, img: '/img/serum-eucalyptus.jpg', pos: '50% 50%',
    tag: { uz: 'Gialuron kislotasi', ru: 'Гиалуроновая кислота' },
    h1: { uz: 'Gialuron kislotali koreys kosmetikasi', ru: 'Корейская косметика с гиалуроновой кислотой' },
    title: { uz: 'Gialuron kislotali serum va kremlar', ru: 'Гиалуроновая кислота: сыворотки и кремы' },
    description: {
      uz: 'Gialuron kislotasi terini chuqur namlaydi va toʻldiradi. Original koreys serum, toner va kremlar Toshkentda, butun Oʻzbekistonga yetkazib berish bilan.',
      ru: 'Гиалуроновая кислота глубоко увлажняет и наполняет кожу. Оригинальные корейские сыворотки, тонеры и кремы с доставкой по Узбекистану.',
    },
    say: { uz: 'Gialuron kislotasi suvni magnitdek tortadi — lekin uni toʻgʻri surtish kerak.', ru: 'Гиалуроновая кислота притягивает воду как магнит — но наносить её нужно правильно.' },
    body: {
      uz: [
        'Gialuron kislotasi terida tabiiy ravishda bor va oʻz ogʻirligidan bir necha barobar koʻp suvni ushlab tura oladi. Kosmetikada u terini namlab, toʻla va silliq koʻrsatadi; har qanday teri turiga mos.',
        'Muhim qoida: gialuron serumni nam teriga surting va ustidan krem bilan yoping. Quruq havoda kremsiz qolsa, u teridan suv tortishi mumkin. Koreys formulalarida koʻpincha bir nechta molekula oʻlchamli gialuron birga ishlatiladi.',
      ],
      ru: [
        'Гиалуроновая кислота естественно присутствует в коже и способна удерживать воду во много раз больше собственного веса. В косметике она увлажняет кожу, делает её наполненной и гладкой; подходит любому типу кожи.',
        'Главное правило: наносите сыворотку с гиалуроном на влажную кожу и закрывайте кремом. В сухом воздухе без крема она может тянуть воду из кожи. В корейских формулах часто сочетают гиалурон разного молекулярного веса.',
      ],
    },
    steps: [
      { t: { uz: 'Nam teri', ru: 'Влажная кожа' }, d: { uz: 'Yuvgandan keyin yoki tonerdan keyin teri hali nam boʻlsin.', ru: 'После умывания или тонера кожа должна оставаться влажной.' } },
      { t: { uz: 'Gialuron serum', ru: 'Сыворотка с гиалуроном' }, d: { uz: '2–3 tomchi, kuniga bir-ikki marta.', ru: '2–3 капли один-два раза в день.' } },
      { t: { uz: 'Krem bilan yoping', ru: 'Закройте кремом' }, d: { uz: 'Ustidan krem — namlik «qulflanadi». Ertalab SPF.', ru: 'Сверху крем «запечатает» влагу. Утром SPF.' } },
    ],
    avoid: [
      { uz: 'Gialuron serumni quruq teriga surtib, kremsiz qoldirmang.', ru: 'Не наносите гиалурон на сухую кожу и не оставляйте без крема.' },
    ],
    faq: [
      { q: { uz: 'Gialuron kislotasi kislota boʻlgani uchun achishtiradimi?', ru: 'Щиплет ли гиалуроновая кислота, раз это кислота?' }, a: { uz: 'Yoʻq, u eksfoliatsiya qilmaydi — nomi kimyoviy tuzilishidan. Odatda sezgir teri ham yaxshi qabul qiladi.', ru: 'Нет, она не отшелушивает — название связано с химической структурой. Обычно её хорошо переносит даже чувствительная кожа.' } },
      { q: { uz: 'Yogʻli teriga kerakmi?', ru: 'Нужна ли жирной коже?' }, a: { uz: 'Ha, yengil namlik yogʻli teriga ham kerak — gialuron serum ogʻirlik qilmaydi.', ru: 'Да, жирной коже тоже нужно лёгкое увлажнение — сыворотка с гиалуроном не утяжеляет.' } },
      { q: { uz: 'Har kuni ishlatsa boʻladimi?', ru: 'Можно ли каждый день?' }, a: { uz: 'Ha, ertalab va kechqurun.', ru: 'Да, утром и вечером.' } },
    ],
    related: ['teri-turi/quruq', 'tarkib/salyangoz-mutsini', 'muammo/xira-teri', 'muammo/ajinlar'],
  },
  {
    kind: 'tarkib', slug: 'retinol', match: { text: /retinol|retinal\b|ретинол|ретинал/i }, img: '/img/dropper-hand.jpg', pos: '50% 50%',
    tag: { uz: 'Retinol', ru: 'Ретинол' },
    h1: { uz: 'Retinolli koreys kosmetikasi', ru: 'Корейская косметика с ретинолом' },
    title: { uz: 'Retinolli original serum va kremlar', ru: 'Ретинол: корейские сыворотки и кремы' },
    description: {
      uz: 'Retinol ajinlar, notekis rang va kengaygan poralarga qarshi. Yangi boshlovchilar uchun yumshoq koreys retinol vositalari va qoʻllash jadvali. Yetkazamiz.',
      ru: 'Ретинол против морщин, неровного тона и расширенных пор. Мягкие корейские средства с ретинолом для новичков и схема применения. Доставка.',
    },
    say: { uz: 'Retinol — kuchli, lekin sabr talab qiladigan ingredient. Sekin boshlang va SPF ni unutmang.', ru: 'Ретинол — сильный ингредиент, требующий терпения. Начинайте постепенно и не забывайте SPF.' },
    body: {
      uz: [
        'Retinol — vitamin A shakli. U teri yangilanishini tezlashtiradi: vaqt oʻtishi bilan mayda ajinlar, notekis rang va poralar kamroq koʻrinadi. Bu kosmetikadagi eng koʻp oʻrganilgan qarishga qarshi ingredientlardan biri.',
        'Boshlanishda quruqlik, qipiqlanish yoki qizarish boʻlishi mumkin — bu teri koʻnikishi. Shuning uchun past konsentratsiyadan, haftasiga 2 kechadan boshlanadi. Retinol terini quyoshga sezgirroq qiladi: ertalab SPF majburiy.',
      ],
      ru: [
        'Ретинол — форма витамина A. Он ускоряет обновление кожи: со временем мелкие морщины, неровный тон и поры становятся менее заметны. Это один из самых изученных антивозрастных ингредиентов в косметике.',
        'В начале возможны сухость, шелушение или покраснение — кожа привыкает. Поэтому начинают с низкой концентрации и 2 вечеров в неделю. Ретинол повышает чувствительность к солнцу: утром SPF обязателен.',
      ],
    },
    steps: [
      { t: { uz: '1–2-hafta: 2 kecha', ru: '1–2 неделя: 2 вечера' }, d: { uz: 'Quruq toza teriga noʻxatdek miqdor, keyin krem.', ru: 'Горошина на сухую чистую кожу, затем крем.' } },
      { t: { uz: '3–4-hafta: kun ora', ru: '3–4 неделя: через день' }, d: { uz: 'Tirnash boʻlmasa, chastotani oshiring.', ru: 'Если нет раздражения, увеличьте частоту.' } },
      SPF_STEP,
    ],
    avoid: [
      { uz: 'Homiladorlik va emizish davrida ishlatilmaydi.', ru: 'Не используется при беременности и кормлении грудью.' },
      { uz: 'Bir kechada AHA/BHA kislotalari bilan birga surtmang.', ru: 'Не наносите в один вечер с кислотами AHA/BHA.' },
    ],
    faq: [
      { q: { uz: 'Retinolni nechchi yoshdan boshlash mumkin?', ru: 'С какого возраста можно ретинол?' }, a: { uz: 'Odatda 25 yoshdan keyin yoki birinchi mayda chiziqlar paydo boʻlganda. Husnbuzar uchun dermatolog avvalroq tavsiya qilishi mumkin.', ru: 'Обычно после 25 или с появлением первых мелких морщин. При акне дерматолог может рекомендовать раньше.' } },
      { q: { uz: 'Retinol va retinal farqi nima?', ru: 'Чем ретинол отличается от ретиналя?' }, a: { uz: 'Retinal teri ichida faol shaklga tezroq aylanadi, shuning uchun kuchliroq taʼsir qiladi. Yangi boshlovchilar uchun retinol yumshoqroq.', ru: 'Ретиналь быстрее превращается в активную форму, поэтому действует сильнее. Для новичков ретинол мягче.' } },
      { q: { uz: 'Qishda yoki yozda boshlagan maʼqulmi?', ru: 'Когда лучше начинать — зимой или летом?' }, a: { uz: 'Quyosh kamroq boʻlgan kuz-qish qulayroq, lekin har qanday faslda SPF bilan boshlash mumkin.', ru: 'Удобнее осенью-зимой, когда меньше солнца, но с SPF можно начинать в любой сезон.' } },
    ],
    related: ['muammo/ajinlar', 'tarkib/sentella', 'muammo/pigment-doglar', 'tarkib/niatsinamid'],
  },
  {
    kind: 'tarkib', slug: 'salitsil-kislotasi', match: { text: /salicyl|салицил|salitsil|\bbha\b|willow bark/i }, img: '/img/face-light.jpg', pos: '50% 35%',
    tag: { uz: 'Salitsil kislotasi (BHA)', ru: 'Салициловая кислота' },
    h1: { uz: 'Salitsil kislotasi (BHA) bilan koreys kosmetikasi', ru: 'Корейская косметика с салициловой кислотой' },
    title: { uz: 'Salitsil kislotasi (BHA): toner va serumlar', ru: 'Салициловая кислота: тонеры и сыворотки' },
    description: {
      uz: 'Salitsil kislotali (BHA) original koreys tonerlari, serumlari va koʻpiklari: qora nuqta, poralar va husnbuzarga moyil teri uchun. Toshkent boʻylab yetkazamiz.',
      ru: 'Оригинальные корейские тонеры, сыворотки и пенки с салициловой кислотой (BHA): для чёрных точек, пор и кожи, склонной к прыщам. Доставка по Ташкенту.',
    },
    say: { uz: 'BHA yogʻda eriydi va pora ichiga kiradi. Shuning uchun qora nuqta va yogʻli teri uchun asosiy kislota hisoblanadi.', ru: 'BHA растворяется в жире и проникает в поры. Поэтому это главная кислота для чёрных точек и жирной кожи.' },
    body: {
      uz: [
        'Salitsil kislotasi (BHA) teri yuzasidagi oʻlik hujayralarni yumshatadi va pora ichidagi yogʻni eritadi. Koreys vositalarida u odatda past konsentratsiyada boʻladi va centella yoki choy daraxti bilan birga keladi — shuning uchun yumshoqroq ishlaydi.',
        'Uni toner, serum yoki koʻpik shaklida uchratasiz. Boshlash uchun haftasiga 2–3 marta kechqurun yetarli. Kislotali parvarishdan keyin ertalab SPF majburiy.',
      ],
      ru: [
        'Салициловая кислота (BHA) размягчает ороговевшие клетки и растворяет кожный жир внутри пор. В корейских средствах она обычно в мягкой концентрации и в паре с центеллой или чайным деревом — поэтому работает деликатнее.',
        'Встречается в тонерах, сыворотках и пенках. Для начала достаточно 2–3 раз в неделю вечером. После кислот утром SPF обязателен.',
      ],
    },
    steps: [
      { t: { uz: 'Yumshoq tozalash', ru: 'Мягкое очищение' }, d: { uz: 'Past pH li koʻpik yoki BHA li koʻpik.', ru: 'Пенка с низким pH или пенка с BHA.' } },
      { t: { uz: 'BHA toner yoki serum', ru: 'BHA-тонер или сыворотка' }, d: { uz: 'Kechqurun, haftasiga 2–3 marta, keyin namlovchi krem.', ru: 'Вечером 2–3 раза в неделю, затем увлажняющий крем.' } },
      SPF_STEP,
    ],
    avoid: [
      { uz: 'BHA ni bir kechada retinol yoki boshqa kuchli kislota bilan birga ishlatmang.', ru: 'Не сочетайте BHA в один вечер с ретинолом или другими сильными кислотами.' },
      { uz: 'Homiladorlikda kislotali parvarishni shifokor bilan kelishing.', ru: 'Во время беременности кислотный уход согласуйте с врачом.' },
    ],
    faq: [
      { q: { uz: 'BHA va AHA farqi nima?', ru: 'Чем BHA отличается от AHA?' }, a: { uz: 'AHA suvda eriydi va teri yuzasini yangilaydi; BHA yogʻda eriydi va pora ichiga kiradi. Yogʻli teri va qora nuqtaga BHA koʻproq mos.', ru: 'AHA растворяется в воде и обновляет поверхность кожи; BHA растворяется в жире и проникает в поры. Жирной коже и чёрным точкам больше подходит BHA.' } },
      { q: { uz: 'Quruq teriga mosmi?', ru: 'Подходит ли сухой коже?' }, a: { uz: 'Ha, lekin kamroq: haftasiga 1–2 marta va albatta namlovchi krem bilan.', ru: 'Да, но реже: 1–2 раза в неделю и обязательно с увлажняющим кремом.' } },
      { q: { uz: 'Har kuni ishlatsa boʻladimi?', ru: 'Можно ли использовать каждый день?' }, a: { uz: 'Yumshoq BHA koʻpik yoki toner bilan teri koʻnikkandan keyin mumkin. Qizarish yoki achishish boʻlsa, kamaytiring.', ru: 'С мягкой пенкой или тонером — когда кожа привыкнет. При покраснении или жжении используйте реже.' } },
    ],
    related: ['muammo/kengaygan-poralar', 'muammo/husnbuzar', 'teri-turi/yogli', 'tarkib/niatsinamid'],
  },
  {
    kind: 'tarkib', slug: 'guruch', match: { text: /\brice\b|oryza|guruch|рисов|экстракт риса/i }, img: '/img/p-boj-glow.jpg', pos: '50% 50%',
    tag: { uz: 'Guruch ekstrakti', ru: 'Экстракт риса' },
    h1: { uz: 'Guruch ekstrakti bilan koreys kosmetikasi', ru: 'Корейская косметика с экстрактом риса' },
    title: { uz: 'Guruchli original toner, krem va SPF', ru: 'Корейская косметика с экстрактом риса' },
    description: {
      uz: 'Guruch ekstrakti va guruch suvi terini yorqin, silliq va nam qiladi. Beauty of Joseon va boshqa original brendlar. Toshkent va viloyatlarga yetkazamiz.',
      ru: 'Экстракт риса и рисовая вода дают коже сияние, гладкость и увлажнение. Beauty of Joseon и другие оригинальные бренды, доставка по Узбекистану.',
    },
    say: { uz: 'Guruch suvi bilan yuz yuvish — Koreya va Yaponiyada asrlik odat. Endi u zamonaviy formulalarda.', ru: 'Умывание рисовой водой — вековая традиция Кореи и Японии. Теперь она в современных формулах.' },
    body: {
      uz: [
        'Guruch ekstrakti (Oryza Sativa) va fermentlangan guruch suvi tarkibida vitaminlar, aminokislotalar va antioksidantlar bor. Ular terini yumshatadi, namlaydi va rangini yorqinroq qiladi.',
        'Guruch tonerlar, kremlar va quyoshdan himoya vositalarida uchraydi; Beauty of Joseon guruchli SPF va kremlari eng mashhurlardan. Yumshoq ingredient, odatda sezgir teri ham yaxshi qabul qiladi.',
      ],
      ru: [
        'Экстракт риса (Oryza Sativa) и ферментированная рисовая вода содержат витамины, аминокислоты и антиоксиданты. Они смягчают и увлажняют кожу, придают тону сияние.',
        'Рис встречается в тонерах, кремах и солнцезащитных средствах; рисовые SPF и кремы Beauty of Joseon — одни из самых популярных. Мягкий ингредиент, его обычно хорошо переносит даже чувствительная кожа.',
      ],
    },
    steps: [
      { t: { uz: 'Guruchli toner', ru: 'Рисовый тонер' }, d: { uz: 'Tozalashdan keyin 1–2 qatlam.', ru: 'После очищения 1–2 слоя.' } },
      { t: { uz: 'Krem', ru: 'Крем' }, d: { uz: 'Guruchli yoki oddiy namlovchi krem.', ru: 'Рисовый или обычный увлажняющий крем.' } },
      { t: { uz: 'Guruchli SPF', ru: 'Рисовый SPF' }, d: { uz: 'Ertalab oxirgi qadam — yengil, oq iz qoldirmaydi.', ru: 'Последний шаг утром — лёгкий, без белых следов.' } },
    ],
    avoid: [
      { uz: 'Uyda tayyorlangan guruch suvini uzoq saqlamang — unda bakteriyalar koʻpayadi.', ru: 'Не храните домашнюю рисовую воду долго — в ней размножаются бактерии.' },
    ],
    faq: [
      { q: { uz: 'Guruch ekstrakti dogʻlarni ketkazadimi?', ru: 'Убирает ли экстракт риса пятна?' }, a: { uz: 'U rangni yorqinroq qiladi; aniq dogʻlar uchun niatsinamid yoki vitamin C bilan birga va SPF bilan ishlating.', ru: 'Он придаёт сияние; для выраженных пятен сочетайте с ниацинамидом или витамином C и SPF.' } },
      { q: { uz: 'Qaysi teri turiga mos?', ru: 'Какому типу кожи подходит?' }, a: { uz: 'Deyarli hammaga, ayniqsa xira va quruq teriga.', ru: 'Почти всем, особенно тусклой и сухой коже.' } },
      { q: { uz: 'Guruchli SPF oq iz qoldiradimi?', ru: 'Оставляет ли рисовый SPF белые следы?' }, a: { uz: 'Koreys guruchli SPF lari odatda kimyoviy filtrli va yengil — oq iz qoldirmaydi.', ru: 'Корейские рисовые SPF обычно на химических фильтрах и лёгкие — белых следов не оставляют.' } },
    ],
    related: ['muammo/xira-teri', 'muammo/pigment-doglar', 'tarkib/niatsinamid', 'teri-turi/quruq'],
  },
]

export const landingsOf = (kind: LandingKind) => LANDINGS.filter((l) => l.kind === kind)
export const findLanding = (kind: LandingKind, slug: string) => LANDINGS.find((l) => l.kind === kind && l.slug === slug)
export const landingPath = (l: Pick<Landing, 'kind' | 'slug'>) => `/${l.kind}/${l.slug}`

/** catalog concern value -> its landing page (the "Nima bezovta qilyapti?" tabs link here) */
export const CONCERN_PAGE: Record<string, string> = {
  acne: '/muammo/husnbuzar', pores: '/muammo/kengaygan-poralar', pigment: '/muammo/pigment-doglar',
  dryness: '/teri-turi/quruq', wrinkles: '/muammo/ajinlar', dull: '/muammo/xira-teri',
}

/** Text the ingredient patterns look at: name, short lines and the ingredients rich text. */
export function productText(p: { name?: string | null; need?: string | null; summary?: string | null; type?: string | null; ingredients?: unknown }): string {
  const parts: string[] = [p.name ?? '', p.need ?? '', p.summary ?? '', p.type ?? '']
  const walk = (n: unknown) => {
    if (!n || typeof n !== 'object') return
    const o = n as { text?: unknown; children?: unknown; root?: unknown }
    if (typeof o.text === 'string') parts.push(o.text)
    if (o.root) walk(o.root)
    if (Array.isArray(o.children)) o.children.forEach(walk)
  }
  walk(p.ingredients)
  return parts.join(' ')
}

/** Does a product belong on this landing? Concern and skin values are OR-ed. */
export function landingMatches(l: Landing, p: { concerns?: string[] | null; skin?: string[] | null } & Parameters<typeof productText>[0]): boolean {
  const m = l.match
  if (m.concern && (p.concerns ?? []).includes(m.concern)) return true
  if (m.skin && (p.skin ?? []).includes(m.skin)) return true
  if (m.text && m.text.test(productText(p))) return true
  return false
}
