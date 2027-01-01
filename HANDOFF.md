# HANDOFF — loyiha holati (har yangi sessiya BIRINCHI shuni o'qisin)

Yangilangan: 2026-10-10. Foydalanuvchi o'zbekcha gaplashadi (lotin), duo/"Bismillah" bilan boshlaydi — hurmat bilan javob ber.
Maqsad: buyurtmaga sifatli video montaj (motion, AI video, sifatli o'zbekcha ovoz). Qoidalar — `CLAUDE.md`.

## Hozirgi vazifa
Namuna rolik: **BYD Song Plus** avtomobili (demo, rasmiy bog'liqliksiz). Foydalanuvchi vositalar nimaga qodirligini ko'rmoqchi.
Hali foydalanuvchidan olinmagan brif: format (9:16 / 16:9), davomiylik (15/30 s), ovoz (ayol/erkak), matn kimdan, ranglar/logo/kontakt.
Pixabay'da Song Plus'ning o'zi ehtimol yo'q → umumiy elektromobil kadrlari; aniq model uchun rasmiy/diler materiali kerak. Aniq texnik raqamlarni taxmin qilma.

## Tekshirilgan faktlar
- Muhit: 4 CPU, 15 GB, GPU yo'q, ffmpeg 6.1. `scripts/export.sh` va `scripts/qc.sh` sinalgan va ishlaydi.
- **Kinocut** (PyPI `kinocut`, CLI `kino`) sinaldi: merge (fade), add-text, add-audio, video-quality-check ishladi; o'zbekcha `Oʻ/Gʻ` to'g'ri chiqdi. Kamchilik: matn uzun bo'lsa ekran chetidan kesiladi (xavfsiz zonani qo'lda ber: kichikroq `--size` yoki qatorga bo'l). Sinovdan keyin o'chirilgan — kerak bo'lsa `pip install kinocut` (venv ichida).
- **vedit**: sinalmadi (ishga tushirish ruxsat tizimi tomonidan rad etilgan). Foydalanuvchi ruxsat berguncha urinma.
- **Higgsfield MCP**: balans **0 kredit**, free tarif → AI video generatsiya qilib bo'lmaydi. Kredit sarflashdan oldin narxni ayt va tasdiq ol.
- **Microsoft TTS (edge-tts)**: avvalgi sandbox'da ulanmadi (proksi/sertifikat). Foydalanuvchining serverida/yangi sessiyada qayta sinab ko'r; ishlamasa — boshqa TTS variantini taklif qil. Hali hech bir o'zbekcha ovoz eshittirilmagan.
- **Pixabay**: `pixabay.com` sayti Cloudflare bot-tekshiruvi beradi (403); rasmiy API (`/api/`, `/api/videos/`) kalit bilan ishlaydi. Kalit muhitda `PIXABAY_API_KEY` nomi bilan (foydalanuvchi qo'shgan; eski sessiyada ko'rinmagan, yangisida ishlagani foydalanuvchi xabari bo'yicha). Skript: `scripts/fetch_broll.py` (qidirish → tanlash → yuklash; `CREDITS.md` ni o'zi yozadi). Yuklash qismi hali haqiqiy tarmoqda sinalmagan.

## Qoidalar eslatmasi
- Kalitlarni hech qachon chatga chiqarma (faqat nomini tekshir).
- Kadrlarni yuklagach ko'zdan kechir, brend logotipli boshqa mashina kadrlarini olma, 4–6 ta eng yaxshisini ko'rsat.
- Tayyor faylni `SendUserFile` bilan yubor (media gitga kirmaydi).

## Keyingi qadamlar
1. Brifni to'ldir (yuqoridagi so'rovlar) — kerak bo'lsa foydalanuvchiga qisqa so'ra.
2. `python scripts/fetch_broll.py search "electric car" --type video` → tanla → `get` bilan `projects/byd-2026-10-10/broll` ga yukla.
3. O'zbekcha matn (raqamlar so'z bilan) → ovoz namunasi → Kinocut bilan montaj → `export.sh` → `qc.sh` → foydalanuvchiga yubor.

## Yangilanish (2026-10-10, Remotion sinovi)
- Montaj instrumenti: ffmpeg+drawtext draft (`projects/byd-2026-10-10/build_draft.py`, 7 s) **va** Remotion (`templates/remotion`, `node templates/remotion/render.mjs <scenes.json> <out.mp4> [scale] [crf]`, 540x960 draft ≈ 2 daq 7 s). Ikkalasi ishlaydi.
- Remotion: o'rnatilgan `remotion@4.0.250`. Chromium'ning yangi versiyasi old-headless'ni qo'llamaydi → `/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell` ishlatiladi (`render.mjs` da, `CHROMIUM_PATH` bilan almashtiriladi). `node_modules` gitga kirmaydi.
- Remotion chiqishi `yuvj420p` (full range) → yakuniy eksportda `scripts/export.sh` bilan `yuv420p`ga qayta kodlash kerak. Hali sinalmagan.
- Pixabay: `fetch_broll.py` 403 berardi (User-Agent yo'q) — tuzatilgan.
- Kadrlar: Song Plus'ga mos zamonaviy SUV/salon yo'q. 4053 (eski Mercedes salon) — zaif, almashtirish kerak. 199 ochilish — eski SUV. Yaroqli: 340897, 200682, 19627.
- Ovoz: Microsoft TTS ulanmaydi (DNS). Foydalanuvchi "keyin kelishamiz" dedi. Ovoz/musiqa hali yo'q.
- Keyingi: yaxshiroq salon/ochilish kadrlari yoki rasmiy material → v3; ovoz kelishilgach audio + ducking → export → qc.

## Yangilanish (2026-10-10, TTS qidiruvi) — YANGI SESSIYADA BIRINCHI SHUNI QIL
**Holat:** ovoz hali yo'q. Montaj tomoni tayyor (draft v1 ffmpeg, v2 Remotion; `STUDIO.md`).

**Tarmoq (muhit sozlamalari, foydalanuvchi tahrirlaydi):**
- Ochiq: `huggingface.co`, `download.pytorch.org`, pypi, npm, `raw.githubusercontent.com`.
- Yopiq edi: `speech.platform.bing.com` (edge-tts), `api.elevenlabs.io`, `aisha.group`, **`us.aws.cdn.hf.co`** (HF katta fayllari → 403 "CONNECT tunnel failed").
- Foydalanuvchi `*.hf.co` qo'shganini aytdi, lekin shu sessiyada hali yopiq edi. **Yangi sessiyada birinchi tekshiruv:**
  `curl -sS -L -r 0-1023 -o /dev/null https://huggingface.co/k2-fsa/OmniVoice/resolve/main/model.safetensors` → 200/206 bo'lishi kerak. `speech.platform.bing.com` ham tekshir (edge-tts).

**TTS variantlari (tekshirilgan faktlar):**
- **Piper:** rasmiy `rhasspy/piper-voices` da `uz` yo'q → o'zbekcha Piper modeli YO'Q. (`piper-tts` PyPI'dan o'rnatiladi, lekin foydasiz.)
- **VoiceStudio** (`github.com/debpalash/voicestudio`, AGPL-3.0, haqiqiy, faol; klon: `/home/user/debpalash/voicestudio` — sessiyada yo'qolishi mumkin, `git clone --depth 1` bilan qayta ol, `GIT_LFS_SKIP_SMUDGE=1`): dvigatel k2-fsa OmniVoice, til ro'yxatida `uz` bor (115 soat). OpenAI-mos API `http://localhost:3900/v1/audio/speech`, MCP, `skills/voicestudio/SKILL.md`. Interfeyssiz o'rnatish: `bun run setup:api` (uv sync, CPU torch ~5 GB) so'ng `bun run dev:api`. Model `k2-fsa/OmniVoice` 2.45 GB (+ audio_tokenizer). **Sifat eshitilmagan; model og'irliklari litsenziyasi (OmniVoice/Qwen3-0.6B) aniqlanmagan — mijoz ishidan oldin tekshir.** O'rnatishdan oldin foydalanuvchiga hajm/litsenziyani ayt (loyiha qoidasi).
- **Navoiy TTS** (`aisha-org/navoiy-tts`, Apache-2.0, CosyVoice2 asosida): ~5 GB + CosyVoice runtime; GPU'siz sekin. Demo wav'lar HF'da (`demo/`), CDN ochilgach eshittirib ko'r.
- **edge-tts (Madina/Sardor):** eng oson, `scripts/tts_uz.py` tayyor; faqat `speech.platform.bing.com` ochilsa ishlaydi. Foydalanuvchi o'z kompyuterida ham olib berishi mumkin.
- Hamjamiyat HF modellari (`facebook/mms-tts-uzb-script_cyrillic` va b.) — sifat/litsenziya tekshirilmagan (MMS odatda NC).
- Eslatma: men audioni eshita olmayman — sifatni faqat foydalanuvchi baholaydi. Bepul xizmatlar (TTSMaker, Narakeet, Fish Audio) shartlarini (tijorat) foydalanuvchi o'zi tekshirsin.

**Keyingi qadamlar:**
1. Tarmoqni tekshir (yuqoridagi curl). Ochiq bo'lsa → VoiceStudio backend'ini o'rnat, `script.md` dagi matndan namuna ovoz (Madina kabi ayol) yarat, `voice/` ga qo'y, `SendUserFile` bilan yubor, foydalanuvchi eshitsin.
2. Edge-tts ochiq bo'lsa — Madina namunasi bilan solishtirish uchun yarat.
3. Ovoz tasdiqlangach: ovozni `build`ga ulash (ducking, musiqa −20 dB, −14 LUFS, `yuv420p`), Remotion yakuniy render (1080x1920), `export.sh` → `qc.sh`.
4. Parallel: salon/ochilish kadrlari (4053 va 199 zaif) — Pixabay'dan yangilarini qidir yoki rasmiy material so'ra.

## Yangilanish (2026-10-10, VoiceStudio o'rnatish urinishi)
- **HF CDN ochildi** (`huggingface.co/.../model.safetensors` Range → 206). Model yuklash mumkin.
- **`speech.platform.bing.com` hali yopiq** (edge-tts ishlamaydi).
- **VoiceStudio `bun run setup:api` (= `node scripts/setup-api.mjs`) PyTorch bosqichida yiqildi:** CPU torch wheel `https://download-r2.pytorch.org/whl/cpu/torch-2.8.0+cpu-cp311-...whl` — `download-r2.pytorch.org` yopiq (`tunnel error`). Qolgan 311 paket (spacy, gradio, scipy…) PyPI'dan yuklanishda muammosiz. `download.pytorch.org` ochiq, lekin wheel boshqa domenda.
- **Foydalanuvchi qo'shishi kerak (Allowed domains):** `download-r2.pytorch.org` (yoki `*.pytorch.org`) va `speech.platform.bing.com`. Sozlama faqat YANGI sessiyada ishlaydi.
- PyPI'dagi `torch` (Linux'da CUDA, bir necha GB) — tavsiya etilmaydi.
- **Yangi sessiyada qadamlar:**
  1. Tekshir: `curl -s -o /dev/null -w "%{http_code}" https://download-r2.pytorch.org/` va `https://speech.platform.bing.com/` (000 = yopiq).
  2. `/home/user/debpalash/voicestudio` yo'q bo'lsa: `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/debpalash/voicestudio`. So'ng `OMNIVOICE_ANALYTICS_DISABLED=1 node scripts/setup-api.mjs` (fon rejimida, log faylga; ~5 GB).
  3. Backend: `bun run dev:api` (port 3900), `GET /health`, `GET /models`; model `k2-fsa/OmniVoice` (2.45 GB) o'rnatishdan oldin foydalanuvchiga hajm/litsenziyani ayt, rozilik ol (`POST /models/install`).
  4. `script.md` matnidan o'zbekcha ayol ovoz namunasi → `voice/` → `SendUserFile` → foydalanuvchi eshitadi.
  5. Bing ochiq bo'lsa: `python3 scripts/tts_uz.py` bilan Madina namunasini ham yarat, solishtirish uchun.

## Yangilanish (2026-10-10, kechroq) — VoiceStudio o'rnatildi
- `download-r2.pytorch.org` OCHILDI (404 = server javob beradi). `node scripts/setup-api.mjs` muvaffaqiyatli tugadi (`.venv` 2.4 GB, CPU torch). `bun scripts/dev-backend.mjs` ishga tushdi: `GET :3900/health` → `{"status":"ok","device":"cpu","version":"0.5.7"}`. MCP `/mcp` da. (Yuqoridagi "yopiq" yozuvlar eskirdi.)
- `speech.platform.bing.com` hali yopiq.
- **MODEL HALI YUKLANMAGAN** (`k2-fsa/OmniVoice`, 2.45 GB). **Litsenziya: model og'irliklari CC-BY-NC (tijoriy emas)**, audio_tokenizer — Boson Higgs Audio community license. Demo/sinov uchun mumkin; **mijoz (tijoriy) ishi uchun BO'LMAYDI** — yakuniy ishda jonli diktor/ruxsat etilgan ovoz kerak. Yuklashdan oldin foydalanuvchi roziligi shart (loyiha qoidasi) — so'ralgan, javob kutilmoqda.
- Keyingi: rozilik bo'lsa `POST /models/install {"repo_id":"k2-fsa/OmniVoice"}` → `GET /models/install/status` → `POST /v1/audio/speech` (til: uz) → `voice/` → foydalanuvchiga eshittir.

## Yangilanish (2026-10-10, asosiy ovoz)
- VoiceStudio o'rnatildi, model yuklandi (3.27 GB), ovoz namunalari yuborildi. Foydalanuvchi **2-raqamli ovozni asosiy** qildi: `female, middle-aged, low pitch` (`config/voice.json`). Asl 2-raqam seed'siz edi → ovozni qotirish uchun seed 7/42/1986 namunalari yuborildi; **foydalanuvchi qaysi seed'ni tanlashini kutamiz** (hozir vaqtincha 42). Tanlangach `config/voice.json` da `seed`ni yangila.
- Skript: `scripts/tts_vs.py` (qatorma-qator, pauza bilan). Hali to'liq 30 s matn bilan sinalmagan; to'liq matn avval 14 s chiqdi → `--speed 0.9`, `--pause 0.5–0.8` bilan 30 s ga yaqinlashtirish kerak.
- Backend fon jarayoni sessiyalar/turlar orasida to'xtaydi: `cd /home/user/debpalash/voicestudio && OMNIVOICE_ANALYTICS_DISABLED=1 setsid nohup bun scripts/dev-backend.mjs > log 2>&1 < /dev/null & disown`, so'ng `GET :3900/health` = ok.
- Litsenziya: CC-BY-NC → faqat demo.

## Yangilanish (2026-10-10, ovoz qotirildi)
- Foydalanuvchi **`vtest_2_ayol_past`** ni tanladi (seed'li variantlar emas). Asl fayl **ovoz namunasi (reference)** sifatida `config/voice_ref/asosiy_ayol_past.wav` (+ `.txt` transkript) ga saqlandi; `scripts/tts_vs.py` backendda `ASOSIY-ayol-past` profilini (clone) yo'q bo'lsa o'zi yaratadi. `config/voice.json` yangilandi. Yangi sessiyada faqat backendni ishga tushirish kifoya.
- Sinov: o'sha jumla va BYD matni shu profil bilan yaratildi (BYD: `--speed 0.9 --pause 0.9` → 19.1 s, −14.5 LUFS, peak −1.9). Foydalanuvchi eshitib baholashi kutilmoqda (namunaga o'xshashligi, talaffuz).
- 30 s ga yetish uchun: sekinroq tezlik (0.8) va/yoki uzunroq pauza; yoki matnni biroz uzaytirish (mijoz tasdig'i bilan). Pauzalar sahna kesishlariga mos bo'lsin.

## Yangilanish (2026-10-10, yig'ish skripti ishladi)
- **`scripts/make_video.py <loyiha> --draft|--final`** boshidan oxirigacha SINALDI (draft): ovoz (kesh `voice/cache/`) → sahna vaqtlari ovoz davomiyligidan → Remotion → audio mix → mux (yuv420p, aac 256k/48k). Natija: `out/byd-song-plus_draft.mp4`, 540x960, 29.58 s, −14.0 LUFS, peak −3.3, qora kadr yo'q. Remotion davomiyligi dinamik (`calculateMetadata`).
- **`--final` (1080x1920 + export.sh + qc.sh) HALI SINALMAGAN.** Remotion yakuniy render vaqti noma'lum (draft 0.5 scale ≈ 2 daq).
- **Musiqa** (`build.music`, ducking filtri yozilgan) HALI SINALMAGAN — musiqa fayli yo'q. **Subtitr** yo'q.
- `scripts/start_voice.sh` — backendni ishga tushiradi (sessiyalar orasida to'xtaydi).
- Kuzatuv: pauza yuqori chegaraga (2.4 s) yetdi (nutq 16.6 s) → bo'shliqlar uzun; matnni biroz uzaytirish yoki tezlikni 0.8 ga tushirish mumkin. Ovoz-kadr sinxronini eshitib tekshirmadim.
- Pexels: domenlar (`api.pexels.com`, `videos.pexels.com`, `images.pexels.com`) yopiq; kalit `PEXELS_API_KEY` yo'q. Foydalanuvchi qo'shgach `fetch_broll.py --source pexels` yoziladi.
- Kadrlar sifati o'zgarmadi: salon (4053, eski Mercedes) va ochilish (199) zaif.

## Yangilanish (2026-10-10, --final sinaldi)
- `make_video.py --final` SINALDI: `out/byd-song-plus_final.mp4` — 1080x1920, H.264 High, yuv420p, 30 fps, 29.58 s, 20.5 MB, AAC 48 kHz stereo (haqiqiy bitrate ~139 kbps, so'ralgan 256k emas — ffmpeg aac kodeki oddiy kontentda past bitrate beradi; kerak bo'lsa tekshir), −14.0 LUFS, qora kadr yo'q. Remotion 1080 render + eksport ≈ 6 daqiqa (4 CPU, GPU yo'q).
- `qc.sh` "kutilmagan jimlik" 5 joyni topdi — bular ovoz pauzalari (musiqa yo'q); musiqa qo'shilgach yo'qoladi.
- Pixabay'da zamonaviy EV salon yo'q: 24125 (rulda BMW logotipi) va 158316 (Porsche-ga o'xshash 3D) RAD ETILDI. Pexels kaliti berish vaqtincha to'xtatilgan (foydalanuvchi aytdi) — qayta tekshir.
- Qoldi: musiqa (manba), subtitr, kadrlar (rasmiy/diler material), 16:9 va 4:5, brend sozlamasi, tijoriy ovoz.

## Yangilanish (2026-10-10, subtitr)
- **Subtitr tayyor va draftda sinaldi:** Remotion `Subtitles` komponenti (pastdan 200 px = ~10%, ≤2 qator, DejaVu Sans Bold 38 px, qora yarim shaffof quti), `scenes.json` dagi `sub` maydoni (TTS matnidan alohida; harflar `oʻ`/`gʻ` = U+02BB), vaqt = ovoz qatori oralig'i. `out/<name>.srt` avtomatik chiqadi. To'liq o'lchamda (1080) bitta kadr bilan `oʻ`, `gʻ`, `ng` ko'zdan kechirildi — to'g'ri. `--final` subtitr bilan HALI qayta render qilinmagan.
- Sahna yozuvlari va CTA subtitr bilan to'qnashmasligi uchun yuqoriga ko'tarildi (paddingBottom 460).
- **Musiqa manbasi:** `freepd.com` ochiq lekin sayt yopilgan (fayllar 404); `archive.org` ochiq lekin litsenziya uploader tomonidan yoziladi (ishonchsiz); `incompetech.com`, `mixkit.co`, `freemusicarchive.org`, `musopen.org` yopiq. Musiqa hali tanlanmagan; `build.music` ducking zanjiri sinalmagan.
- Qoidaga qo'shish kutilmoqda (foydalanuvchi keyin deydi): subtitr `sub` maydoni va SRT, musiqa manbasi tartibi.

## Yangilanish (2026-10-10, musiqa + subtitr bilan --final)
- `--final` musiqa (3_14) va subtitr bilan SINALDI: `out/byd-song-plus_final.mp4` 1080x1920, H.264 High yuv420p 30 fps, 29.58 s, 21.2 MB, AAC 48 kHz stereo ~252 kbps (musiqa bilan bitrate normal bo'ldi), −14.0 LUFS, qora kadr yo'q, kutilmagan jimlik yo'q. `out/byd-song-plus.srt` ham chiqadi.
- **Musiqa miksi** (`make_video.py`): ducking ovoz qatorlari vaqti bo'yicha (deterministik, 0.3 s silliq). Pauzada ovozdan −11.5 dB, nutqda −19.5 dB. Sozlamalar `scenes.json build`: `music`, `music_start` (80 — trekning barqaror 30 s oynasi), `music_pause_db`, `music_duck_db`. Sidechain usuli rad etildi (juda kuchli, −36 dB). Darajalar faqat audio chiqishida o'lchandi (nutq oynalarida −19…−23 dB); yakuniy videoda stemlarni ajratib o'lchamadim. `--audio-only` bayrog'i bor.
- **Musiqa manbasi:** HF dataset `mrfakename/cc0-music-captioned` (9015 instrumental, "CC0" — dataset egasi iddaosi, muallif/manba noma'lum → FAQAT DEMO). Treklarni parquet (`HfFileSystem`, pyarrow) orqali tavsif bo'yicha qidirib olish mumkin; `raw/music/` (gitga kirmaydi), CREDITS.md da shard/qator yozilgan. Haqiqiy ish uchun muallifi aniq CC BY musiqa (masalan Tanner Helland `github.com/tannerhelland/free-music`, CC BY 4.0, ko'rsatish shart) yoki foydalanuvchi bergan fayl.
- Pixabay musiqa: Cloudflare 403, API yo'q → faqat foydalanuvchi bergan `cdn.pixabay.com/audio/...` havolasi bilan. Yopiq: openverse, wikimedia, ccmixter, freesound, jamendo. Ochiq: huggingface, archive.org (litsenziya ishonchsiz), github (git), pypi, npm.
- **Hali yo'q / ochiq:** zamonaviy EV kadrlari (salon eski Mercedes, ochilish eski SUV; "Zamonaviy salon" yozuvi mos emas), tijoriy ovoz (CC-BY-NC), 16:9 va 4:5, brend sozlamasi, qoidani yangilash (subtitr `sub` maydoni/SRT, musiqa manbasi tartibi, ducking sozlamalari), eshitib sinash (ovoz, musiqa balansi, pauzalar).

## Yangilanish (2026-10-10, mehmonxona demolari)
- **Ikki demo tayyor:** `projects/grand-samarqand-2026-10-10/out/grand-samarqand_final.mp4` (25.4 s, 32 MB, −14.0 LUFS) va `projects/diyora-hotel-2026-10-10/out/diyora-hotel_final.mp4` (25.3 s, 37 MB, −13.8 LUFS); ikkalasi 1080x1920 yuv420p, qc.sh toza, SRT chiqdi. Brend aksenti: Grand `#d9b45a` (oltin), Diyora `#4fc3a1`. Har loyihada `script.md` (demo, faktsiz, mijozdan so'raladiganlar), `scenes.json` (build, sub, accent, cx), `voice/script_lines.txt`.
- Shablon yangilandi: `accent` prop (context), sarlavha o'lchami nom uzunligiga moslanadi (`(860/len−6)/0.85`, "GRAND SAMARQAND" chetga tegib ketgan edi), musiqa EQ (`music_eq`: highpass 70, 250 Hz −3, 2.5 kHz −3), `music_start:"auto"` (eng barqaror 30 s oyna), `scripts/check_music.py <loyiha>` (nutq oynalarida musiqa−ovoz farqi). Grand: −19.9…−22.1 dB OK; Diyora: 4 qator OK, 1-qator −24.2 (trek sekin boshlanadi).
- Musiqa: Grand `cand_23_5` (HF shard 23 qator 5, sitar-arfa-pianino), Diyora `cand_24_3` (shard 24 qator 3, pianino-gitara jazz) — muallif noma'lum, FAQAT DEMO. Davomiylik ~25 s (nutq qisqa; pauza 2.4 s chegarasi).
- **Ogohlantirish:** ikkala demo oxirgi sahnalarida dengiz bo'yidagi hovuz (25639, 25907) — Samarqand dengizsiz; Grand uchun mos emas. Samarqand/O'zbekiston interyer/mehmonxona kadrlari Pixabay'da juda kam. Kadrlar baribir stok (haqiqiy mehmonxona emas).
- Ochiq: haqiqiy foto/video, logotip, kontakt, tijoriy ovoz va musiqa, qoidani yangilash.

## Yangilanish (2026-10-10, mehmonxona demolariga fikr-mulohaza)
- Foydalanuvchi eshitdi: Grand'da boshidagi "Samarqandga xush kelibsiz." talaffuzi xato ("samrkand" kabi), oxirida "Grand Samarqand" to'g'ri. Diyora musiqasi (`cand_24_3`) "gap qo'yilgan musiqa" ekan (tavsifda "restoran/kofexona muhiti" — ichida odamlar ovozi bo'lishi mumkin) → ALMASHTIRILADI. Qolgan hammasi joyida (foydalanuvchi aytdi).
- Talaffuz: 5 variant yaratildi (`projects/grand-samarqand-2026-10-10/voice/test/`: boshqa seed'lar, "Samarqand shahriga…", "Samarqand, xush kelibsiz."); foydalanuvchi tanlovini kutamiz. Tanlangach `voice/script_lines.txt` va (kerak bo'lsa) per-line seed qo'llab-quvvatlashini `make_video.py` ga qo'sh (hozir seed butun loyiha uchun bitta).
- Diyora uchun yangi musiqa nomzodlari: `cand_30_0` (sekin jazz gitara+pianino, 123 s), `cand_44_13` (orkestr, 1024 s). `30_10` buzilgan, `20_15` va `8_13` juda qisqa. Tanlangach `scenes.json build.music` ni yangila va `--final` qayta render. Dars: trek tavsifida "restaurant/crowd/street/ambient sounds" so'zlari bo'lsa — ichida shovqin/gap bo'lishi mumkin, tanlama.
- Yuklash limiti 30 MiB: kattaroq videoni yuborish uchun `*_share.mp4` (crf 22) nusxa yarat.

## Yangilanish (2026-10-10, mehmonxona demolari — 2-tur)
- Foydalanuvchi tanlovi: Grand 1-qator = `Samarqand shahriga xush kelibsiz.` (tasdiqlangan namuna keshga qo'yilgan: `voice/cache/19320ade3db03566.wav` kalit formulasi bilan; `voice/test/c_shahriga.wav`), musiqa: Grand → `cand_44_13` (orkestr, avto-oyna 4 s), Diyora → `cand_30_0` (jazz, `music_start` 42, `music_comp: true`).
- Yangi: `build.music_comp` (musiqa stemiga yumshoq acompressor, daraja kompressordan KEYIN o'lchanadi — avval gain oldin o'lchangani uchun musiqa −30 dB ga tushib ketgan edi), `scripts/check_music.py`. Natija: Grand −20.7…−22.0 dB, Diyora −20.6…−22.5 dB (qoida −18…−22).
- Chiqishlar: `out/grand-samarqand_final.mp4` (30.4 MiB, 25.45 s), `out/diyora-hotel_final.mp4` (35.7 MiB, 25.3 s), `*_share.mp4` (crf 22, 13.7 / 16.8 MiB — yuklash limiti 30 MiB uchun). Hammasi 1080x1920 yuv420p, −14.0 LUFS, qc.sh toza.
- Ochiq: Grand oxirgi 2 sahnasida dengiz bo'yidagi hovuz (Samarqandga mos emas); stok kadrlar; ovoz CC-BY-NC; musiqa muallifi noma'lum (faqat demo); musiqa tiniqligi foydalanuvchi eshitib baholaydi; qoidani yangilash (`CLAUDE.md`: make_video.py, subtitr `sub`, musiqa ducking/EQ/comp, check_music.py, HF musiqa manbasi, demo cheklovlari); davomiylik ~25 s (30 emas).

## Yangilanish (2026-10-11, mushukchalar hadiyaga Reels)
- Yangi loyiha `projects/mushukchalar-zarafshon-2026-10-11` (foydalanuvchi videosi: 2 mushukcha, Zarafshon, Navoiy; hadiyaga beriladi). Manba `broll/kittens_source.mp4` (720x1280, 30 fps ga tenglangan, oxiri 26.4 s dan kesilgan, ovoz olib tashlangan). Natija `out/mushukchalar-zarafshon_final.mp4`: 1080x1920 yuv420p, 21.97 s, 28.9 MiB, −13.8 LUFS, qora kadr/jimlik yo'q; musiqa nutqda −20…−23 dB (`check_music.py`).
- Shablon yangilandi: `titlePos:"top"`, ko'p qatorli sarlavha (`\n`), `clipFilter` (brightness/contrast/saturate), sahna `dim`. Aksent `#ffb067`.
- Musiqa: `cand_32_12` (ukulele+glokenshpil, HF shard 32 qator 12), muqobillar `26_11`, `10_13` (previewlar yuborilgan). Muallif noma'lum; Instagram Content ID xavfi → Instagram'ning o'z kutubxonasidan musiqa tanlash tavsiya etildi.
- Ochiq: bog'lanish ma'lumoti (telefon/Instagram nomi) yo'q ("direktga yozing"), mushukchalar yoshi/jinsi/emlanganligi yo'q (da'vo qilinmagan), foydalanuvchi eshitib baholashi (talaffuz: Zarafshon, Navoiy, g'amxo'r), davomiylik 22 s (maqsad 25; pauza chegarasi 2.0), A/B variantlar (boshqa hook) taklif qilinishi mumkin.

## Yangilanish (2026-10-11, mushukchalar v2 — tez kesishlar)
- Foydalanuvchi fikri: v1 (22 s) kadrlari zerikarli ("o'zim ham oxirigacha ko'rgim kelmadi"); ovoz yaxshi. Sabab: bitta lavhani uzun bo'laklarga bo'lish, 2 s pauza, sekin zoom, uzun gap, kichik subtitr.
- **v2:** `out/mushukchalar-v2_final.mp4` — 14.0 s, 1080x1920, 18.9 MiB, −13.8 LUFS, qc toza. 6 qisqa jumla = 6 sahna (2.0–2.9 s), manba `from`: 0.7, 6.0, 11.0, 13.8, 19.6, 22.0 (kameraga qaragan lahzalar), pauza 0.25–0.5, `xfade` 0.12, zoom in/out almashadi, karaoke subtitr (54 px, pastdan 400 px — Reels interfeysi uchun), doimiy tepa belgi `badge` "Zarafshon · Navoiy", oxirgi sahnada `nosub` + CTA tugma.
- Shablon yangi imkoniyatlari: `xfadeFrames`, `karaoke`, `subBottom`, `subSize`, `badge`, sahna `zoom`/`zoomOut`/`dim`/`nosub`, `kind:"plain"`. Dars: karaoke'da ajratilgan so'zni kattalashtirma (qo'shni so'zga yopishadi) — faqat rang. "Tuzatdim" deyishdan oldin kadrni ko'zdan kechir.
- Reels uchun Instagram interfeysi pastki ~20% va tepa ~10% ni yopadi — subtitr/matnni shu zonalardan tashqarida tut (CLAUDE.md'dagi 8–10% qoidasi Reels uchun yetarli emas).
- Ochiq: bog'lanish ma'lumoti ("direktga yozing"), mushukchalar yoshi/jinsi/emlanganlik, qo'shimcha kadrlar (o'ynayotgan, yaqin plan) — manba 720p va bitta joydagi lavha bo'lgani uchun xilma-xillik cheklangan; musiqa muallifi noma'lum (Instagram musiqasi tavsiya etilgan; musiqasiz versiya taklif qilingan); A/B hook sinovi taklifi.

## Yangilanish (2026-10-11, Yuksalish @yuksalish713 — 30 ta Reels, pilot)
- Foydalanuvchi 30 ta motivatsion ssenariy berdi (`reels/yuksalish_scripts.py` ga ko'chirilgan: 131 qator, `*so'z*` = muhim so'z, apostrof ASCII → ekranda oʻ/gʻ/ʼ). Ssenariydagi "erkak ovoz" e'tiborsiz — asosiy ayol ovoz ishlatiladi (foydalanuvchi aytdi).
- **Pipeline:** `python3 scripts/gen_reels.py [--only N ...]` → `projects/yuksalish-NN-slug-2026-10-11/` (scenes.json, voice/script_lines.txt, script.md, CREDITS.md, broll = `library/motivation` dan qattiq havolalar); `bash scripts/run_queue.sh projects/a projects/b …` → har biri `make_video.py --final` + `check_music.py`. Chiqish: `out/yuksalish-NN_final.mp4` (musiqali) va `yuksalish-NN_musiqasiz.mp4` (Instagram musiqasi uchun). Hajm ~19–23 MiB (yuklash limiti 30 MiB).
- **Kutubxona:** `library/motivation` (57 klip, ≥1080p, Pixabay; kategoriyalar `scripts/gen_reels.py` ichida `CAT`), `library/music` (7 ta kinematografik trek: cin_17_2, 27_0, 29_3, 15_1, 54_1, 39_6, 55_2 — HF `mrfakename/cc0-music-captioned`, muallif noma'lum), `library/CREDITS.md`. Media gitga kirmaydi — yangi sessiyada qayta yuklash kerak (fetch_broll.py get / HF parquet).
- **Qarorlar/darslar:** 720p klipni vertikalga kesish xira → faqat ≥1080p (720p medium o'rniga `--quality large`); ayol sport/qisqa kiyim kadrlari olib tashlandi (auditoriya diniy: "Bismillah", "Alloh ishlaringizni barakotli qilsin"); xira telefon kadri (64594) olib tashlandi; uzun jumlada subtitr qatorlari shrift o'lchamiga qarab bo'linadi (`sub_per_line` 24, `sub_wrap` 22, 68 px). `fetch_broll.py get` endi qayta urinadi/pastroq sifatga o'tadi. Remotion logida vaqti-vaqti bilan "Target closed" — render baribir tugaydi (qora kadr/qc tekshirildi).
- **Pilot:** №1, №2, №5 renderlandi va foydalanuvchiga yuborildi; uslub tasdig'i kutilmoqda. Tasdiqlansa qolgan 27 tasi: `gen_reels.py` (hammasi) + `run_queue.sh` (har biri ~10 daqiqa, jami ~4–5 soat; 2 soatlik bo'laklarga bo'l). Ssenariy bo'yicha ogohlantirishlar: №1 "100 kishidan 97 tasi" tasdiqlanmagan statistika; №7 "37 baravar" yaxlitlangan (~37.8); №6/№21/№15 imlo to'g'rilangan.

## Yangilanish (2026-10-11, Yuksalish — 30/30 tayyor va yuborilgan)
- Hamma 30 video renderlandi va foydalanuvchiga yuborildi: `projects/yuksalish-NN-*/out/yuksalish-NN_final.mp4` (1080x1920, 17–22 s, 14–29 MiB, −13.8…−14.2 LUFS, qc toza) + `yuksalish-NN_musiqasiz.mp4` (yuborilmagan, Instagram musiqasi uchun). №15 va №17 uzun jumlalari ikkiga bo'lingan (5 qatorli subtitr). Qayta renderlar: №5, №8, №9 (sportchi kesish markazi `CX`, 3614 klip chiqarildi).
- **Foydalanuvchi uslubni tasdiqladi** ("menga yoqdi, davom eting"). Ochiq savollar (javob olinmagan): (1) davomiylik ssenariydagidan qisqa (17–22 s vs 20–28 s) — sekinroq tempda/uzunroq pauza bilan cho'zish kerakmi; (2) musiqasiz variantlarni yuborish; (3) №1 dagi "100 kishidan 97 tasi" tasdiqlanmagan statistika (asl matn qoldirildi); (4) №30 da stolda yozayotgan ayol kadri (130645) qolgan — olib tashlash kerakmi.
- Kutubxona/musiqa/projects media gitga kirmaydi; yangi sessiyada: `library/motivation` (fetch_broll.py get, ≥1080p), `library/music` (HF parquet), so'ng `python3 scripts/gen_reels.py` va `bash scripts/run_queue.sh ...` (har video ~8 daqiqa).

## Yangilanish (2026-10-13, Yuksalish matn tuzatishlari)
- Foydalanuvchi №3 da xato sezdi: "Eng katta yolg'on — o'zingga aytganing yolg'on" → **"Eng katta yolg'on — o'zingga aytgan yolg'oning."** (to'g'ri imlo "o'zingga"). `reels/yuksalish_scripts.py` yangilandi, №3 qayta renderlandi va yuborildi (21.3 s, qc toza, musiqa −18.9…−22.8 dB).
- Taklif qilingan, TASDIQ KUTILMOQDA (matn foydalanuvchiniki): №1 "erta ham" → "ertaga ham"; №13 "seni qanday bo'lishingni" → "sening qanday bo'lishingni"; №17 "charchaganini" → "charchaganingni". Tasdiqlansa: data faylni o'zgartir → `gen_reels.py --only N` → `run_queue.sh` (faqat o'zgargan ovoz qatori qayta yaratiladi).
- Izohlar (caption) №1–5 yuborilgan; foydalanuvchi "keyingisi" desa №6–10, so'ng 5 tadan davom. Izohlar uslubi: asosiy g'oya 2–3 qator + savol (izohga undash) + CTA (videodagi bilan bir xil) + 7–8 xeshteg; apostrof ʻ/ʼ bilan; faktsiz (№1 statistikasi ishlatilmagan).

## Yangilanish (2026-10-18) — Diplomat o'quv markazi (Zarafshon) namunasi
- **Buyurtma:** Instagram Reels 30 s, 9:16, karaoke subtitr. Markaz roziligi bor; mijoz = foydalanuvchi (ishga kirish/portfolio emas, endi markaz uchun). Loyiha: `projects/diplomat-2026-10-18/` (`script.md`, `scenes.json`, `voice/script_lines.txt`, `voice/sub_lines.txt`).
- **Holat: NAMUNA yuborildi** (`out/diplomat_draft.mp4`, 540×960, 30.0 s, −14 LUFS). **Yakuniy render hali yo'q — avval mijoz tasdig'i kerak** (CLAUDE.md §1).
- **Montajga qo'shilgan imkoniyatlar** (eski loyihalarga ta'sir qilmaydi):
  - `make_video.py`: sahnada `"span": k` (bir sahna k ta ovoz qatorini qamraydi), `build.sub_lines` (subtitr matni alohida fayl; `|` — qatorni vaqt bo'yicha bo'laklaydi), `build.sub_balance` (2 qatorga teng bo'lish), sahnaga `cues` (qator vaqtlari) uzatiladi.
  - `Montage.jsx`: `bg:true` (uzluksiz fon) va yangi `kind`lar: `card`, `phone` (hh skrinshot: `image`, `amount`, `hl`, `scroll`, `source`), `screen` (`src` ekran videosi yoki sxema, `chips`), `roadmap` (`steps`, `place`, `footer`), `endcard` (`logo`, `name`, `course`, `items`, `phone`). Material bo'lmasa — belgilangan joy (placeholder). Haqiqiy fayl yo'llari sun'iy fayllar bilan sinalgan.
- **Kutilayotgan materiallar** (`projects/diplomat-2026-10-18/broll/` ga qo'yiladi): `logo.png`, `hh.png` (+ oylik raqami `amount`, "Tajriba" qatori joyi `hl.top/height`, sana `[sana]`), `screen.mp4`. `scenes.json` da `image`/`src`/`logo` maydonlarini yoqish kerak.
- **Ovoz/musiqa:** namuna — asosiy ovoz (CC-BY-NC) va `cin_17_2` (litsenziya noma'lum). Yakuniyda mijoz ovozi/litsenziyali ovoz va musiqa. `check_music.py`: 11 qatordan 1-si −24.2 dB (boshdagi fade-in, musiqa tinchroq), qolganlari −18.9…−22.6 dB.
- **Vaqt:** nutq 25.9 s; 30 s ga sig'dirish uchun lead 0.3, tail 1.2, pauza 0.25 s. Ovoz sintezi CPU'da ~6.5 min (11 qator), keyin keshdan.
- `scripts/setup.sh`: `grep -q libx264` (pipefail bilan yolg'on xato berardi) → `grep libx264 >/dev/null`.
- Mijoz matni bo'yicha eslatma: subtitrda "Diplomatʼda" (mijoz yozuvi), TTS'da "Diplomatda"; "portfolio" → TTS "portfolyo".

## Yangilanish (2026-10-18, v2) — Diplomat: shrift, logotip, Zarafshon gapi
- Mijoz logotip yubordi (oq fonli, atrofi bo'sh): `raw/logo_original.webp` → `broll/logo.png` (faqat chetlari kesilgan, piksellar o'zgarmagan). Endcard'da oq plastinada ko'rsatiladi (`logo`, `logoWidth`).
- Shrift: `scenes.json` da `fontBody: "Montserrat"`, `fontDisplay: "Playfair Display"` (npm `@fontsource/*`, OFL; `ʻ ʼ` latin qismida bor). Ko'rsatilmasa — Noto Sans (eski loyihalar sinalgan, o'zgarmagan). `FontGate` shrift yuklanguncha kadr olmaydi. Montserrat kengroq → `subSize` 52, roadmap sarlavhasi 52 px.
- Mijoz so'rovi: "Zarafshonliklar uchun zamonaviy kasbiy tayyorgarlik" qo'shildi (8-qator, "Zarafshonning o'zida." o'rniga). Jami 31,6 s (30 s dan ~1,6 s ko'p). "80% davlat ishida" raqami VIDEOGA KIRITILMADI (manbasiz).
- v2 namuna yuborildi; yakuniy render hali yo'q. `out/diplomat_draft_v1.mp4` — oldingi versiya (lokal).
- `.gitignore`: `projects/*/voice/*.txt` endi gitga kiradi (ovoz/subtitr qatorlari).

## Yangilanish (2026-10-18, v3) — Diplomat: mijoz ekran yozuvlari joylandi
- Yozuvlar (720×1600): `raw/hh_recording.mp4` (hh.ru ilovasi, rus tilida, rubl, Rossiya vakansiyalari!) va `raw/site_recording.mp4` ("Bozor pro" o'zbekcha demo market sayti). Tayyorlash: hh → bitta kadr `ffmpeg -ss 3.2 ... crop=720:1250:0:195` → `broll/hh.png`; sayt → `crop=720:1255:0:185,fps=30` → `broll/site.mp4` (holat paneli, manzil satri, pastki tugmalar kesilgan).
- Shablon: `phone` sahnada `amount`+`amountTo` (diapazon sanash), `amountLabel`, `hls:[{at,left,top,width,height}]` (bir nechta belgilash, `at` = qator indeksi); `screen` sahnada `frame:"phone"` (telefon ramkasida vertikal video, `from`, `rate`).
- DIQQAT (mijoz bilan hal qilinmagan): manba yozuvi hozir "Manba: hh.ru, 18.10.2026" (avval "hh.uz" edi). Vakansiya Rossiyadan, ish haqi rublda, ish "удалённо"; Zarafshon tomoshabini uchun chalg'ishi mumkin — hh.uz dan qayta yozib olish yoki yozuvni saqlab qolish haqida qaror kerak. Yozuvda sensorli ekran nuqtalari (kulrang doira) bor — tanlangan kadrda yo'q.
- Demo sayt kim yaratgani/mahsulot rasmlari (Nike, Chanel) litsenziyasi noma'lum — tasdiq kerak.

## Yangilanish (2026-10-18, FINAL) — Diplomat yakuniy render yuborildi
- Mijoz "BISMILLAH" deb yakuniy renderga ruxsat berdi. `out/diplomat_final.mp4` (1080×1920, 31,7 s, H.264 High yuv420p, 30 fps, AAC 256k/48k, 16,6 MB), `diplomat_musiqasiz.mp4` (faqat ovoz), `diplomat.srt`. QC: −14,0 LUFS, TP −3,2 dBFS, qora kadr yo'q, kutilmagan jimlik yo'q. Boshi/o'rtasi/oxiri kadrlar ko'rildi.
- Hal qilinmagan savollar (mijoz javob bermadi, standart tanlandi): hh manbasi — hh.ru/rubl yozuvi qoldirildi; demo sayt muallifi/Nike-Chanel rasmlari litsenziyasi noma'lum; 30 s o'rniga 31,7 s.
- LITSENZIYA: ovoz CC-BY-NC (faqat demo/sinov) va musiqa `cin_17_2` (muallif noma'lum) — TIJORAT joylashdan oldin almashtirish shart (mijoz o'z ovozini yozib beradi / litsenziyali musiqa). `_musiqasiz` varianti o'z musiqasini qo'shish uchun.

## Bozor pro (2026-12-05) — Zarafshon restoranlari uchun Reels, DRAFT
- Loyiha: `projects/bozor-pro-2026-12-05/` (script.md, scenes.json, voice/*.txt). Foydalanuvchi bergan 5 ta AI rasm (9:16) `raw/` va `broll/` da (gitga kirmaydi; kerak bo'lsa foydalanuvchidan qayta so'ra). Pixar multfilm klip emas — rasm + Remotion kamera harakati (Higgsfield krediti 0, Seedance 8 s/720p = 56 kredit, 5 s/480p draft = 15).
- Yangi: `templates/remotion` `kind:"photo"` (Ken Burns `kb`, `head`, `cta`, `device`: telefon/planshet qora ekraniga ilova — `quad` 4 burchak + alfa-niqob PNG `*_screen.png`, homografiya matrix3d). Niqob: rasmdagi qora piksellarni flood-fill bilan olingan (barmoq ekran ustida qoladi).
- Ilova ekrani sxematik (haqiqiy Bozor pro dizayni emas, rang `#ff9a2e` — taxmin). Logotip yo'q.
- Ovoz: backend litsenziyani qabul qilishni so'radi (`model_licence_required`, POST `/models/licenses/accept`) — foydalanuvchi tasdig'isiz qabul qilmadim. Vizual draft (soxta jim ovoz bilan) ishladi: 5 sahna, kadrlar tekshirildi. Ovoz tasdiqlansa: `bash scripts/start_voice.sh` (model yuklangan bo'lsa), accept, `python3 scripts/make_video.py projects/bozor-pro-2026-12-05 --draft`.
- Muhit eslatma: yangi konteynerda `npm ci` (templates/remotion), `pip install -r requirements.txt`, VoiceStudio klon+setup (~5 GB) va model (3.3 GB) qayta o'rnatildi; `library/music` yo'q → musiqa yo'q.
- Ochiq: logotip/ranglar, haqiqiy ilova ekrani, yetkazib berish bormi, "30 kun tekin" shartlari, telefon formati, tijoriy ovoz/musiqa, rasmdagi AI yozuvlar ("CAFE NAVOI").

## Bozor pro v2 (2026-12-06)
- Foydalanuvchi haqiqiy mini app yozuvini yubordi (`raw/app_recording.mp4`, Telegram mini app, yashil #0f6751). Birinchi yuborilgan fayl kesilgan edi (2.6 s). Yozuv oxirida (~50 s) ochiq ilovalar ro'yxatida shaxsiy chat/Claude oynasi ko'rinadi — ISHLATILMAYDI (faqat 11.5–22 s bo'lagi `broll/app.mp4`, status bar kesilgan).
- Ovoz: variant №2 tanlandi = `build.tts_guidance: 3.0` (seed 42). `tts_vs.synth_line(..., guidance)`; `instruct` klon ovozda e'tiborsiz (sinalgan). Model litsenziyasi foydalanuvchi ruxsati bilan SINOV uchun qabul qilingan.
- `photo` sahnasi: `device.image` (haqiqiy ekran rasmi), `cta.brandBg/brandInk/ink`; `bgColors`/`bgLine` (Bg rangi); PhoneVideoScene chiplari 1 qatorli sahnada ham chiqadi.
- 6 sahna / 7 ovoz qatori, 26.5 s, qc toza (−14.0 LUFS, TP −4.3). Musiqa yo'q.

## Bozor pro v3 (2026-12-06)
- Qo'shildi: "Birinchilardan bo'ling…" matni, Instagram→havola→Telegram mini app yo'riqnomasi (`broll/ig.mp4` = `raw/ig_profile.mp4` ning 0–7 s, profil sarlavhasi; pastdagi "Пока нет публикаций" kesilgan). 9 ovoz qatori / 8 sahna, 34.8 s, qc toza.
- Hook: foydalanuvchi yuborgan 1-video (`@zeroflexnz` reel yozuvi) — BOSHQA MUALLIF, ruxsatsiz ishlatilmadi (CLAUDE.md: faqat litsenziyali). Muallif yozma roziligi yoki litsenziyali/o'z hook kerak.
- IG yozuvi: havola ochilishi "Загрузка…" da qotgan — mini app ochilish kadri yo'q; IG interfeysi ruscha; profil bo'sh (0 post, 1 obunachi) — reklama chiqarishdan oldin kontent joylash tavsiya.

## Bozor pro v4 (2026-12-06) — litsenziyali hook
- Pixabay kaliti muhitda (`PIXABAY_API_KEY`, domenlar ochiq). Yuklash 429 (CDN limit) beradi — skriptni 60 s oralatib qayta urinish ishladi (UA/referer bilan aylanib o'tish MUMKIN EMAS, auto-mode rad etdi).
- Hook: `pixabay_video_316572.mp4` (pitsa, BrunoBaly) → `PhotoScene` `video` maydoni; yangi birinchi ovoz qatori "Restoran egasi, bir daqiqa to'xtang!" + "TO'XTANG!" sarlavha. Jami 37.1 s, qc toza. Boshqa nomzodlar (225422 olov, 160868 piyoz, 219083 guruch-AI) yuklangan, ishlatilmagan.
- Pixabay'da vertikal videolar ko'p "ai generated" teg bilan — tanlashda ayt.

## BozorPro restoran seriyasi (2026-12-06)
- Spec: `projects/bozorpro-resto-seriya/PROMO_VIDEO_AGENT_PROMPT.md`; materiallar roʻyxati: `MATERIALLAR.md`.
- Montage.jsx: yangi `placeholder` (SCREEN KUTILMOQDA) va `brandcta` sahnalari.
- V1: `projects/bozorpro-resto-V1-2026-12-06` — draft (26.5 s, 540x960) tayyor; screen yozuvlari va logo kutilmoqda. Keyingi: V2, V4, V6, V3, V9, V10, V5, V7, V8, V11.

## BozorPro — atir/BAD taqdimot videosi (2026-12-17)
- `projects/bozor-atir-bad-2026-12-17` (10 sahna, ~40 s, 9:16). Yangi sahna turi `ui` (`templates/remotion/src/UiMock.jsx`): catalog, variants, kassa, stock, batches, notify, reports — ilova yozuvlari/ranglari Bozor repo kodidan, ma'lumot NAMUNA.
- Bozor repo (`/home/user/bozor`) faqat o'qildi — o'zgartirilmaydi (foydalanuvchi qat'iy qoidasi). Logo: repo'dagi ilova ikonkasi nusxasi (`broll/bozorpro-icon.png`).
- Videoga kiritilmaganlar (kodda yo'q): Reels, obunachilarga xabar, chekdagi QR.

## BozorPro Reels (kiyim do'koni) — 2026-12-17
- `projects/bozor-kiyim-2026-12-17`: 8 sahna, 34 s. Yangi: `reel` (ko'p kadrli tez kesish + `pops` kinetik yozuv), `benefits`, `ui` 3D kirish, o'tishlar (`trans`: whip/zoom/flash/up), UiMock: shop/stockone/kassashop/notifyshop.
- `scripts/synth_bed.py` — original musiqa va SFX; make_video build: `"music":"synth"`, `"sfx":true`.
- Voice backend ish oxirida to'xtatiladi (bash scripts/start_voice.sh bilan qayta yoqiladi).

## Oyat + 3D kosmos (2026-12-29) — QORALAMA
- `projects/oyat-falak-2026-12-29` (Yosin 36:40, 9:16, ~52 s). Blender: `scenes3d/space.py` (bpy 5.3, Python 3.13 venv: `pip install bpy`), galaktika: `scenes3d/galaxy.py` (numpy), yozuvlar: `build.mjs`, yig'ish: `compose.py`. Teksturalar `broll/tex` (gitda yo'q; npm `three-globe` va `satviz` paketlaridan), manbalar CREDITS.md da.
- Yangi ovoz: Gapiring v2, CC BY 4.0 (tijoratga ruxsat, muallif ko'rsatiladi): `scripts/tts_gapiring.py`, `tokenizers<0.23` shart.
- Qoida: oyat matni faqat Tanzil'dan, AI bilan tilovat yo'q, oyat ostida musiqa yo'q. Ovoz: m1 (erkak) — foydalanuvchi TASDIQLAGAN. Ochiq: tarjimaga tijoriy ruxsat.
- v2 (2026-12-30): arabcha matn o'rniga lotincha tarjima + oyat raqami, soddaroq tushuntirish, ~65 s. Full HD render: `space.py ... --scale 100 --spp 8 --threads 1`, 4 ta jarayon (~5-6 soat), galaktika `galaxy.py hd/gal 594 1080 1920`; keyin `compose.py hd ov2 OUT --w 1080`. Kadr sonlari `compose.py` dagi `shots` da. Kadrlar faqat sessiya konteynerida.

## Bilimli bolajon bilan bog'liqlik (2026-12-30)
- Foydalanuvchi qarori: oyat/hadisli videolar ustoz ko'rmaguncha reklama qilinmaydi va joylanmaydi; ustoz javobini o'zi aytadi. Matnlar sodda bo'lsin.
- `Shohruh459/Bilimli-bolajon` (public) faqat o'qildi. Undagi qoidalar: tasdiqlanmagan diniy matn yo'q, oyat/hadisni sun'iy ovoz o'qimaydi, tashqi so'rov yo'q, arzon telefon, rasmlar jami <= 1500 KB.
- So'rov: ilova ko'rinishi film kabi realroq bo'lsin. Reja: Full HD oyat videosi tugagach BITTA ekran (start) namunasi shu sessiyada, eski/yangi yonma-yon; ma'qullansa qolganlari. Rasm kodi: `tools/rasm3d/` (bpy).

## Yangilanish (2026-12-30) — Bilimli bolajon: Koinot va O'rmon ko'rinishlari
- Repo `Shohruh459/bilimli-bolajon`, tarmoq `claude/koinot-ormon-korinishi` (main'ga QO'SHILMAGAN; main'ga push = jonli saytga chiqish, buni egasi hal qiladi).
- Koinot (fazogir, o'g'li tanladi), O'rmon (olmaxon, qizi tanladi), Bog' ham qoldi. Lint, unit, build, 160 ta e2e — toza.
- Tavsiyalar aytildi, javob kutilmoqda: videolar — "Ota-ona bilan" bo'limida, ustoz ruxsatidan keyin; ixtiyoriy yordam kartasi — faqat ota-ona panelida; 10 000 so'mlik qulf tavsiya etilmadi. Pul olishdan OLDIN CC BY-NC ovozlar Gapiring yoki jonli ovozga almashtiriladi.
- Oyat videosi Full HD: kadrlar scratchpad `t/hd` da, `t/hd.sh` davom ettiradi (`projects/oyat-falak-2026-12-29`).
- Foydalanuvchi 2026-12-30 da HAMMA takliflarga rozi bo'ldi. Qilindi (o'sha tarmoqda): ota-ona ekranida "Ota-ona bilan köramiz" va yashirin "Loyihaga yordam" (karta raqami yo'q). Egasidan kutilyapti: ovoz tanlovi (4 namuna yuborildi, Gapiring: 1 f1/cheerful, 2 f1/warm, 3 f1/narrator tale, 4 m1/cheerful), karta raqami, main'ga chiqarish ruxsati.
- Ovoz tanlangach: `npm run tts:reja -- --force` → `scripts/gen_gapiring.py` (~368 ibora) → egasi eshitadi → manifest, test (seed 42), Sozlamalar litsenziya yozuvi va docs yangilanadi. Keyin: har bolaga alohida profil.
- 2026-12-30: egasi **2-ovozni** (ayol, iliq: Gapiring f1/assistant/warm) tanladi; karta raqami keyinroq. 368 ibora yangidan yozildi va nutqni tanish dasturi bilan tekshirildi (`scripts/ovoz_tekshir.py`; qisqa so'zlarda model ortiqcha tovush qo'shadi, shuning uchun variantlardan tanlanadi). Eng qiyin 25 tasi egasiga eshitishga yuborildi (`ovoz-tekshirish.mp4`) — raqamini aytganlarini qayta yozish kerak.
- Har bolaga alohida profil qo'shildi (`storage.ts`, `bolalar.ts`, `kim.ts`). main'ga chiqarish — hali ruxsat yo'q.

## Yangilanish (2026-12-30, oyat videosi tayyor; ovoz tuzatishlari)
- `projects/oyat-falak-2026-12-29/out/oyat-falak_final.mp4` (1080x1920, 64.8 s, 64 MB, −14.3 LUFS, qc toza) foydalanuvchiga yuborildi. **Ustoz ruxsatisiz eʼlon/reklama yoʻq.** Tarjimadan tijoriy foydalanish ruxsati ochiq.
- Bilimli bolajon: foydalanuvchi 25 iborani eshitdi: "Ofarin" → "afarin" eshitiladi, "Je, jo'ja"da "Je" yoʻq, qolgani yaxshi. Nomzodlar `.tts-work/nomzod/` da, `ovoz-tekshirish-2.mp4` yuborildi: 1–3 Ofarin (~12, ~32, ~02), 4–5 Je (~21, ~26), 6 Ze (~05), 7 He (~02), 8–14 hozirgi yozuvlar (l n k m p q ch). **Tanlov kutilmoqda**, ilovaga hali qoʻyilmagan.
- Tanlangach: nomzodni `.tts-work/yangi/<kalit>.mp3` ga koʻchir → `gen_gapiring.py --ilovaga .tts-work/yangi` → testlar → push. main'ga chiqarish (PR) ruxsati ham kutilmoqda.
- Tanlov (2026-12-30): Ofarin ~32, Je ~26, Ze ~05, He ~02 ilovaga qoʻyildi va branchga push qilindi. m/p/q ("im", "pa", "K" eshitilgan) qayta yozildi: `ovoz-tekshirish-3.mp4` — 1–3 m (~3110, ~3204, ~3008), 4–6 p (~3301, ~3208, ~3205), 7–9 q (~3309, ~4302, ~3109). **Tanlov kutilmoqda**, keyin e2e va PR (ruxsat bilan).
- m ~3110, p ~3301, q ~3309 tanlandi va qoʻyildi; e2e 164/164. **PR #17 ochildi** (Bilimli-bolajon, foydalanuvchi ruxsati bilan); main'ga foydalanuvchi oʻzi birlashtiradi. Boshqa sessiyaning PR #16 (0.24.0) bilan `src/app/app.ts`, `src/engine/storage.ts` da toʻqnashadi; #16 dagi 42 ovoz eski OmniVoice'da. Taklif: avval #16, keyin #17 ga main'ni qoʻshib, 42 iborani yangi ovozda yozish.
- **PR #17 ni foydalanuvchi birlashtirdi** (main bcdc3f8, Deploy muvaffaqiyatli). Jonli saytni bu sessiyadan ochib boʻlmaydi (tarmoq ruxsati yoʻq) — foydalanuvchi telefonda tekshiradi. Endi PR #16 ni main'ga moslash va 42 iborani yangi ovozda yozish kerak (ruxsat soʻralgan).
- **PR #18** (Bilimli-bolajon) ochildi: dunyo tanlash ekrani `#/yosh/..` da ham chiqadi, "Kim oʻynaydi?" ham; "isitadi" qayta yozildi. Foydalanuvchi "aysitadi" xatosini topdi — ASR ham koʻrsatgan edi, demak ≥0.1 farqli iboralar shubhali. Ular `.tts-work/katta/` da 10 tadan variant bilan qayta yozilyapti (natija0/1.json), keyin tanlab foydalanuvchiga eshittirish. PR #16 hali moslanmagan. Foydalanuvchi sinov paytida topgan xatolarini yozib boradi.
- PR #18 birlashtirildi (main 9763195). 80 ta qayta yozilgan ibora `.tts-work/katta/tayyor/` da, raqamlar tartibi `.tts-work/katta/tartib.json`; `ovoz-tekshirish-4.mp4` yuborildi, **foydalanuvchi yomonlarining raqamini aytadi**, qolgani `yangi/` ga koʻchirilib `--ilovaga` → yangi PR (ruxsat bilan).

## Yangilanish (2027-01-01, ilova ovozi)
- 80 talikdan 6 (romb), 35/53 (toʻqqiz), 61 (le) xato, qolgani tasdiqlandi. Matnda "toqqiz" → **"töqqiz"** tuzatildi (`phrases.ts`, `numbers.ts`, test; PR #16 da ham bor). 51 yozuvdan oxirgi soʻzdan keyingi ortiqcha tovush ("kulgi") kesildi: yangi vosita `ovoz_tekshir.py --dum PAPKA` (har yozishdan keyin ishlatilsin).
- Yakuniy toʻplam: `.tts-work/yangi2/` (ilovaga hali qoʻyilmagan, branchda commit qilinmagan). `ovoz-tekshirish-5.mp4` yuborildi: 1–3 romb (`.tts-work/romb/a,b,c`), 4 le, 5–9 toʻqqiz, 10–21 kesilganlardan namuna. Tasdiqdan keyin: `gen_gapiring.py --ilovaga .tts-work/yangi2` → testlar → PR.
- Romb = 2-variant (b), "Ha, bu, toʻqqiz" sekinroq yozildi (~36; zaxira ~31, ~37 `.tts-work/sakkiz/`). 124 mp3 branch `claude/koinot-ormon-korinishi` da commit+push, e2e 166/166. **PR ochishga ruxsat soʻralgan, javob kutilmoqda.** Keyin: PR #16 ni moslash.
- **PR #19** ochildi (124 ovoz, "töqqiz"); birlashtirishni foydalanuvchi qiladi. Undan keyin PR #16 ni moslash.
- **PR #19 birlashtirildi**, deploy muvaffaqiyatli. **PR #20** ochildi (branch `claude/yangi-oyinlar-moslash`): #16 ning yangi main'ga moslangan nusxasi (0.24.0), ichida #16 ning commit'i ham bor — #20 birlashsa GitHub #16 ni oʻzi yopadi. 42 ibora Gapiring'da yozildi, foydalanuvchi eshitib tasdiqladi (`qur.intro` = 3-variant, `.tts-work/kel/~04`); yakuniy toʻplam `.tts-work/yangi2` (410). Dam olish vaqti har bolaga alohida. Unit 496, e2e 198/198. Foydalanuvchi oʻzi birlashtiradi; keyin deploy'ni tekshirish.
- **PR #20 birlashtirildi** (main 3afd12d, deploy muvaffaqiyatli; #16 oʻzi yopildi). Foydalanuvchi iPhone'da tixo rejimda ovoz yoʻqligini topdi: branch `claude/iphone-tixo-ovoz` (dd2eda1) da `navigator.audioSession.type='playback'` + ota-ona sahifasida maslahat, testlar oʻtdi. Haqiqiy iPhone'da sinalmagan. **PR ochishga ruxsat soʻralgan.**
- Ommaga ochish taklifi: 10–20 oila → domen → Telegram/Instagram → Google Play → App Store. Domen keng tarqatishdan OLDIN tanlansin (manzil oʻzgarsa localStorage'dagi yulduzlar yoʻqoladi).
- **PR #21** ochildi (iPhone tixo). Foydalanuvchi test gʻoyasini aytdi: yoshga qarab joylar yopiq, testdan keyin ochiladi, ota-onaga bola holati chiqadi. Taklif yuborildi ("Yulduzli sinov"), **javob kutilmoqda, kod yozilmagan**. Muhim fakt: hozir daraja 3 marta tugatilsa ochiladi, xatolar hisoblanmaydi va saqlanmaydi.
- **PR #21 birlashdi** (iPhone ovozi; foydalanuvchining iPhone sinovi javobi kutilmoqda). Foydalanuvchi sinov taklifini maʼqulladi: 1-qism — **bola holati** (0.25.0) branch `claude/bola-holati` da: birinchi javoblar hisobi, ota-ona ekranida Biladi/Örganyapti/Yordam kerak, adashishlar, uy mashqi. Unit 505. PR uchun ruxsat soʻralgan. 2-qism: "Yulduzli sinov" + yopiq joylar (5 va 6–7; 3–4 da yopilmaydi), iboralarni avval eshittirish.
- **PR #22** ochildi (0.25.0 bola holati), e2e 222/222. Birlashtirishni foydalanuvchi qiladi; keyin deploy tekshiruvi. Soʻng 3–5 kunlik haqiqiy natija surati asosida "Yulduzli sinov".
- **PR #22 birlashdi** (main 767dd4d). Kutilmoqda: iPhone tixo sinovi javobi; 3–5 kundan keyin har bolaning "Natijalar" surati → "Yulduzli sinov".
- **Telegram mini app** (foydalanuvchi maʼqulladi): branch `claude/telegram-mini-app`, 0.26.0. Bot yoʻriqnomasi `projects/ilova-korinish/TELEGRAM-BOT.md`; botni foydalanuvchi ochadi, token kerak emas. iPhone tixo rejimida ovoz chiqdi (tasdiqlandi).
- Bot ochildi: `@ilmli_bolajon_bot` (nomi "Ilmli bolajon"). About/Description matnlari va rasmi berildi; telefonda sinash kutilmoqda.
- **PR #23** ochildi (0.26.0 Telegram). Eski versiya iPhone Telegramʼda ochildi, yulduz saqlandi. Birlashgach: telefonda surish/yopish/"Brauzerda ochish" tekshiruvi → `projects/ilova-korinish/OILALARGA-XABAR.md` bilan 10–20 oila.
- **PR #23 birlashdi** (main 5447769). Kutilmoqda: Telegramʼda surish/yopish/"Brauzerda ochish" tekshiruvi, soʻng oilalarga xabar.
- **0.27.0** branch `claude/harf-va-yuklash` (PR yoʻq): foizli yuklanish, "Yangi versiya oçilmoqda", harf kartalari kesilmaydi. Xato: `harflar.top.e` "A" deb oʻqilgan; 4 variant `ovoz-tekshirish-9.mp4` da (8-videoda yigʻish xatosidan aks-sado bor edi: `adelay` faqat bitta kanalga tushgan — `adelay=…:all=1` ishlat) (1–4 = `.tts-work/harf27/harflar.top.e~06, ~08, ~14, ~25`; 6 = `v~05`, 8 = `f~01`), tanlov kutilmoqda.
- Yangi gʻoya (foydalanuvchi): kattalar uchun arab tili/talaffuz va Qurʼon-hadis asosida bilim testlari (erkak/ayol alohida), qiynalganini takrorlash. Taklif berildi, javob kutilmoqda. Ustoz tasdigʻisiz matn chiqarilmaydi, iymon ballga solinmaydi.
- 0.27.0 toʻliq e2e 238/238; ovoz tanlovidan keyin PR.
- E/Ve/Fe (1, 6, 8) tanlandi va 0.27.0 branchiga qoʻyildi. Ilovada baʼzi ovozlarda aks-sado: ustma-ust chalish yoʻq, fayllarda aniq aks-sado topilmadi; 5 shubhali `ovoz-tekshirish-10.mp4` (kattakichik.top.kichik, harflar.soz.k, husnixat.daraja-ochildi, ranglar.daraja-ochildi, tafakkur.gul) — javob kutilmoqda. PR uchun ruxsat soʻralgan.
- **PR #24** ochildi (0.27.0). Birlashgach foydalanuvchi tekshiradi, soʻng oilalarga xabar.
- **PR #24 birlashdi** (main 15f66b4, 0.27.0). Kutilmoqda: E harfi va foizli ekran tekshiruvi; aks-sado qaysi ovozda; oilalarga xabar yuborish qarori.
