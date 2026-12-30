// Yozuvlarni (shaffof PNG) Chromium bilan chizadi: node build.mjs OUT_DIR
import {createRequire} from 'module'; import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
const {chromium} = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url)), out = process.argv[2]; fs.mkdirSync(out, {recursive: true});
const nm = path.join(here, '../../templates/remotion/node_modules/@fontsource');
const b64 = f => 'data:font/woff2;base64,' + fs.readFileSync(f).toString('base64');
const face = (fam, w, f, r = '') => `@font-face{font-family:"${fam}";font-weight:${w};src:url(${b64(f)}) format("woff2");${r}}`;
const EXT = 'unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1EFF;';
const css = [500, 700].flatMap(w => [face('M', w, `${nm}/montserrat/files/montserrat-latin-ext-${w}-normal.woff2`, EXT), face('M', w, `${nm}/montserrat/files/montserrat-latin-${w}-normal.woff2`)]).join('')
 + face('P', 600, `${nm}/playfair-display/files/playfair-display-latin-600-normal.woff2`);
// Tarjima so'zma-so'z (o'zgartirilmagan); aytilayotgan qism yorishadi. Arabcha matn (ayah_36_40.txt) foydalanuvchi so'rovi bilan olib tashlangan.
const P1 = 'Na quyoshning oyga yetib olmog‘i durust bo‘lar,', P2 = 'va na kecha kunduzdan o‘zib ketar.', P3 = 'Har biri falakda suzib yurar.';
const ay = n => `<div class="t" style="top:170px"><div class="k">Yosin surasi, 40-oyat</div><div class="a">${[P1, P2, P3].map((x, i) => `<p class="${n === 4 ? 'on' : i === n - 1 ? 'on now' : i < n ? 'on' : ''}">${x}${i === 2 ? ' <u>40</u>' : ''}</p>`).join('')}</div>${n === 4 ? '<div class="c" style="position:absolute;left:0;right:0;top:850px;margin:0">Tarjima: Shayx Muhammad Sodiq Muhammad Yusuf</div>' : ''}</div>`;
const T = {
 hook: `<div class="t" style="top:230px"><div class="h">Quyosh bir joyda<br><b>turibdimi?</b></div></div>`,
 intro: `<div class="t" style="top:330px"><div class="k">Qur’oni Karim</div><div class="h2">1400 yil avval<br>nozil bo‘lgan oyat</div></div>`,
 ay1: ay(1), ay2: ay(2), ay3: ay(3), ay4: ay(4),
 oddiy: `<div class="t" style="top:170px"><div class="k">Oddiy qilib aytganda</div><div class="h2" style="font-size:62px;margin-top:16px">Quyoshning ham, Oyning ham<br><b>o‘z yo‘li bor</b></div></div>`,
 moon: `<div class="t" style="top:160px"><div class="k">Oy har soniyada</div><div class="n">≈ 1 <i>km</i></div><div class="s2">yo‘l bosadi</div></div>`,
 gal0: `<div class="t" style="top:190px"><div class="k">Quyosh ham to‘xtab turmaydi</div><div class="h2">Galaktikamiz markazi<br><b>atrofida aylanadi</b></div></div>`,
 gal: `<div class="t" style="top:210px"><div class="k">Quyosh har soniyada</div><div class="n">200+ <i>km</i></div><div class="s2">yo‘l bosadi</div></div>`,
 gal2: `<div class="t" style="top:1290px"><div class="s2">Toshkentdan Samarqandgacha<br><b>2 soniyaga yetmaydi</b></div></div>`,
 end: `<div class="t" style="top:1350px"><div class="h">Har biri<br><b>o‘z yo‘lida</b></div><div class="k" style="margin-top:44px">Yosin surasi, 40-oyat</div></div>`,
 note: `<div class="t" style="top:1650px"><div class="f">Masofa va o‘lchamlar shartli ko‘rsatilgan</div></div>`,
};
const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1080, height: 1920}});
for (const [k, h] of Object.entries(T)) {
 await p.setContent(`<style>${css}*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;color:#fff;font-family:M;font-weight:500;text-align:center}
 .t{position:absolute;left:80px;right:80px;text-shadow:0 2px 6px rgba(0,0,0,.75),0 0 44px rgba(0,0,0,.8)}
 .h{font:600 104px/1.16 P}.h b,.s b,.s2 b{color:#ffd27a;font-weight:inherit}.h2{font:600 76px/1.22 P;margin-top:28px}
 .k{font-weight:700;font-size:38px;letter-spacing:1px;color:#ffd27a}.s{font-weight:700;font-size:60px;line-height:1.32}.s2{font-weight:500;font-size:46px;line-height:1.4}.s2 b{font-weight:700;font-size:62px}
 .c{font-weight:700;font-size:30px;line-height:1.4;margin-top:24px;color:#fff}.n{font:700 176px/1.15 M;letter-spacing:-4px;margin-top:10px}.n i{font:500 70px M;letter-spacing:0}
 .f{font-size:30px;color:#c3ccd9}.h2 b{color:#ffd27a;font-weight:inherit}.a{margin-top:26px}.a p{font-weight:700;font-size:58px;line-height:1.28;margin-top:14px;text-wrap:balance;opacity:0}.a p.on{opacity:1}.a p.now{color:#ffd27a}.a u{display:inline-block;width:74px;height:74px;line-height:68px;border:3px solid #ffd27a;border-radius:50%;font-size:34px;text-decoration:none;color:#ffd27a;vertical-align:middle;margin-left:10px}</style>${h}`);
 await p.evaluate(() => document.fonts.ready);
 const bad = await p.evaluate(() => { const o = [...document.querySelectorAll('.t *')].filter(e => { const r = e.getBoundingClientRect(); return r.left < 60 || r.right > 1020 || e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display === 'block'; }); return o.length; });
 await p.screenshot({path: `${out}/${k}.png`, omitBackground: true}); console.log(k, bad ? 'CHETDAN CHIQDI' : 'ok');
}
await b.close();
