// BozorPro ilova ekranlarining animatsiyali sxemasi (Remotion). Yozuvlar va ranglar haqiqiy ilova kodidan olingan
// (Mini App: BRAND #1D9E75 / DARK #0F6E56; Kassa to'lov turlari; Telegram bot xabar matnlari).
// Ma'lumotlar (nomlar, narxlar, sanalar) — NAMUNA. Har bir ekran t (soniya) bo'yicha animatsiya qiladi.
import React from 'react';
import {Easing, interpolate} from 'remotion';

const BRAND = '#1D9E75', DARK = '#0F6E56', INK = '#1F2937', MUTE = '#6B7280', LINE = '#E5E7EB', BG = '#F3F4F6';
const F = 'var(--fb, Montserrat, "Noto Sans", "DejaVu Sans", sans-serif)';
const ez = (x) => interpolate(Math.max(0, Math.min(1, x)), [0, 1], [0, 1], {easing: Easing.out(Easing.cubic)});
const at = (t, t0, d = 0.4) => ez((t - t0) / d);
const so = (n) => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + " so'm";

const Chip = ({children, on, color = BRAND, size = 22, pad = '8px 18px'}) => (
  <span style={{display: 'inline-block', fontSize: size, fontWeight: 700, padding: pad, borderRadius: 40, whiteSpace: 'nowrap',
    background: on ? color : '#fff', color: on ? '#fff' : INK, border: `2px solid ${on ? color : LINE}`, marginRight: 10, transition: 'none'}}>{children}</span>
);

const Tap = ({x, y, t, t0}) => {
  const p = at(t, t0, 0.25), pulse = ez((t - t0 - 0.1) / 0.4);
  if (t < t0 - 0.1) return null;
  return (<div style={{position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(29,158,117,.35)', border: '3px solid #fff',
    boxShadow: '0 4px 16px rgba(0,0,0,.3)', opacity: Math.min(1, p) * (1 - 0.7 * pulse), transform: `scale(${0.6 + 0.6 * pulse})`}} />);
};

const NOTE = <div style={{position: 'absolute', right: 14, bottom: 8, fontSize: 15, color: '#9CA3AF', fontWeight: 600}}>Namunaviy maʼlumot</div>;

// ── 1. Mini App: do'kon katalogi (telefon 508x748) ──
const Catalog = ({t}) => {
  const items = [['🧴', 'Erkaklar atiri', 'Parfyum', 280000], ['🌸', 'Ayollar atiri', 'Parfyum', 310000], ['💊', 'Vitamin D3', 'BAD', 95000], ['🐟', 'Omega-3', 'BAD', 140000]];
  const cat = t > 2.2 ? 1 : 0;
  const shown = items.filter((it, i) => cat === 0 ? true : it[2] === 'BAD' || i === 1);
  return (
    <div style={{width: '100%', height: '100%', background: BG, fontFamily: F, position: 'relative'}}>
      <div style={{background: `linear-gradient(135deg, ${DARK}, ${BRAND})`, padding: '34px 22px 18px', color: '#fff'}}>
        <div style={{fontSize: 30, fontWeight: 800}}>Atir va vitaminlar</div>
        <div style={{fontSize: 18, opacity: .9, marginTop: 2}}>🕘 Ochiq · yetkazish va olib ketish</div>
      </div>
      <div style={{padding: '14px 18px 0', whiteSpace: 'nowrap', overflow: 'hidden'}}>
        <Chip on={cat === 0}>Hammasi</Chip><Chip on={cat === 1}>BAD</Chip><Chip>Parfyum</Chip>
      </div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, padding: '14px 18px'}}>
        {items.map(([e, n, c, p], i) => {
          const vis = cat === 0 || c === 'BAD' || i === 1;
          const a = at(t, 0.3 + i * 0.18);
          const added = t > 3.4 && i === 2;
          return (<div key={i} style={{width: 222, background: '#fff', borderRadius: 18, overflow: 'hidden', boxShadow: '0 3px 12px rgba(0,0,0,.08)', opacity: a * (vis ? 1 : 0.25), transform: `translateY(${(1 - a) * 40}px)`}}>
            <div style={{height: 130, background: c === 'BAD' ? '#E6F5EF' : '#FFF4E0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70}}>{e}</div>
            <div style={{padding: '10px 14px 14px'}}>
              <div style={{fontSize: 21, fontWeight: 700, color: INK}}>{n}</div>
              <div style={{fontSize: 22, fontWeight: 800, color: DARK, marginTop: 4}}>{so(p)}</div>
              <div style={{marginTop: 8, textAlign: 'center', fontSize: 19, fontWeight: 700, color: '#fff', background: added ? '#10B981' : BRAND, borderRadius: 12, padding: '7px 0'}}>{added ? '✅ Qo‘shildi!' : '🛒 Savatga'}</div>
            </div>
          </div>);
        })}
      </div>
      <Tap x={150} y={190} t={t} t0={2.0} />
      <Tap x={150} y={600} t={t} t0={3.3} />
      {NOTE}
    </div>
  );
};

// ── 2. Mini App: mahsulot — turi va hajm tanlash ──
const Variants = ({t}) => {
  const tur = t > 1.2 ? 1 : -1, haj = t > 2.2 ? 1 : -1;
  const ready = tur >= 0 && haj >= 0;
  const done = t > 3.6;
  return (
    <div style={{width: '100%', height: '100%', background: '#fff', fontFamily: F, position: 'relative'}}>
      <div style={{height: 250, background: '#FFF4E0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 150}}>🧴</div>
      <div style={{padding: '18px 24px'}}>
        <div style={{fontSize: 32, fontWeight: 800, color: INK}}>Erkaklar atiri</div>
        <div style={{fontSize: 28, fontWeight: 800, color: DARK, margin: '4px 0 14px'}}>{ready ? so(haj === 1 ? 280000 : 190000) : 'narxi tanlovga qarab'}</div>
        <div style={{fontSize: 20, color: MUTE, fontWeight: 700, marginBottom: 8}}>Turi</div>
        <div style={{whiteSpace: 'nowrap'}}>{['Oud', 'Fresh', 'Sport'].map((x, i) => <Chip key={x} on={tur === i} size={23}>{x}</Chip>)}</div>
        <div style={{fontSize: 20, color: MUTE, fontWeight: 700, margin: '16px 0 8px'}}>Hajmi</div>
        <div style={{whiteSpace: 'nowrap'}}>{['30 ml', '50 ml', '100 ml'].map((x, i) => <Chip key={x} on={haj === i - 0 && i === 1} size={23}>{x}</Chip>)}</div>
        <div style={{fontSize: 18, marginTop: 14, color: '#F59E0B', fontWeight: 700, opacity: ready ? 0 : 1, height: 24}}>{ready ? '' : '⚠️ Savatga qo‘shish uchun turi va hajmni tanlang'}</div>
      </div>
      <div style={{position: 'absolute', left: 18, right: 18, bottom: 22}}>
        <div style={{padding: '16px 0', textAlign: 'center', borderRadius: 16, fontSize: 24, fontWeight: 800, color: ready ? '#fff' : '#9CA3AF', background: !ready ? '#E5E7EB' : done ? '#10B981' : `linear-gradient(135deg, ${DARK}, ${BRAND})`}}>
          {!ready ? 'Turi va hajmni tanlang' : done ? '✅ Qo‘shildi!' : '🛒 Savatga qo‘shish'}
        </div>
      </div>
      <Tap x={210} y={452} t={t} t0={1.1} /><Tap x={225} y={548} t={t} t0={2.1} /><Tap x={254} y={690} t={t} t0={3.5} />
      {NOTE}
    </div>
  );
};

// ── 3. Kassa (kompyuter/telefon brauzeri) — laptop 952x532 ──
const Kassa = ({t}) => {
  const pays = [['💵', 'Naqd', '#10B981'], ['💳', 'Terminal', '#3B82F6'], ['📱', 'Click', '#6366F1'], ['📲', 'Payme', '#8B5CF6'], ['📒', 'Qarz', '#F59E0B']];
  const sel = t < 2.2 ? -1 : t < 3.0 ? 0 : t < 3.8 ? 1 : 2;
  const sold = t > 5.0;
  const lines = [['Erkaklar atiri 50 ml', 1, 280000], ['Vitamin D3', 2, 190000]];
  return (
    <div style={{width: '100%', height: '100%', background: BG, fontFamily: F, display: 'flex', position: 'relative'}}>
      <div style={{flex: 1.35, padding: 16}}>
        <div style={{background: '#fff', borderRadius: 12, padding: '10px 16px', fontSize: 20, color: '#9CA3AF', border: `2px solid ${LINE}`}}>🔍 Mahsulot qidirish…</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 14}}>
          {[['🧴', 'Erkaklar atiri', 280000], ['🌸', 'Ayollar atiri', 310000], ['💊', 'Vitamin D3', 95000], ['🐟', 'Omega-3', 140000], ['🍊', 'Vitamin C', 65000], ['🧬', 'Multivitamin', 120000]].map(([e, n, p], i) => (
            <div key={i} style={{width: 164, background: '#fff', borderRadius: 14, padding: 10, textAlign: 'center', opacity: at(t, 0.2 + i * 0.1), boxShadow: '0 2px 8px rgba(0,0,0,.07)', outline: ((i === 0 && t > 0.9 && t < 1.6) || (i === 2 && t > 1.3 && t < 1.9)) ? `4px solid ${BRAND}` : 'none'}}>
              <div style={{fontSize: 44}}>{e}</div><div style={{fontSize: 17, fontWeight: 700, color: INK}}>{n}</div><div style={{fontSize: 17, fontWeight: 800, color: DARK}}>{so(p)}</div>
            </div>))}
        </div>
      </div>
      <div style={{flex: 1, background: '#fff', padding: 18, borderLeft: `2px solid ${LINE}`, display: 'flex', flexDirection: 'column'}}>
        <div style={{fontSize: 26, fontWeight: 800, color: INK}}>Savat</div>
        <div style={{flex: 1, marginTop: 8}}>
          {lines.map(([n, q, p], i) => (<div key={i} style={{display: 'flex', justifyContent: 'space-between', fontSize: 19, padding: '8px 0', borderBottom: `1px solid ${LINE}`, opacity: at(t, 0.9 + i * 0.4), color: INK, fontWeight: 600}}><span>{n} × {q}</span><span>{so(p)}</span></div>))}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 26, fontWeight: 800, color: DARK, margin: '6px 0 10px'}}><span>Jami</span><span>{so(470000)}</span></div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
          {pays.map(([ic, n, c], i) => <Chip key={n} on={sel === i} color={c} size={17} pad="6px 12px">{ic} {n}</Chip>)}
        </div>
        <div style={{marginTop: 12, textAlign: 'center', fontSize: 24, fontWeight: 800, color: '#fff', borderRadius: 14, padding: '12px 0', background: sold ? '#10B981' : `linear-gradient(135deg, ${DARK}, ${BRAND})`}}>{sold ? '✅ Sotildi' : 'Sotish'}</div>
      </div>
      {NOTE}
    </div>
  );
};

// ── 4. Bitta qoldiq: Mini App + Kassa → bitta ombor (to'liq kartochka 940x700) ──
const StockFlow = ({t}) => {
  const q = t < 1.8 ? 12 : t < 3.4 ? 11 : 10;
  const f1 = ez((t - 1.2) / 0.6), f2 = ez((t - 2.8) / 0.6);
  const Box = ({e, a, b, c, op = 1}) => (<div style={{width: 380, background: '#fff', borderRadius: 28, padding: '26px 20px', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.12)', opacity: op}}>
    <div style={{fontSize: 70}}>{e}</div><div style={{fontSize: 36, fontWeight: 800, color: INK}}>{a}</div><div style={{fontSize: 24, color: MUTE, fontWeight: 600, marginTop: 4}}>{b}</div></div>);
  return (
    <div style={{width: '100%', height: '100%', background: `linear-gradient(160deg, #F7FBF9, #E6F5EF)`, fontFamily: F, position: 'relative', padding: 30, boxSizing: 'border-box'}}>
      <div style={{display: 'flex', justifyContent: 'space-between'}}>
        <Box e="📱" a="Onlayn" b="Telegram Mini App" op={at(t, 0.2)} />
        <Box e="🏪" a="Doʻkon" b="Kassa" op={at(t, 0.5)} />
      </div>
      <div style={{position: 'relative', height: 150}}>
        <div style={{position: 'absolute', left: 190, top: 0, width: 6, height: 150, background: BRAND, transformOrigin: '0 0', transform: `scaleY(${at(t, 0.9, 0.5)})`, borderRadius: 3}} />
        <div style={{position: 'absolute', right: 190, top: 0, width: 6, height: 150, background: BRAND, transformOrigin: '0 0', transform: `scaleY(${at(t, 1.0, 0.5)})`, borderRadius: 3}} />
        <div style={{position: 'absolute', left: 150, top: 150 * f1 - 60, fontSize: 50, opacity: (t > 1.1 && t < 2.1) ? 1 : 0}}>📦</div>
        <div style={{position: 'absolute', right: 150, top: 150 * f2 - 60, fontSize: 50, opacity: (t > 2.7 && t < 3.7) ? 1 : 0}}>📦</div>
      </div>
      <div style={{margin: '0 auto', width: 640, background: `linear-gradient(135deg, ${DARK}, ${BRAND})`, borderRadius: 32, padding: '30px 0', textAlign: 'center', color: '#fff', opacity: at(t, 0.8), boxShadow: '0 16px 40px rgba(15,110,86,.4)'}}>
        <div style={{fontSize: 34, fontWeight: 700, opacity: .95}}>Vitamin D3 — bitta qoldiq</div>
        <div style={{fontSize: 120, fontWeight: 800, lineHeight: 1.1}}>{q} <span style={{fontSize: 40}}>dona</span></div>
      </div>
      {NOTE}
    </div>
  );
};

// ── 5. Partiyalar va yaroqlilik muddati + Telegram eslatma (telefon) ──
const Batches = ({t}) => {
  const rows = [['Partiya 1', '14.03.2027', 24, '#F59E0B'], ['Partiya 2', '02.09.2027', 40, '#10B981']];
  return (
    <div style={{width: '100%', height: '100%', background: BG, fontFamily: F, position: 'relative'}}>
      <div style={{background: '#fff', padding: '34px 22px 14px', borderBottom: `2px solid ${LINE}`}}>
        <div style={{fontSize: 26, fontWeight: 800, color: INK}}>💊 Vitamin D3</div>
        <div style={{fontSize: 19, color: MUTE, marginTop: 2, fontWeight: 600}}>Yaroqlilik muddati partiya boʻyicha</div>
      </div>
      <div style={{padding: 18}}>
        {rows.map(([n, d, q, c], i) => (<div key={i} style={{background: '#fff', borderRadius: 16, padding: '16px 18px', marginBottom: 12, borderLeft: `8px solid ${c}`, boxShadow: '0 3px 10px rgba(0,0,0,.07)', opacity: at(t, 0.3 + i * 0.3), transform: `translateX(${(1 - at(t, 0.3 + i * 0.3)) * 50}px)`}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 23, fontWeight: 800, color: INK}}><span>{n}</span><span>{q} dona</span></div>
          <div style={{fontSize: 20, color: MUTE, fontWeight: 600, marginTop: 4}}>Muddati: {d}</div></div>))}
      </div>
      <div style={{position: 'absolute', left: 14, right: 14, top: 400 + (1 - at(t, 1.6, 0.5)) * 60, opacity: at(t, 1.6, 0.5), background: '#fff', borderRadius: 20, padding: '18px 20px', boxShadow: '0 12px 36px rgba(0,0,0,.25)', border: `2px solid ${LINE}`}}>
        <div style={{fontSize: 17, color: '#2AABEE', fontWeight: 800, marginBottom: 6}}>✈️ BozorPro bot</div>
        <div style={{fontSize: 22, fontWeight: 800, color: INK}}>📅 Partiya yaroqlilik muddati!</div>
        <div style={{fontSize: 20, color: INK, marginTop: 6, lineHeight: 1.4}}>Mahsulot: <b>Vitamin D3</b><br />Muddati: <b>14.03.2027</b><br />Holat: ⚠️ 3 kun qoldi<br />Shu partiyada qoldi: <b>24 dona</b></div>
      </div>
      {NOTE}
    </div>
  );
};

// ── 6. Telegram bot xabarlari: yangi buyurtma + zaxira kam ──
const Notify = ({t}) => {
  const Msg = ({t0, children, y}) => (<div style={{background: '#fff', borderRadius: '22px 22px 22px 6px', padding: '16px 20px', marginBottom: 16, boxShadow: '0 4px 14px rgba(0,0,0,.12)', opacity: at(t, t0, 0.4), transform: `translateY(${(1 - at(t, t0, 0.4)) * 40}px) scale(${0.95 + 0.05 * at(t, t0, 0.4)})`, fontSize: 21, color: INK, lineHeight: 1.45}}>{children}</div>);
  return (
    <div style={{width: '100%', height: '100%', background: '#DCE9F0', fontFamily: F, position: 'relative'}}>
      <div style={{background: '#2AABEE', padding: '34px 22px 14px', color: '#fff', fontSize: 26, fontWeight: 800}}>✈️ BozorPro bot</div>
      <div style={{padding: '22px 16px'}}>
        <Msg t0={0.4}><b style={{fontSize: 23}}>🛍 Yangi buyurtma!</b><br />📦 Mahsulotlar: 2 ta<br />💰 Summa: <b>{so(470000)}</b><br />🚗 Yetkazish</Msg>
        <Msg t0={1.8}><b style={{fontSize: 23}}>📦 Zaxira kam!</b><br />Mahsulot: <b>Vitamin C</b><br />Qoldi: <b>3 dona</b><br />Chegara: 5 dona<br />Iltimos, zaxirani toʻldiring!</Msg>
      </div>
      {NOTE}
    </div>
  );
};

// ── 7. Hisobot va qarz daftari (kompyuter) ──
const Reports = ({t}) => {
  const bars = [['Naqd', 52, '#10B981'], ['Terminal', 28, '#3B82F6'], ['Click', 14, '#6366F1'], ['Qarz', 6, '#F59E0B']];
  return (
    <div style={{width: '100%', height: '100%', background: BG, fontFamily: F, padding: 20, boxSizing: 'border-box', position: 'relative'}}>
      <div style={{display: 'flex', gap: 14}}>
        {[['Bugungi tushum', so(3860000), DARK], ['Foyda', so(1240000), '#10B981'], ['Qarzdorlar', '3 ta', '#F59E0B']].map(([a, b, c], i) => (
          <div key={i} style={{flex: 1, background: '#fff', borderRadius: 16, padding: '14px 18px', borderTop: `6px solid ${c}`, opacity: at(t, 0.2 + i * 0.2), transform: `translateY(${(1 - at(t, 0.2 + i * 0.2)) * 30}px)`}}>
            <div style={{fontSize: 18, color: MUTE, fontWeight: 700}}>{a}</div><div style={{fontSize: 28, fontWeight: 800, color: INK, marginTop: 4}}>{b}</div></div>))}
      </div>
      <div style={{display: 'flex', gap: 14, marginTop: 16}}>
        <div style={{flex: 1.2, background: '#fff', borderRadius: 16, padding: '16px 20px'}}>
          <div style={{fontSize: 21, fontWeight: 800, color: INK, marginBottom: 10}}>To‘lov usullari</div>
          {bars.map(([n, v, c], i) => (<div key={n} style={{display: 'flex', alignItems: 'center', gap: 10, margin: '10px 0'}}>
            <div style={{width: 92, fontSize: 18, fontWeight: 700, color: INK}}>{n}</div>
            <div style={{flex: 1, height: 22, background: '#F3F4F6', borderRadius: 11}}><div style={{width: `${v * at(t, 0.8 + i * 0.2, 0.7)}%`, height: '100%', background: c, borderRadius: 11}} /></div></div>))}
        </div>
        <div style={{flex: 1, background: '#fff', borderRadius: 16, padding: '16px 20px'}}>
          <div style={{fontSize: 21, fontWeight: 800, color: INK, marginBottom: 6}}>📒 Qarz daftari</div>
          {[['Mijoz 1', 180000], ['Mijoz 2', 95000], ['Mijoz 3', 60000]].map(([n, v], i) => (<div key={n} style={{display: 'flex', justifyContent: 'space-between', fontSize: 18, padding: '9px 0', borderBottom: `1px solid ${LINE}`, color: INK, fontWeight: 600, opacity: at(t, 1.6 + i * 0.3)}}><span>{n}</span><span style={{color: '#E24B4A', fontWeight: 800}}>{so(v)}</span></div>))}
        </div>
      </div>
      {NOTE}
    </div>
  );
};

export const UiScreen = ({type, t}) => {
  if (type === 'catalog') return <Catalog t={t} />;
  if (type === 'variants') return <Variants t={t} />;
  if (type === 'kassa') return <Kassa t={t} />;
  if (type === 'stock') return <StockFlow t={t} />;
  if (type === 'batches') return <Batches t={t} />;
  if (type === 'notify') return <Notify t={t} />;
  if (type === 'reports') return <Reports t={t} />;
  return null;
};
