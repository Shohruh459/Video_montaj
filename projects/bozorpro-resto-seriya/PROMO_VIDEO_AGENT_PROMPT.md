# BozorPro — restoran va kafe tanishtiruv videolari: AGENT UCHUN TOPSHIRIQ

> Bu matn — boshqa repodagi Claude Code agenti uchun (Remotion + Pixabay + egasi yuborgan
> rasm/screenvideo). Agent BozorPro loyihasini BILMAYDI. Quyida mahsulot haqiqati, 11 ta
> videoning ssenariysi va har sahnada material manbai berilgan.
> Manba: BozorPro kodi va hujjatlari (QARORLAR Q-35…Q-131, plans.py). Hamma imkoniyat tekshirilgan.

---

## 0. Sen kimsan va nima qilasan

Sen Remotion bilan tanishtiruv videolari yasaydigan agentsan. Maqsad: **«BozorPro restoran
va kafe uchun nimalarni taqdim etadi»** nomli video to'plam (11 ta qisqa video). Auditoriya —
O'zbekistonning kichik va o'rta restoran/kafe egalari (asosiy hudud: Zarafshon, Navoiy
viloyati). Ular texnik emas: tilimiz oddiy, jumlalar qisqa, jargonsiz.

**Ish tartibi (har video uchun):**
1. Shu faylning tegishli bo'limini o'qi.
2. Material rejasini tuz: qaysi sahna Pixabay'dan, qaysi biri Shohruhning screenvideosidan.
3. Shohruhga kerakli screenvideolar ro'yxatini BIR MARTA ber (har biri uchun: nima ochish,
   qaysi qurilma, qancha davom etsin — quyida yozilgan). Kelmagan material o'rniga
   zaglushka (kulrang ramka + «SCREEN KUTILMOQDA») qo'yib, qolganini yig'ib tur.
4. Remotion kompozitsiyasini yig', oldindan ko'rish (still) chiqar, Shohruhga ko'rsat.
5. Tasdiqdan keyin render.

Hech narsani o'zing o'ylab topma. Bu faylda yo'q imkoniyatni videoga qo'shma.

---

## 1. Mahsulot haqida qisqa (haqiqat)

**BozorPro** — o'zbek savdogarlari uchun marketplace + ERP. Restoran uchun u quyidagilarni
bitta tizimda beradi:

| Qism | Nima | Qaysi qurilma |
|---|---|---|
| **Kassa** | Stollar, hisob yopish, olib ketish, yetkazish, smena | Kompyuter / planshet / telefon |
| **Afitsiant ekrani** | Stol tanlash, buyurtma yozish, ochiq hisob | Telefon (PIN bilan kirish) |
| **Stol QR menyusi** | Mehmon telefonida menyu, buyurtma | Telegram Mini App |
| **Oshxona printerlari** | Buyurtma oshxona/bar printeriga o'zi chiqadi | Termal printer |
| **Ombor** | Masalliq, kirim, texnologik karta, food-cost | Kompyuter (panel) |
| **Panel (egasi)** | Hisobot, moliya, xodim, sozlama | Kompyuter / telefon |
| **Mini App (xaridor)** | Do'kon, menyu, onlayn buyurtma, Reels, xarita | Telegram |

Manzillar: panel — **app.bozorpro.uz**, xaridor Mini App — **mini.bozorpro.uz**, bot —
**t.me/BozorProUzBot**, sayt — bozorpro.uz.

**Sinov:** yangi do'kon **30 kun BEPUL, Biznes tarifining BARCHA imkoniyatlari** ochiq
(Kassa qurilmasi 3 tagacha). Videolarda faqat «30 kun tekin sinov» deyiladi.

### Aytish MUMKIN EMAS (qat'iy)
- Narxlar, so'm summalar, tarif narxlari — **aytilmaydi va yozilmaydi** (o'zgaradi).
- Soxta raqamlar va da'volar: «1000+ restoran», «savdo 2 barobar oshadi», «foyda +30%»,
  soxta sharh, soxta mijoz ismi — **taqiqlangan**.
- **«Raqobat»**: mahsulotda restoranlar o'rtasida raqobat/reyting-jang funksiyasi **YO'Q**.
  «Raqobat bilan savdo qiziqroq» degan jumla ishlatilmaydi. Faqat tasdiqlangan: mijozlar
  do'konga **baho va sharh** qoldiradi, Reels va xaritada restoran ko'rinadi.
- «Tez orada» / rejadagi narsa (kuryer tizimi, yuz terminali, Google bilan kirish) — aytilmaydi.
- Hech qachon: tannarx (`cost_price`), PIN, parol, token, to'lov kalitlari, haqiqiy
  mijoz telefoni ekranda ko'rinmasin. Pixabay kadrlarida begona brend logotipi ko'rinsa — olma.

---

## 2. Umumiy dizayn va texnik qoidalar

- **Format:** asosiy **9:16 (1080×1920)** — Telegram, Instagram, Reels. Qo'shimcha **16:9
  (1920×1080)** — sayt uchun. 30 fps. Har video 25–45 soniya (umumiy ko'rinish 50–60 s).
- **Brend:** to'q yashil `#0F6E56` (asosiy), yorqin yashil `#1D9E75` (faqat belgi/katta raqam),
  matn yashili `#157A5C`, oltin urg'u, krem fon, to'q matn `#1A1A1A`, ikkinchi matn `#66736E`.
  Logo — Shohruh bergan fayl (`logo-c.svg`). Rasm ichida matn yo'q; **hamma matn Remotion'da**.
- **Tipografiya:** yirik, qalin sarlavha; ekranda bir vaqtda ≤ 2 qator, har qator ≤ 6 so'z.
  Matn kamida 64 px (9:16). Fon bilan kontrast yetarli (och fonda to'q matn).
- **Til:** o'zbekcha, LOTIN yozuvi. Apostrof to'g'ri: o'zbek, g'oya, qo'shimcha. «Ro'yxat»,
  «Do'kon», «Yetkazish». Rus/ingliz so'z faqat ilovada shunday yozilgan bo'lsa (Kassa, PIN, QR).
- **Diktor matni:** har video bo'limida «Diktor» qatorlari berilgan — ular sahna vaqtiga
  moslab bo'lingan. Ovoz va uni sozlash allaqachon tayyor, shu qatorlarni ishlat; o'zgartirma.
  Ekran matni (sarlavha) diktor bilan bir xil EMAS — qisqaroq, kalit so'zli.
- **Telefon ramkasi:** Mini App va afitsiant ekrani vertikal telefon ramkasida; Kassa va
  panel — noutbuk/monitor ramkasida. Ekran yozuvi ramkaga siqilib, matni o'qiladigan bo'lsin
  (zarur joyni kattalashtir — Remotion zoom/pan).
- **Animatsiya:** yumshoq (spring), 12–20 kadrlik o'tishlar; sahnalar orasida keskin kesish
  yoki oddiy fade. Pixabay kadrlariga sekin zoom (Ken Burns), 5–8% dan ko'p emas.
- **Pixabay:** faqat bepul video; qidiruv so'zlari har sahnada berilgan. Tanlash qoidasi:
  yuzlar aniq ko'rinmasin yoki umumiy reja; brend yozuvlari yo'q; 4K emas, 1080p yetarli;
  vertikal bo'lmasa — markazdan kesib 9:16 ga to'g'rila. Har kadr ≤ 4 s.
- **Screenvideo:** Shohruhdan keladi. Kelganda: kerakli qismini kes, tezlashtir (1.5–2×
  bo'sh kutish joylarini), kursor/bosish effektini qo'sh, kerak joyga aylana-urg'u qo'y.
  Yozuv mazmuni bu fayldagi tavsifga mos kelmasa — Shohruhga ayt, o'zing taxmin qilma.
- **Oxirgi sahna (har videoda):** logo + «30 kun tekin sinab ko'ring» + `t.me/BozorProUzBot`
  (yoki app.bozorpro.uz). 3–4 soniya.

---

## 3. Shohruhdan screenvideo so'rash qoidasi

Agent Shohruhga quyidagicha ro'yxat beradi (har video uchun alohida, aniq):
`№ — nom — qurilma — qadamlar — davomiylik`. Umumiy talablar:
- Faqat **sinov do'koni** (haqiqiy mijoz ma'lumoti yo'q). 6–10 ta chiroyli taom, rasmlari bilan.
- Telefon yozuvi: vertikal, 1080×1920 yoki undan yuqori, qo'l sekin harakatlansin.
- Kompyuter yozuvi: 1920×1080, brauzer 100% masshtab.
- Ekranda **PIN, parol, token, tannarx, Click/Payme kalitlari ko'rinmasin**.
- Har yozuv 20–40 s, tez-tez to'xtab, aniq bosishlar bilan.

---

# VIDEOLAR

Tartib (ustuvorlik): **V1 → V2 → V4 → V6 → V3 → V9 → V10 → V5 → V7 → V8 → V11**.
(V1 va V11 — bosh va yakuniy; qolganlari mavzuli.)

---

## V1. BozorPro restoran va kafe uchun — umumiy ko'rinish (50–60 s)

**Maqsad:** egasi bir daqiqada «bu menga nima beradi» ni tushunsin.
**Kalit g'oya:** zal, oshxona, yetkazish, hisob — bitta tizim.

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Gavjum restoran zali, ofitsiant stol oralab yuribdi | Pixabay: `restaurant waiter serving`, `busy restaurant interior` | «Restoran yuritish oson emas» |
| 4–8 | Oshxona, pazanda kazanda ovqat pishiryapti | Pixabay: `chef cooking kitchen`, `plov cooking` | «Stol. Oshxona. Hisob. Ombor.» |
| 8–14 | Mehmon telefonida stol QR-ni skanerlaydi, menyu ochiladi | Screenvideo S2-1 (V2) + Pixabay `scan qr code phone` | «Stol QR menyusi» |
| 14–20 | Afitsiant telefonida stol va buyurtma | Screenvideo S3-1 (V3) | «Afitsiant — telefonda» |
| 20–26 | Oshxona printeri chek chiqaradi | Pixabay: `thermal receipt printer`, `kitchen order ticket` + Screenvideo S5-1 | «Buyurtma oshxonaga o'zi boradi» |
| 26–32 | Kassa: stollar ro'yxati, hisobni yopish | Screenvideo S4-1 (V4) | «Kassa: hisob bir bosishda» |
| 32–38 | Ombor va hisobot grafiklari | Screenvideo S7-1, S9-1 | «Ombor va hisobot» |
| 38–44 | Yetkazish: kuryer, telefonda buyurtma | Pixabay: `food delivery courier`, `delivery scooter` + Screenvideo S6-1 | «Yetkazish va olib ketish» |
| 44–52 | Logo, «30 kun tekin» | Remotion | «30 kun tekin sinab ko'ring» |

**Diktor:** «Restoran yuritishda ko'p ish bor: stol, oshxona, hisob, ombor. BozorPro hammasini
bitta tizimga yig'adi. Mehmon stoldan QR orqali menyuni ko'radi. Afitsiant buyurtmani
telefonda yozadi. Oshxona chekni o'zi oladi. Kassada hisob tez yopiladi. Egasi esa hisobot
va omborni bir joyda ko'radi. Yetkazish va olib ketish ham shu yerda. Birinchi 30 kun tekin.»

---

## V2. Stol QR menyusi — mehmon o'zi menyuni ko'radi (30–40 s)

**Haqiqat (tekshirilgan):**
- Har stolga QR kartochka chop etiladi (Sozlamalar → Stollar → «barchasini chop etish»).
- QR skanerlansa Telegram bot orqali Mini App'da shu stolning menyusi ochiladi (`/table/…`).
- Menyuda kategoriyalar, rasm, narx, savat; mehmon savat tuzadi.
- **Standart rejim («afitsiant ruxsati bilan»):** mehmon buyurtmani o'zi hisob ochmasdan
  yubora olmaydi. Afitsiant stolga hisob ochadi va mehmonga **4 xonali stol kodini** aytadi;
  mehmon kodni kiritib buyurtma yuboradi. Kod har hisob uchun yangi, hisob yopilganda yo'qoladi.
  (Bu begona odam masofadan buyurtma bermasligi uchun.) Rejimlar: faqat menyu / afitsiant
  ruxsati bilan / erkin.
- Buyurtma darhol oshxona printeriga tushadi.

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Mehmonlar stolda o'tiribdi, menyu qog'ozi yo'q | Pixabay: `friends restaurant table`, `family dinner restaurant` | «Menyu kutish kerakmi?» |
| 4–9 | Stolda QR kartochka, telefon uni skanerlaydi | Pixabay: `scan qr code table phone` | «Stoldagi QR» |
| 9–18 | Mini App'da menyu: kategoriyalar, taom kartochkasi, savatga qo'shish | **Screenvideo S2-1** | «Menyu telefonda» |
| 18–26 | Stol kodini kiritish → «Buyurtma yuborildi» | **Screenvideo S2-2** | «Afitsiant bergan kod» |
| 26–32 | Oshxonada chek chiqadi | Pixabay `kitchen printer ticket` | «Oshxonaga darhol» |
| 32–38 | Logo + CTA | Remotion | «30 kun tekin» |

**Diktor:** «Stolda QR bor. Mehmon uni skanerlaydi va menyuni telefonida ko'radi. Taomni
tanlaydi, afitsiant bergan kodni kiritadi, buyurtma yuboriladi. Chek oshxonaga o'zi chiqadi.
Begona odam masofadan buyurtma bera olmaydi — kod faqat stoldagilarga beriladi.»

**Shohruhdan:**
- **S2-1** (telefon, Telegram): stol QR'ini skanerlab menyuni oching; kategoriyani
  almashtiring, bitta taomni oching, savatga 2 ta qo'shing. 25 s.
- **S2-2** (telefon): savatni oching → «Buyurtma» → stol kodini kiriting (kodni oldindan
  afitsiant ekranidan oling) → yuborildi ekrani. 20 s. Kodning o'zi yozuvda ko'rinsa ham
  bo'ladi (u bir martalik).

---

## V3. Afitsiant ekrani — buyurtma telefonda (30–40 s)

**Haqiqat:**
- Afitsiant xodim QR → **4 xonali PIN** bilan kiradi (token 24 soat).
- Stollar ro'yxati: bo'sh va **band stollar (sariq)**, band stolda summa ko'rinadi.
- Zonalar (zal / kabina / terrasa) bo'yicha chiplar: «Hammasi · band/jami».
- Stolni tanlab taom qo'shadi, izoh yozadi. Birinchi buyurtmada hisob **o'zi ochiladi**
  («ochiq hisob»): mehmon bir necha marta buyurtma beradi, hisob oxirida yopiladi.
- Hisobni yopishning ikki yo'li: **«To'landi va yop»** yoki **«Yop, to'lov kassada»**
  (stol darhol bo'shaydi — yangi mehmon o'tirishi mumkin).
- Taom oshxonaga yuborilgach faqat KAMAYTIRISH/O'CHIRISH mumkin; prechekdan keyin
  o'chirish — alohida ruxsat va egasiga Telegram xabari.

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Afitsiant bloknot bilan yuguradi | Pixabay `waiter taking order` | «Qog'ozdagi buyurtma — xato va kechikish» |
| 4–10 | PIN bilan kirish (raqamlar yashirin) | **Screenvideo S3-1** | «PIN bilan kirish» |
| 10–18 | Stollar, zona chiplari, band stol sariq | S3-1 davomi | «Band va bo'sh stollar» |
| 18–27 | Taom qo'shish, izoh, yuborish | **Screenvideo S3-2** | «Buyurtma — 3 bosishda» |
| 27–34 | Ochiq hisob: «To'landi va yop» / «Yop, to'lov kassada» | **Screenvideo S3-3** | «Stol darhol bo'shaydi» |
| 34–40 | Logo + CTA | Remotion | |

**Diktor:** «Afitsiant telefoni orqali PIN bilan kiradi. Band stollar sariq rangda, summasi
ko'rinib turadi. Taomni tanlaydi, izoh qo'shadi, yuboradi. Hisob stolga o'zi ochiladi.
Mehmon ketayotganda hisob yopiladi — yoki to'lovni kassaga qoldirib, stolni darrov bo'shatish mumkin.»

**Shohruhdan:** S3-1: afitsiant ekrani (telefon): kirish → stollar ro'yxati (PIN raqamlari
yozuvga TUSHMASIN — yozuvni PIN kiritilgandan keyin boshlang yoki PIN qismini kesamiz).
S3-2: band bo'lmagan stol → 3 ta taom → izoh → yuborish. S3-3: hisob ekrani → ikkala
yopish tugmasi ko'rinsin, birini bosing. Har biri 20–25 s.

---

## V4. Kassa — stollar va hisobni yopish (35–45 s)

**Haqiqat:**
- Kassa tablari (restoranda): **Stollar**, **Olib ketish**, **Yetkazish**, **Buyurtmalar**.
- Stollar: zona chiplari, band stol summasi va ochilgan vaqt; stolni bosib hisobni ko'radi,
  taom qo'shadi/kamaytiradi.
- **Prechek** — mehmonga yopishdan oldin chop etiladigan hisob.
- **Xizmat haqi** foizi (zonaga qarab farq qilishi mumkin) — hisob ochilganda qotadi;
  jami xizmat haqi bilan avtomatik.
- Yopish — 6 ta katta tanlov: **Naqd · Terminal · Click · Payme · Aralash · Qarzga**.
  Aralash — bir hisobni bir necha usulda (masalan ikki kishi naqd + karta).
- Smena: ochish/yopish, Z-hisobot; to'lanmagan stol bor bo'lsa smena yopilmaydi.
- Kassir egasi tasdiqlagan **qurilmada** va o'z PIN'i bilan kiradi.

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Mehmon kassa oldida kutadi | Pixabay `cashier restaurant payment` | «Hisob yopish uzoq cho'zilmasin» |
| 4–12 | Stollar tabi: zona chiplari, band stol, summa | **Screenvideo S4-1** | «Hamma stol ko'z oldingizda» |
| 12–20 | Stolni ochish, hisob, prechek tugmasi | **Screenvideo S4-2** | «Prechek — mehmonga» |
| 20–30 | Yopish oynasi: 6 usul, «Aralash» ni tanlash | **Screenvideo S4-3** | «Naqd · Karta · Click · Payme · Aralash» |
| 30–36 | Chek chiqadi | Pixabay `receipt printing` | «Chek tayyor» |
| 36–42 | Logo + CTA | Remotion | |

**Diktor:** «Kassada barcha stollar bir ekranda. Band stolni bossangiz — hisob, taomlar,
xizmat haqi. Avval prechek chop etiladi. Keyin to'lov: naqd, terminal, Click, Payme —
yoki aralash. Hisob yopiladi, chek chiqadi, stol bo'shaydi.»

**Shohruhdan:** (kompyuter, Kassa) S4-1: «Stollar» tabi, zona chiplari bosiladi. S4-2:
band stol → hisob oynasi → «Prechek». S4-3: «Yopish» → 6 usul ko'rinadi → «Aralash»
(2 usulga bo'ling) → tasdiq. Har biri 20–30 s.

---

## V5. Oshxona va bar printerlari — buyurtma o'zi yo'naltiriladi (25–35 s)

**Haqiqat:**
- Bir nechta printer (**stansiya**): Oshxona, Bar, Sovuq taomlar, Konditer… Taom
  kategoriyasi stansiyaga bog'lanadi: ichimlik — barga, issiq taom — oshxonaga.
- Oshxona cheki **narxsiz**, stol raqami KATTA shriftda; mijoz izohi chekda bor.
- Taom bekor bo'lsa — **«BEKOR» cheki** avtomatik chiqadi (oshxona bilmasdan pishirmasin).
- Printer do'kon kompyuteridagi kichik **chek agenti** (Windows ilovasi «BOZOR Kassa») orqali ishlaydi.
- Printer o'chiq bo'lsa boshqalari kutib qolmaydi; chiqmagan cheklar Kassa'da ko'rinadi va qayta chop etiladi.

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–5 | Oshxonada shovqin, qog'oz buyurtmalar | Pixabay `busy kitchen chefs`, `kitchen order tickets` | «Buyurtma adashmasin» |
| 5–13 | Ikki printer: oshxona va bar, har biri o'z cheki | Pixabay `receipt printer` ×2 + **Screenvideo S5-1** | «Har taom o'z joyiga» |
| 13–21 | Chek ichi: stol raqami katta, narx yo'q | **Rasm R5-1** (chek fotosi) | «Stol raqami — katta» |
| 21–28 | «BEKOR» cheki | R5-2 | «Bekor bo'lsa — chek ham keladi» |
| 28–34 | Logo + CTA | Remotion | |

**Diktor:** «Buyurtma kelganda har taom o'z printeriga boradi: issiq taom oshxonaga,
ichimlik barga. Chekda stol raqami katta, narx yo'q. Taom bekor bo'lsa — oshxonaga
«bekor» cheki chiqadi. Hech narsa adashmaydi.»

**Shohruhdan:** S5-1 (kompyuter): Sozlamalar → «Chek printeri»/stansiyalar bo'limi (token
YASHIRIN holda!) — stansiyalar ro'yxati va kategoriyaga bog'lash. R5-1, R5-2: oshxona
chekining va BEKOR chekining aniq fotosi (stol raqami ko'rinsin). 

---

## V6. Onlayn buyurtma — yetkazish va olib ketish (35–45 s)

**Haqiqat:**
- Restoran Mini App'da (Telegram) o'z menyusi bilan chiqadi; xaridor taom tanlaydi.
- Yetkazish — **joylashuv majburiy** (xaritadan nuqta); olib ketish ham bor. Yetkazish
  narxi va ish vaqti do'kon sozlamasida.
- Egasi buyurtmani Kassa'ning «Buyurtmalar» tabida ko'radi (yangi buyurtmada belgi va ovoz),
  holatni o'zgartiradi: qabul → yetkazilmoqda → tayyor.
- Kassa'dan o'zi ham «Soboy» / «Dostavka» buyurtma yozish mumkin (telefonda gaplashgan mijoz) —
  dostavkada manzil va telefon majburiy.
- Xaridor sevimli buyurtmani qayta buyurtma qiladi, manzillarini saqlaydi; keyin baho qo'yadi.

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Odam divanda telefonda | Pixabay `man phone sofa ordering food` | «Uydan buyurtma» |
| 4–14 | Mini App: restoran sahifasi, menyu, savat | **Screenvideo S6-1** | «Telegram'da restoraningiz» |
| 14–20 | Manzil/joylashuv, to'lov, «Buyurtma berish» | **Screenvideo S6-2** | «Joylashuv bilan» |
| 20–28 | Kassa: yangi buyurtma belgisi, «Buyurtmalar» tabi, holat o'zgaradi | **Screenvideo S6-3** | «Buyurtma kassada» |
| 28–34 | Kuryer motoroller / eshik oldida paket | Pixabay `food delivery courier`, `delivery bag door` | «Yetkazish» |
| 34–40 | Logo + CTA | Remotion | |

**Diktor:** «Restoraningiz Telegram'da. Mijoz menyuni ko'radi, taom tanlaydi, manzilini
xaritadan belgilaydi. Buyurtma kassaga tushadi — belgi va ovoz bilan. Siz qabul
qilasiz, holatini o'zgartirasiz. Telefonda gaplashgan mijozni ham kassadan yozib qo'ysangiz bo'ladi.»

**Shohruhdan:** S6-1/2: telefon, Telegram Mini App: restoran → 2 taom → savat → yetkazish
(joylashuv) → yuborish. S6-3: Kassa (kompyuter): «Buyurtmalar» tabi, yangi buyurtma → holatni
o'zgartirish tugmasi. Mijoz telefoni/manzili haqiqiy bo'lmasin (test ma'lumot).

---

## V7. Ombor va texnologik karta — nima qancha ketdi (35–45 s)

**Haqiqat:**
- **Masalliq** (go'sht, guruch, yog'…) alohida ro'yxat: qoldiq, birlik, o'rtacha tannarx.
- **Kirim**: ta'minotchidan tovar kirimi; **ta'minotchilar** ro'yxati va ularga to'lov.
- **Texnologik karta:** taom nimadan iborat (masalan 1 porsiya plov = guruch, go'sht, yog'
  gramm/ml hisobida). Taom sotilganda masalliq **avtomatik** ombordan chiqadi.
- **Food-cost belgisi:** tannarxning narxga ulushi — me'yorda (≤ 35%), yuqori (≤ 45%),
  juda yuqori. (Egasi uchun; xaridor va kassir ko'rmaydi.)
- Taomga «Bor / Tugadi» tugmasi (kassada tez belgilash); **porsiya soni** (stop-list):
  masalan kunlik 30 porsiya — tugagach taom avtomatik sotuvdan tushadi.
- «Kam qolgan mahsulotlar» ro'yxati va ogohlantirish; ombor daftari (har o'zgarish izi).

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Sabzi, go'sht, guruch — masalliqlar | Pixabay `vegetables meat rice ingredients`, `kitchen storage` | «Masalliq qayerga ketyapti?» |
| 4–12 | Ombor sahifasi: masalliqlar, qoldiq | **Screenvideo S7-1** | «Ombor — hammasi hisobda» |
| 12–22 | Texnologik karta: taom → masalliq gramm | **Screenvideo S7-2** | «Taom = masalliqlar» |
| 22–28 | Sotuv → qoldiq kamayadi (yonma-yon) | S7-2 davomi/montaj | «Sotilsa — avtomatik chiqadi» |
| 28–34 | Food-cost belgisi, «Tugadi» va porsiya soni | **Screenvideo S7-3** | «Foyda aniq ko'rinadi» |
| 34–40 | Logo + CTA | Remotion | |

**Diktor:** «Masalliq qayerga ketdi — endi bilasiz. Ombor bo'limida har masalliq, qoldig'i va
tannarxi. Texnologik kartada taom nimadan iborat ekani yoziladi. Taom sotilganda masalliq
omborda o'zi kamayadi. Tannarxning narxga ulushi rang bilan ko'rinadi. Taom tugasa —
bir bosishda «Tugadi».»

**Shohruhdan:** S7-1/2/3 (kompyuter): Ombor → Masalliqlar; Kartalar (1 ta taom,
masalliqlari bilan); Mahsulotlar'da food-cost belgisi. **Tannarx faqat shu egasi ekranida
ko'rinadi — video ommaviy, shuning uchun raqamlarni o'zgartirilgan (test) qiymat bilan
yozing, haqiqiy tannarx emas.**

---

## V8. Xodimlar va nazorat — ishonch va tartib (30–40 s)

**Haqiqat:**
- Xodim rollari: **afitsiant**, **kassir**, boshqa xodim. Har xodim o'z **PIN**i bilan kiradi;
  PIN bazada ochiq saqlanmaydi, egasi uni faqat yaratilganda bir marta ko'radi.
- **Ruxsatlar** egasi tomonidan beriladi/olinadi: qarzga sotish, qaytarish, narxni
  o'zgartirish (chegirma), prechekdan keyin taomni o'chirish, kassadan pul chiqarish,
  tovar kirimi, onlayn buyurtmalar. Ruxsat o'chirilsa — keyingi bosishdayoq kuchga kiradi.
- **Kassa qurilmasi** egasi tasdiqlagan bo'lishi shart; begona qurilmadan kirib bo'lmaydi.
- **Davomat:** «Keldim / Ketdim» (Kassa PIN ekranida); smena ochishda kim ishda.
- **Oylik varag'i** va **afitsiant foizi** (stol bo'yicha) avtomatik hisoblanadi.
- Firibgarlikka qarshi: mehmonga prechek berilgach taom o'chirilsa/kamaytirilsa — ruxsat
  kerak va **egasiga Telegram'ga xabar** keladi.

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Restoran jamoasi, xodimlar | Pixabay `restaurant staff team`, `waiters team` | «Xodimlarga ishonasizmi?» |
| 4–12 | Xodimlar ro'yxati, rol, ruxsatlar katakchalari | **Screenvideo S8-1** | «Kim nimani qila oladi» |
| 12–19 | Davomat: kim ishda | **Screenvideo S8-2** | «Davomat» |
| 19–27 | Oylik varag'i / afitsiant foizi | S8-2 davomi | «Oylik o'zi hisoblanadi» |
| 27–33 | Telegram'da «prechekdan keyin taom o'chirildi» ogohlantirishi | **Rasm R8-1** (Telegram skrinshoti) | «Shubhali amal — darhol xabar» |
| 33–39 | Logo + CTA | Remotion | |

**Diktor:** «Har xodim o'z PIN'i bilan kiradi. Kim nima qila olishini siz belgilaysiz:
chegirma, qaytarish, pul chiqarish. Davomat va oylik avtomatik. Mehmonga hisob berilgandan
keyin kimdir taomni o'chirsa — sizga darhol Telegram'da xabar keladi.»

**Shohruhdan:** S8-1: Xodimlar sahifasi (PIN yaratish oynasi YASHIRIN). S8-2: Davomat va
Oylik tablari. R8-1: egasining Telegramidagi shunday ogohlantirish skrinshoti (mijoz
ismlari yashirilgan).

---

## V9. Hisobot va moliya — foyda ko'z oldingizda (35–45 s)

**Haqiqat:**
- **Dashboard:** bugungi tushum, ochiq stollar, to'lov kutayotgan hisoblar.
- **Hisobotlar:** to'lov usullari bo'yicha, eng ko'p sotilgan taomlar, **sotilmay yotgan
  tovar** (30/60/90 kun), chegirmalar.
- **Moliya:** xarajatlar, kassadan chiqim, **foyda va zarar (P&L)**, oylik hisobot
  (chop etish va CSV).
- **Smena Z-hisobot** (kassa yopilganda chop etiladi).
- **Ertalabki Telegram xulosa:** egasiga har ertalab kecha natijasi.
- Egasi bir nechta filial/do'konni bitta hisobdan boshqara oladi.

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Egasi kechqurun daftar bilan hisoblaydi | Pixabay `man calculating papers night`, `accounting notebook` | «Kun oxirida hisob-kitob» |
| 4–13 | Dashboard | **Screenvideo S9-1** | «Bugun nima bo'ldi» |
| 13–22 | Hisobotlar: to'lov usullari, eng ko'p sotilgan taomlar | **Screenvideo S9-2** | «Qaysi taom ko'p sotiladi» |
| 22–30 | Moliya: P&L | **Screenvideo S9-3** | «Foyda va zarar» |
| 30–36 | Telegram'da ertalabki xulosa | **Rasm R9-1** (skrinshot) | «Ertalab — telefonda» |
| 36–42 | Logo + CTA | Remotion | |

**Diktor:** «Kun oxirida daftar kerak emas. Dashboard bugungi savdoni ko'rsatadi.
Hisobotlarda qaysi taom ko'p sotilgani, qaysi biri yotib qolgani ko'rinadi. Moliya bo'limida
xarajat va foyda. Ertalab esa kechagi natija Telegram'ga o'zi keladi.»

**Shohruhdan:** S9-1/2/3 (kompyuter, panel, test ma'lumot bilan to'ldirilgan oy): Dashboard,
Hisobotlar, Moliya → Foyda va zarar. R9-1: Telegram ertalabki xulosa skrinshoti.
Raqamlar test bo'lsin, haqiqiy do'kon summasi emas.

---

## V10. Mijoz jalb qilish — Xarita, Reels, obunachilarga xabar (30–40 s)

**Haqiqat (tarifga bog'liq: sinov davrida hammasi ochiq):**
- **Xarita:** do'kon/restoran xaritada va do'konlar ro'yxatida chiqadi, yaqinlik bo'yicha.
- **Reels:** taom videosi va rasmlaridan lenta; xaridor bosh sahifadan ko'radi va to'g'ri
  buyurtmaga o'tadi. Videolar tekshiruvdan (moderatsiya) o'tadi.
- **Obunachilarga xabar:** restoran obunachilariga aksiya/yangi taom haqida xabar
  yuboradi (yuborish oynasi 09:00–21:00, oylik kvota bor).
- **Sharh va baho:** buyurtmadan keyin xaridor baho qo'yadi; egasi «Sharhlar» sahifasida ko'radi.
- **Tez kiritish:** menyuni rasmdan/ro'yxatdan tez kiritish (mahsulotlarni ommaviy qo'shish).

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Yo'lda odam qayerda ovqatlanishni qidiradi | Pixabay `man walking street phone`, `hungry search food phone` | «Mijoz sizni qanday topadi?» |
| 4–12 | Xarita: restoran belgisi | **Screenvideo S10-1** | «Xaritada» |
| 12–21 | Reels lentasi: taom videosi, «Batafsil/Xarid qilish» | **Screenvideo S10-2** | «Reels — ishtahani ochadi» |
| 21–28 | Obunachilarga xabar yuborish | **Screenvideo S10-3** | «Obunachilarga aksiya» |
| 28–33 | Sharhlar, yulduzcha baholar | **Screenvideo S10-4** | «Mijoz bahosi» |
| 33–39 | Logo + CTA | Remotion | |

**Diktor:** «Mijoz sizni qanday topadi? Xaritada. Reels lentasida — taom videosi
ishtahani ochadi va bir bosishda buyurtmaga o'tadi. Aksiya bo'lsa — obunachilarga
xabar yuborasiz. Mijozlar baho qoldiradi — yaxshi xizmat ko'rinib turadi.»

**Shohruhdan:** S10-1/2/4 telefon (Mini App): Xarita, Reels, restoran sharhlari. S10-3
kompyuter: «Obunachilarga xabar» sahifasi, tayyor matn yozilgan holat. Sharhlar uchun
**faqat haqiqiy yoki test ma'lumot**; soxta mijoz ismlari ishlatilmasin.

---

## V11. Qanday boshlash — 30 kun tekin sinov (25–35 s)  ← yakuniy

**Haqiqat:**
- Yangi do'kon **30 kun Biznes tarifi bilan BEPUL** (barcha imkoniyat ochiq), kartasiz
  boshlash haqida **aytilmaydi** (tekshirilmagan). Faqat «30 kun tekin».
- Do'kon yaratish — qadamma-qadam usta (**ShopWizard**): turi (restoran), nom, manzil, ish vaqti.
- Keyin: menyu kiritish, stollar yaratish va QR chop etish, xodim qo'shish, printer ulash.
- Kassa Windows ilovasi va telefon/planshet — bir hisob bilan.
- Yordam kerak bo'lsa — Telegram bot / jamoa.

| Vaqt | Ko'rinish | Manba | Ekran matni |
|---|---|---|---|
| 0–4 | Restoran egasi telefonga qaraydi, jilmayadi | Pixabay `restaurant owner smiling phone` | «Boshlash oson» |
| 4–13 | Do'kon yaratish ustasi (tur «Restoran») | **Screenvideo S11-1** | «1. Restoraningizni yarating» |
| 13–19 | Menyu va stollar qo'shish | S11-2 | «2. Menyu va stollar» |
| 19–24 | Stol QR chop etish, xodim qo'shish | S11-3 | «3. QR va xodimlar» |
| 24–30 | Logo, «30 kun tekin sinab ko'ring», bot manzili | Remotion | «t.me/BozorProUzBot» |

**Diktor:** «Boshlash oson. Restoraningizni yarating, menyuni kiriting, stollarni qo'shing,
QR'ni chop eting, xodimlarni taklif qiling. Birinchi 30 kun — tekin. BozorPro'ni sinab ko'ring.»

**Shohruhdan:** S11-1/2/3 (kompyuter): yangi do'kon ustasi (test do'kon), Mahsulotlar'ga
bitta taom qo'shish, Sozlamalar → Stollar → QR. Telefon raqami/manzil — test.

---

## 4. Yakuniy tekshiruv ro'yxati (har video render qilishdan oldin)

- [ ] Ekranda narx, soxta raqam, «raqobat», «1000+», kafolatlangan foyda yo'q
- [ ] PIN, token, parol, tannarx, to'lov kalitlari, haqiqiy telefon ko'rinmaydi
- [ ] Matn o'zbek LOTIN, apostroflar to'g'ri, 9:16 da kamida 64 px
- [ ] Pixabay kadrlarida begona brend/logotip/yozuv yo'q
- [ ] Har sahna diktor matniga vaqt bo'yicha mos
- [ ] Oxirgi sahna: logo + «30 kun tekin» + `t.me/BozorProUzBot`
- [ ] Faylga ism: `bozorpro-resto-V#-nomi-9x16.mp4` va `...-16x9.mp4`
- [ ] Shohruhga qaysi material hali KUTILAYOTGANI ro'yxati berildi

## 5. Savol bo'lsa

Bu fayldagi haqiqatga zid yoki aniq bo'lmagan joyda — o'zing taxmin qilma, Shohruhdan so'ra.
Hozirgi mahsulotda yo'q funksiyani videoga qo'shishdan ko'ra, sahnani qisqartir.
