import React, {createContext, useContext, useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, useVideoConfig,
  interpolate, spring, Easing, delayRender, continueRender} from 'remotion';
import {UiScreen} from './UiMock';
// Ixtiyoriy shriftlar (OFL, npm: @fontsource): scenes.json da "fontBody"/"fontDisplay" bilan yoqiladi. Standart — Noto Sans.
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/playfair-display/800.css';

const STACK = '"Noto Sans", "DejaVu Sans", Arial, sans-serif';
const FONT = `var(--fb, ${STACK})`;     // asosiy matn (subtitr, yozuvlar)
const DISPLAY = `var(--fd, ${STACK})`;  // sarlavha shrifti (karta, markaz nomi)
// Shrift to'liq yuklanmaguncha kadr olinmasin (aks holda birinchi kadrlar zaxira shriftda chiqadi)
const FontGate = ({families}) => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(families.flatMap((f) => [700, 800].map((w) => document.fonts.load(`${w} 48px "${f}"`, 'Oʻʼo0Aa1')))).then(() => continueRender(h), () => continueRender(h));
  }, []);
  return null;
};
const DEFAULT_ACCENT = '#35d6c0';
const AccentCtx = createContext(DEFAULT_ACCENT);
const X_DEFAULT = 12; // crossfade, kadr (0.4 s); Montage'da xfadeFrames prop bilan o'zgartiriladi

const useIn = (delay = 0, damping = 18) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness: 110}});
};

const FadeEdges = ({children, dur, x, trans = 'fade'}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, x, dur - x, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const e = 1 - Math.pow(1 - Math.min(1, f / Math.max(1, x)), 3);
  let st = {opacity: o};
  if (trans === 'whip') st = {opacity: Math.min(1, f / (x * 0.4)) * (f > dur - x ? o : 1), transform: `translateX(${(1 - e) * 1080}px)`, filter: `blur(${(1 - e) * 22}px)`};
  else if (trans === 'zoom') st = {opacity: Math.min(1, f / (x * 0.6)) * (f > dur - x ? o : 1), transform: `scale(${1 + (1 - e) * 0.55})`, filter: `blur(${(1 - e) * 14}px)`};
  else if (trans === 'up') st = {opacity: Math.min(1, f / (x * 0.5)) * (f > dur - x ? o : 1), transform: `translateY(${(1 - e) * 1200}px)`, filter: `blur(${(1 - e) * 16}px)`};
  return (
    <AbsoluteFill style={st}>
      {children}
      {trans === 'flash' ? <AbsoluteFill style={{background: '#fff', opacity: Math.max(0, 0.85 * (1 - f / (x * 1.2)))}} /> : null}
    </AbsoluteFill>
  );
};

const Clip = ({src, from, dur, cx = 0.5, dim = 0, filt, zoom = 0.08, zoomOut = false}) => {
  const f = useCurrentFrame();
  const scale = interpolate(f, [0, dur], zoomOut ? [1 + zoom, 1.0] : [1.0, 1 + zoom], {easing: Easing.inOut(Easing.quad)});
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(from * 30)}
        style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${cx * 100}% 50%`,
          transform: `scale(${scale})`, transformOrigin: `${cx * 100}% 50%`, filter: filt || undefined}} />
      <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 55%, rgba(0,0,0,.65) 100%)'}} />
    </AbsoluteFill>
  );
};

const Title = ({text, sub, top = false}) => {
  const ACCENT = useContext(AccentCtx);
  const p = useIn(6, 16);
  const line = useIn(14, 22);
  const sp = interpolate(p, [0, 1], [40, 6]);
  return (
    <AbsoluteFill style={{justifyContent: top ? 'flex-start' : 'center', alignItems: 'center', paddingTop: top ? 240 : 0}}>
      <div style={{fontFamily: FONT, fontWeight: 800, whiteSpace: 'pre-line', lineHeight: 1.15, fontSize: Math.min(96, Math.floor((860 / Math.max(...text.split('\n').map((l) => l.length)) - 6) / 0.85)), color: '#fff', textAlign: 'center',
        letterSpacing: sp, opacity: p, transform: `translateY(${(1 - p) * 30}px)`,
        textShadow: '0 6px 30px rgba(0,0,0,.6)'}}>{text}</div>
      <div style={{height: 6, width: 420 * line, background: ACCENT, marginTop: 28, borderRadius: 3}} />
      {sub ? <div style={{fontFamily: FONT, fontSize: 40, color: '#fff', marginTop: 28, opacity: line,
        textShadow: '0 3px 14px rgba(0,0,0,.6)'}}>{sub}</div> : null}
    </AbsoluteFill>
  );
};

// Pastki "lower-third": xavfsiz zona — pastdan ≥ 10% (192 px)
const Lower = ({text}) => {
  const ACCENT = useContext(AccentCtx);
  const p = useIn(8);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 460}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateY(${(1 - p) * 60}px)`}}>
        <div style={{width: 10 * p, height: 84, background: ACCENT, borderRadius: 5}} />
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 64, color: '#fff',
          textShadow: '0 4px 20px rgba(0,0,0,.7)'}}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};

const Cta = ({text}) => {
  const ACCENT = useContext(AccentCtx);
  const p = useIn(22, 14);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 460}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: Math.min(48, Math.floor(880 / (text.length * 0.66))), color: '#06231f', background: ACCENT, whiteSpace: 'nowrap',
        padding: '26px 54px', borderRadius: 60, opacity: p, transform: `scale(${0.8 + 0.2 * p})`,
        boxShadow: '0 10px 40px rgba(0,0,0,.45)'}}>{text}</div>
    </AbsoluteFill>
  );
};


// Subtitr: pastdan `bottom` px yuqorida (Reels'da pastki ~20% Instagram interfeysi bilan yopiladi), ≤ 2 qator.
// karaoke=true: so'zlar ovoz bilan birga ketma-ket ajratib ko'rsatiladi (so'z vaqti harf soniga mutanosib — taxminiy).
// mode 'color': joriy so'z accent rangida; 'fade': aytilmagan so'zlar xira, aytilganlari to'liq (motivatsion uslub).
// Matnda *so'z* — muhim so'z: accent rangi va kattaroq. box=false: fonsiz, kuchli soya bilan.
const Subtitles = ({subs, bottom = 200, size = 38, karaoke = false, mode = 'color', box = true}) => {
  const ACCENT = useContext(AccentCtx);
  const f = useCurrentFrame();
  const t = f / 30;
  const cur = subs.find((s) => t >= s.from && t <= s.to);
  if (!cur) return null;
  const k = Math.max(0, Math.min(1, (t - cur.from) / 0.12, (cur.to - t) / 0.12));
  const lines = cur.text.split('\n');
  const words = lines.flatMap((l, li) => l.split(' ').map((raw, wi, arr) => {
    const m = raw.match(/^\*(.+?)\*([^\w*]*)$/u);
    return {w: m ? m[1] + m[2] : raw.replace(/\*/g, ''), emph: !!m, br: wi === arr.length - 1 && li < lines.length - 1};
  }));
  const total = words.reduce((a, x) => a + x.w.length + 1, 0);
  const t0 = cur.from + 0.05, t1 = cur.to - 0.2;
  let acc = 0;
  const timed = words.map((x) => { const a0 = t0 + (t1 - t0) * (acc / total); acc += x.w.length + 1; return {...x, a0, a1: t0 + (t1 - t0) * (acc / total)}; });
  const boxStyle = box ? {background: 'rgba(0,0,0,.55)', padding: '14px 28px', borderRadius: 22}
    : {textShadow: '0 4px 28px rgba(0,0,0,.9), 0 0 8px rgba(0,0,0,.75), 0 2px 2px rgba(0,0,0,.8)', padding: '0 20px'};
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: bottom}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.25, color: '#fff', textAlign: 'center',
        maxWidth: 960, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, ...boxStyle}}>
        {karaoke ? timed.map((x, i) => {
          const on = t >= x.a0 && t < x.a1, done = t >= x.a1;
          const spoken = done || on;
          const color = x.emph ? ACCENT : (mode === 'color' && on ? ACCENT : '#fff');
          const opacity = mode === 'fade' ? (spoken ? 1 : 0.28) : (spoken ? 1 : 0.55);
          return (<React.Fragment key={i}>
            <span style={{display: 'inline-block', color, opacity, fontSize: x.emph ? '1.22em' : undefined}}>{x.w}</span>{x.br ? <br /> : ' '}
          </React.Fragment>);
        }) : <span style={{whiteSpace: 'pre-line'}}>{cur.text.replace(/\*/g, '')}</span>}
      </div>
    </AbsoluteFill>
  );
};

// Doimiy joylashuv/belgi chipi (tepada)
const Badge = ({text, top = 170}) => {
  const ACCENT = useContext(AccentCtx);
  const p = useIn(4, 18);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: top}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 40, color: '#fff', background: 'rgba(0,0,0,.5)', padding: '10px 28px',
        borderRadius: 40, borderLeft: `10px solid ${ACCENT}`, opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}>{text}</div>
    </AbsoluteFill>
  );
};


// ───────────── Grafik sahnalar (stok kadrsiz): fon, karta, telefon, ekran, yo'l xaritasi, oxirgi karta ─────────────
// Barcha animatsiyalar `cues` (ovoz qatorlarining sahna boshiga nisbatan vaqti, make_video.py beradi) ga bog'lanadi.
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - Math.pow(1 - clamp01(x), 3);
const rnd = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const fmtNum = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const useT = () => useCurrentFrame() / 30;

// Doimiy fon (sahnalar o'zgarganda ham uzluksiz): to'q gradient + sekin siljuvchi olti burchakli to'r
const Bg = ({colors, line = '#9fb0ff'}) => {
  const f = useCurrentFrame();
  const ACCENT = useContext(AccentCtx);
  const dx = (f * 0.35) % 104, dy = (f * 0.2) % 180;
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 75% at 50% 15%, ${(colors || [])[0] || '#1e2750'} 0%, ${(colors || [])[1] || '#0d1226'} 58%, ${(colors || [])[2] || '#070a17'} 100%)`}}>
      <svg width="1080" height="1920" style={{position: 'absolute', opacity: 0.17}}>
        <defs>
          <pattern id="hexgrid" width="104" height="180" patternUnits="userSpaceOnUse" patternTransform={`translate(${dx} ${dy})`}>
            <path d="M52 0 L104 30 L104 90 L52 120 L0 90 L0 30 Z M52 120 L52 180" fill="none" stroke={line} strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#hexgrid)" />
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(70% 28% at 50% 100%, ${ACCENT}33 0%, rgba(0,0,0,0) 100%)`}} />
    </AbsoluteFill>
  );
};

const CardScene = ({s}) => {
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const cues = s.cues || [];
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 180}}>
      {(s.lines || []).map((ln, i) => {
        const at = (cues[i] ? cues[i].from : 0.2 + i * 1.1) - 0.05;
        const p = ease((t - at) / 0.45);
        return (
          <div key={i} style={{fontFamily: DISPLAY, fontWeight: 800, whiteSpace: 'pre-line', textAlign: 'center', lineHeight: 1.1,
            fontSize: ln.size || (ln.accent ? 150 : 118), color: ln.accent ? ACCENT : '#fff', opacity: p,
            transform: `translateY(${(1 - p) * 40}px) scale(${0.94 + 0.06 * p})`, marginTop: i ? 34 : 0,
            textShadow: '0 8px 36px rgba(0,0,0,.55)'}}>{ln.text}</div>
        );
      })}
    </AbsoluteFill>
  );
};

const PHONE_W = 540, PHONE_H = 930, PHONE_TOP = 230;
const Phone = ({enter = 1, children}) => (
  <div style={{position: 'absolute', left: (1080 - PHONE_W) / 2, top: PHONE_TOP + (1 - enter) * 90, width: PHONE_W, height: PHONE_H, opacity: enter,
    borderRadius: 74, background: '#0a0a0f', padding: 16, boxSizing: 'border-box',
    boxShadow: '0 34px 90px rgba(0,0,0,.65), 0 0 0 3px #2b2f45, inset 0 0 0 2px #3a3f5c'}}>
    <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 58, overflow: 'hidden', background: '#f3f4f8'}}>
      {children}
      <div style={{position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)', width: 130, height: 34, borderRadius: 20, background: '#0a0a0f'}} />
    </div>
  </div>
);

const Tag = ({text}) => {
  const ACCENT = useContext(AccentCtx);
  return (<div style={{position: 'absolute', left: 22, top: 66, fontFamily: FONT, fontWeight: 800, fontSize: 21, letterSpacing: 1, color: '#2a1d00',
    background: ACCENT, padding: '6px 16px', borderRadius: 16}}>{text}</div>);
};

// Telefon ramkasida hh.uz vakansiyasi. s.image (broll/ ichida skrinshot) bo'lsa — o'sha; bo'lmasa belgilangan joy (placeholder).
// s.amount (son) bo'lsa — oylik raqami sanab chiqadi; s.hl {top,height} — "Tajriba" qatori (telefon ekrani pikselida) belgilanadi.
const PhoneScene = ({s}) => {
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const cues = s.cues || [];
  const c1 = cues[1] || {from: 2.2, to: 4};
  const tHl = c1.from + 0.45 * (c1.to - c1.from);
  const hl = ease((t - tHl) / 0.4);
  const cnt = ease((t - 0.35) / 1.5);
  const enter = ease(t / 0.5);
  const hasAmount = typeof s.amount === 'number';
  const roll = (() => { // raqam o'rnidagi aylanuvchi raqamlar (placeholder)
    if (t > 1.9) return 'X XXX XXX';
    const f = Math.floor(t * 18);
    return [0, 1, 2, 3, 4, 5, 6].map((k) => Math.floor(rnd(f * 7 + k) * 10)).join('').replace(/^(\d)(\d{3})(\d{3})$/, '$1 $2 $3');
  })();
  const isRange = hasAmount && typeof s.amountTo === 'number';
  const amountText = hasAmount ? (isRange ? `${fmtNum(s.amount * cnt)} – ${fmtNum(s.amountTo * cnt)}` : fmtNum(s.amount * cnt)) : roll;
  const chip = (
    <div style={{fontFamily: FONT, fontWeight: 800, color: '#14182e'}}>
      <div style={{fontSize: 22, color: '#6b7090', fontWeight: 700, letterSpacing: 1}}>{s.amountLabel || 'OYLIK'}</div>
      <div style={{fontSize: isRange ? 34 : 62, lineHeight: 1.1, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', opacity: (!hasAmount && t <= 1.9) ? 0.45 : 1}}>{amountText}<span style={{fontSize: isRange ? 30 : 30, marginLeft: 10, color: '#6b7090'}}>{s.currency || 'soʻm'}</span></div>
    </div>
  );
  return (
    <>
      <Phone enter={enter}>
        {s.image ? (
          <>
            <Img src={staticFile(s.image)} style={{width: '100%', display: 'block', transform: `translateY(${-(s.scroll || 0) * ease((t - 0.4) / 2.2)}px)`}} />
            {hasAmount ? (<div style={{position: 'absolute', left: 24, right: 24, bottom: 36, background: 'rgba(255,255,255,.94)', padding: '16px 22px', borderRadius: 26,
              boxShadow: '0 10px 40px rgba(0,0,0,.25)'}}>{chip}</div>) : null}
            {(s.hls || (s.hl ? [{...s.hl, at: 1}] : [])).map((h, k) => {
              const c = cues[h.at ?? 1] || {from: 1, to: 3};
              const tt = c.from + (h.at === 0 ? 0.6 : 0.45) * (c.to - c.from);
              const q = ease((t - tt) / 0.35);
              return (<div key={k} style={{position: 'absolute', left: h.left ?? 10, top: h.top, width: h.width, right: h.width ? undefined : 10, height: h.height, borderRadius: 14,
                background: `${ACCENT}${q > 0.02 ? '55' : '00'}`, border: `4px solid ${ACCENT}`, opacity: q, transform: `scale(${1.08 - 0.08 * q})`}} />);
            })}
          </>
        ) : (
          <div style={{position: 'absolute', inset: 0, paddingTop: 118, paddingLeft: 30, paddingRight: 30, boxSizing: 'border-box'}}>
            <Tag text="HH.UZ SKRINSHOTI OʻRNI" />
            <div style={{height: 30, width: '72%', background: '#c9cde0', borderRadius: 12}} />
            <div style={{height: 20, width: '46%', background: '#dde0ee', borderRadius: 10, marginTop: 16}} />
            <div style={{marginTop: 42}}>{chip}</div>
            <div style={{position: 'relative', marginTop: 40, fontFamily: FONT, fontWeight: 700, fontSize: 38, color: '#1b2036', padding: '12px 16px', marginLeft: -16, marginRight: -16, borderRadius: 14}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${hl * 100}%`, background: ACCENT, borderRadius: 14, opacity: 0.92}} />
              <span style={{position: 'relative'}}>Tajriba: 1–3 yil</span>
            </div>
            {[78, 64, 70, 52].map((w, i) => (<div key={i} style={{height: 18, width: `${w}%`, background: '#dde0ee', borderRadius: 9, marginTop: i ? 18 : 44}} />))}
            <div style={{height: 78, borderRadius: 22, background: '#cfd3e6', marginTop: 50}} />
          </div>
        )}
      </Phone>
      <div style={{position: 'absolute', left: 80, right: 80, top: PHONE_TOP + PHONE_H + 20, textAlign: 'center', fontFamily: FONT, fontSize: 30, lineHeight: 1.25,
        color: 'rgba(255,255,255,.82)', opacity: ease((t - 0.7) / 0.4)}}>{s.source}</div>
    </>
  );
};

// Telefon ramkasidagi ekran videosi (vertikal yozuv, oldindan kesilgan: holat paneli va pastki tugmalarsiz). s.frame === 'phone' bo'lganda ScreenScene shuni chizadi.
const PhoneVideoScene = ({s}) => {
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const cues = s.cues || [];
  const enter = ease(t / 0.5);
  const c1 = cues[1] || (cues[0] ? {from: 0.4 * cues[0].to, to: cues[0].to} : {from: 3, to: 7});
  const chipAt = c1.from + 0.56 * (c1.to - c1.from), chipGap = 0.44 * (c1.to - c1.from) / 3;
  return (
    <>
      <Phone enter={enter}>
        <div style={{position: 'absolute', inset: 0, background: '#fff'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 54, bottom: 0}}>
          <OffthreadVideo src={staticFile(s.src)} muted startFrom={Math.round((s.from || 0) * 30)} playbackRate={s.rate || 1}
            style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 0%'}} />
        </div>
      </Phone>
      <div style={{position: 'absolute', left: 0, right: 0, top: PHONE_TOP + PHONE_H + 28, display: 'flex', justifyContent: 'center', gap: 20}}>
        {(s.chips || []).map((c, i) => {
          const p = ease((t - (chipAt + i * chipGap)) / 0.35);
          return (<div key={i} style={{fontFamily: FONT, fontWeight: 800, fontSize: (s.chips || []).length > 2 ? 40 : 50, whiteSpace: 'nowrap', color: '#2a1d00', background: ACCENT, padding: '8px 26px', borderRadius: 50,
            opacity: p, transform: `translateY(${(1 - p) * 24}px) scale(${0.85 + 0.15 * p})`, boxShadow: '0 10px 36px rgba(0,0,0,.4)'}}>{c}</div>);
        })}
      </div>
    </>
  );
};

// Ekran videosi (kompyuter oynasi). s.src (broll/ ichida video) bo'lsa — o'sha; bo'lmasa kod → sahifa yig'ilishi sxemasi (placeholder).
const ScreenScene = ({s}) => {
  if (s.frame === 'phone') return <PhoneVideoScene s={s} />;
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const cues = s.cues || [];
  const enter = ease(t / 0.5);
  const W = 980, H = 590, TOP = 290;
  const c1 = cues[1] || {from: 3, to: 7};
  const chipAt = c1.from + 0.56 * (c1.to - c1.from), chipGap = 0.44 * (c1.to - c1.from) / 3;
  const code = Array.from({length: 15}, (_, k) => ({w: 22 + rnd(k) * 62, ind: [0, 1, 1, 2, 2, 1, 0, 1, 2, 2, 1, 0, 1, 1, 0][k], c: [ACCENT, '#7aa2ff', '#9aa3c7'][k % 3], at: 0.3 + k * 0.45}));
  const blocks = [
    {x: 24, y: 20, w: 496, h: 34, at: 1.0, c: '#1b2036'},
    {x: 24, y: 76, w: 496, h: 130, at: 2.2, c: '#c9d3ff'},
    {x: 24, y: 226, w: 190, h: 52, at: 3.4, c: ACCENT},
    {x: 24, y: 304, w: 152, h: 150, at: 4.4, c: '#dfe3f3'},
    {x: 196, y: 304, w: 152, h: 150, at: 5.0, c: '#dfe3f3'},
    {x: 368, y: 304, w: 152, h: 150, at: 5.6, c: '#dfe3f3'},
  ];
  return (
    <>
      <div style={{position: 'absolute', left: (1080 - W) / 2, top: TOP + (1 - enter) * 80, width: W, height: H, opacity: enter, borderRadius: 30, background: '#0a0a0f', padding: 14,
        boxSizing: 'border-box', boxShadow: '0 30px 90px rgba(0,0,0,.6), 0 0 0 3px #2b2f45'}}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 20, overflow: 'hidden', background: '#10152b'}}>
          <div style={{height: 50, background: '#1a2040', display: 'flex', alignItems: 'center', paddingLeft: 20, gap: 10}}>
            {['#ff6b6b', '#ffd166', '#6bd68c'].map((c) => (<div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />))}
            <div style={{height: 24, width: 360, marginLeft: 24, borderRadius: 12, background: '#2a3158'}} />
          </div>
          {s.src ? (
            <OffthreadVideo src={staticFile(s.src)} muted startFrom={Math.round((s.from || 0) * 30)} playbackRate={s.rate || 1}
              style={{width: '100%', height: 'calc(100% - 50px)', objectFit: 'cover'}} />
          ) : (
            <div style={{display: 'flex', height: 'calc(100% - 50px)'}}>
              <div style={{width: '40%', padding: '26px 22px', boxSizing: 'border-box', background: '#0d1126'}}>
                {code.map((l, k) => (<div key={k} style={{height: 14, borderRadius: 7, marginBottom: 20, marginLeft: l.ind * 26, background: l.c, opacity: 0.85,
                  width: `${l.w * ease((t - l.at) / 0.4) * (1 - l.ind * 0.12)}%`}} />))}
              </div>
              <div style={{position: 'relative', flex: 1, background: '#f3f4f8'}}>
                {blocks.map((b, k) => (<div key={k} style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: 12, background: b.c,
                  opacity: ease((t - b.at) / 0.4), transform: `translateY(${(1 - ease((t - b.at) / 0.4)) * 22}px)`}} />))}
              </div>
            </div>
          )}
          {!s.src ? <div style={{position: 'absolute', right: 18, top: 62}}><Tag text="EKRAN VIDEOSI OʻRNI" /></div> : null}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: TOP + H + 70, display: 'flex', justifyContent: 'center', gap: 22}}>
        {(s.chips || []).map((c, i) => {
          const p = ease((t - (chipAt + i * chipGap)) / 0.35);
          return (<div key={i} style={{fontFamily: FONT, fontWeight: 800, fontSize: 60, color: '#2a1d00', background: ACCENT, padding: '12px 40px', borderRadius: 50,
            opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${0.85 + 0.15 * p})`, boxShadow: '0 10px 36px rgba(0,0,0,.4)'}}>{c}</div>);
        })}
      </div>
    </>
  );
};

// Yo'l xaritasi: oylar ketma-ket paydo bo'ladi (birinchi ovoz qatori davomida), 2-qatorda "joy" belgisi.
const RoadmapScene = ({s}) => {
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const cues = s.cues || [];
  const steps = s.steps || [];
  const c0 = cues[0] || {from: 0.3, to: 5};
  const c1 = cues[1] || {from: 5.4, to: 6.6};
  const span = Math.max(1, c0.to - c0.from - 0.5);
  const at = (i) => c0.from + 0.1 + (i * span) / steps.length;
  const ROW = 140, TOP = 240;
  const lineP = ease((t - at(0)) / Math.max(0.5, span + 0.4));
  return (
    <>
      <div style={{position: 'absolute', left: 215, top: TOP + 48, width: 6, height: ROW * (steps.length - 1) * lineP, background: `linear-gradient(${ACCENT}, ${ACCENT}55)`, borderRadius: 3}} />
      {steps.map((st, i) => {
        const p = ease((t - at(i)) / 0.4);
        const last = i === steps.length - 1;
        return (
          <div key={i} style={{position: 'absolute', left: 170, right: 60, top: TOP + i * ROW, height: 96, display: 'flex', alignItems: 'center', gap: 38,
            opacity: p, transform: `translateX(${(1 - p) * -60}px)`}}>
            <div style={{width: 96, height: 96, borderRadius: 48, flex: 'none', background: last ? ACCENT : '#141a36', border: `5px solid ${ACCENT}`, color: last ? '#2a1d00' : ACCENT,
              fontFamily: FONT, fontWeight: 800, fontSize: 50, display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: last ? `0 0 40px ${ACCENT}88` : 'none'}}>{i + 1}</div>
            <div style={{fontFamily: FONT, lineHeight: 1.1}}>
              <div style={{fontSize: 32, fontWeight: 700, color: ACCENT, letterSpacing: 1}}>{st.m}</div>
              <div style={{fontSize: 52, fontWeight: 800, color: '#fff'}}>{st.t}</div>
            </div>
          </div>
        );
      })}
      {s.place ? (() => { const p = ease((t - c1.from) / 0.4);
        return (<div style={{position: 'absolute', left: 0, right: 0, top: TOP + ROW * steps.length - 6, display: 'flex', justifyContent: 'center', opacity: p, transform: `scale(${0.85 + 0.15 * p})`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: '#2a1d00', background: ACCENT, padding: '8px 36px', borderRadius: 44, display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 18, height: 18, borderRadius: 9, background: '#2a1d00'}} />{s.place}
          </div></div>); })() : null}
      {s.footer ? (<div style={{position: 'absolute', left: 60, right: 60, top: TOP + ROW * steps.length + 78, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34,
        color: 'rgba(255,255,255,.88)', opacity: ease((t - 0.8) / 0.5)}}>{s.footer}</div>) : null}
    </>
  );
};

// Oxirgi karta: logotip (broll/ ichida s.logo — oq plastinada, o'zgartirilmaydi; bo'lmasa belgilangan joy), markaz nomi, shartlar, telefon.
const EndCardScene = ({s}) => {
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const cues = s.cues || [];
  const enter = ease(t / 0.5);
  const phoneAt = (cues[2] ? cues[2].from : 3.4) - 0.2;
  const pp = ease((t - phoneAt) / 0.45);
  const LW = s.logoWidth || 760;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center', opacity: enter, transform: `translateY(${(1 - enter) * 30}px)`}}>
        {s.logo ? (
          <div style={{background: '#fff', borderRadius: 34, padding: '16px 24px', boxShadow: '0 20px 60px rgba(0,0,0,.45), 0 0 0 2px rgba(232,174,28,.55)'}}>
            <Img src={staticFile(s.logo)} style={{display: 'block', width: LW}} />
          </div>
        ) : (
          <div style={{width: 440, height: 170, borderRadius: 26, border: `4px dashed ${ACCENT}`, color: ACCENT, fontFamily: FONT, fontWeight: 800, fontSize: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: 1}}>LOGOTIP OʻRNI</div>)}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: s.logo ? 522 : 432, textAlign: 'center', opacity: enter}}>
        <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 48, color: '#fff'}}>{s.name}</div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: ACCENT, marginTop: 8}}>{s.course}</div>
      </div>
      <div style={{position: 'absolute', left: 110, right: 70, top: 670}}>
        {(s.items || []).map((it, i) => {
          const p = ease((t - (0.35 + i * 0.32)) / 0.4);
          return (<div key={i} style={{display: 'flex', alignItems: 'flex-start', gap: 22, marginBottom: 16, opacity: p, transform: `translateX(${(1 - p) * 40}px)`}}>
            <div style={{flex: 'none', width: 14, height: 26, marginTop: 5, marginLeft: 8, borderRight: `7px solid ${ACCENT}`, borderBottom: `7px solid ${ACCENT}`, transform: 'rotate(45deg)'}} />
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 35, lineHeight: 1.2, color: '#fff'}}>{it}</div>
          </div>);
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1035, display: 'flex', justifyContent: 'center', opacity: pp, transform: `scale(${0.85 + 0.15 * pp})`}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 62, color: '#2a1d00', background: ACCENT, padding: '14px 44px', borderRadius: 60, whiteSpace: 'nowrap',
          boxShadow: `0 12px 44px rgba(0,0,0,.5), 0 0 ${40 * pp}px ${ACCENT}66`}}>{s.phone}</div>
      </div>
    </AbsoluteFill>
  );
};

// ───────────── Rasm sahnasi (kino kamera harakati) + qurilma ekraniga ilova qo'yish ─────────────
// s.image: broll/ ichidagi rasm. s.kb: {from,to,ox,oy} — zoom va o'q nuqtasi (%). s.head: tepadagi sarlavha.
// s.device: {mask, quad:[[x,y]x4] (asl rasm 768 px koordinatalarida), w, h, variant, at} — qora ekranga ilova.
// mask — ekran piksellarining alfa niqobi (qo'l/barmoq ekran ustini yopib turishi uchun).
const homography = (q, w, h) => {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const A = [], B = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v);
  }
  const n = 8;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]]; [B[i], B[p]] = [B[p], B[i]];
    for (let r = i + 1; r < n; r++) {
      const f = A[r][i] / A[i][i];
      for (let c = i; c < n; c++) A[r][c] -= f * A[i][c];
      B[r] -= f * B[i];
    }
  }
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) { let sum = B[i]; for (let c = i + 1; c < n; c++) sum -= A[i][c] * x[c]; x[i] = sum / A[i][i]; }
  const [a, b, c, d, e, f, g, hh] = x;
  return `matrix3d(${a},${d},0,${g}, ${b},${e},0,${hh}, 0,0,1,0, ${c},${f},0,1)`;
};

const AppUI = ({w, h, variant = 'list', t, accent}) => {
  const rows = [['🍲', 'Milliy taomlar'], ['🍕', 'Pitsa'], ['🍔', 'Fast food'], ['🍰', 'Shirinliklar'], ['🥗', 'Salatlar']];
  const bar = (
    <div style={{height: 92, background: accent, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 22px 14px', color: '#2a1500'}}>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 36}}>Bozor pro</div>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 20}}>Zarafshon</div>
    </div>);
  return (
    <div style={{width: w, height: h, background: '#fff8ef', borderRadius: 22, overflow: 'hidden', fontFamily: FONT}}>
      {bar}
      {variant === 'list' ? (
        <div style={{padding: '16px 18px'}}>
          <div style={{fontWeight: 800, fontSize: 24, color: '#3a2412', marginBottom: 12}}>Restoranlar bitta joyda</div>
          {rows.map(([e, n], i) => {
            const p = ease((t - (0.3 + i * 0.25)) / 0.35);
            return (<div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 16, padding: '12px 16px', marginBottom: 12, boxShadow: '0 3px 10px rgba(80,40,0,.12)', opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>
              <div style={{fontSize: 38}}>{e}</div>
              <div style={{fontWeight: 700, fontSize: 25, color: '#3a2412'}}>{n}</div>
            </div>);
          })}
        </div>
      ) : (
        <div style={{padding: '22px 22px'}}>
          {[0, 1].map((i) => {
            const p = ease((t - (0.4 + i * 0.7)) / 0.4);
            return (<div key={i} style={{background: '#fff', borderRadius: 18, padding: '18px 20px', marginBottom: 16, boxShadow: '0 4px 14px rgba(80,40,0,.15)', borderLeft: `10px solid ${accent}`, opacity: p, transform: `scale(${0.9 + 0.1 * p})`}}>
              <div style={{fontWeight: 800, fontSize: 28, color: '#3a2412'}}>Yangi buyurtma!</div>
              <div style={{fontWeight: 600, fontSize: 21, color: '#7a5a3a', marginTop: 4}}>Bozor pro orqali</div>
            </div>);
          })}
        </div>
      )}
    </div>
  );
};

const PhotoScene = ({s, dur}) => {
  const ACCENT = useContext(AccentCtx);
  const f = useCurrentFrame();
  const t = f / 30;
  const cues = s.cues || [];
  const K = 1080 / 768, HGT = 1080 * 2064 / 1152, TOP = (1920 - HGT) / 2;
  const kb = s.kb || {from: 1, to: 1.08, ox: 50, oy: 50};
  const z = interpolate(f, [0, dur], [kb.from, kb.to], {easing: Easing.inOut(Easing.quad)});
  const d = s.device;
  const dp = d ? ease((t - (d.at ?? 0.6)) / 0.45) : 0;
  const head = s.head ? ease((t - 0.25) / 0.5) : 0;
  const c = s.cta;
  const cp = c ? ease((t - 0.2) / 0.5) : 0;
  const pp = c ? ease((t - (cues[c.phoneCue ?? 1]?.from ?? 2.5) + 0.15) / 0.45) : 0;
  const q = d ? d.quad.map(([x, y]) => [x * K, y * K]) : null;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: TOP, width: 1080, height: HGT, transform: `scale(${z})`, transformOrigin: `${kb.ox}% ${kb.oy}%`}}>
        {s.video ? (
          <OffthreadVideo src={staticFile(s.video)} muted startFrom={Math.round((s.from || 0) * 30)}
            style={{width: 1080, height: HGT, display: 'block', objectFit: 'cover', objectPosition: `${s.cx ?? 50}% 50%`, filter: s.filter || 'saturate(1.1) contrast(1.05)'}} />
        ) : (
          <Img src={staticFile(s.image)} style={{width: 1080, height: HGT, display: 'block', filter: s.filter || 'saturate(1.08) contrast(1.04)'}} />
        )}
        {d ? (
          <div style={{position: 'absolute', inset: 0, opacity: dp, WebkitMaskImage: `url(${staticFile(d.mask)})`, WebkitMaskSize: '100% 100%', WebkitMaskRepeat: 'no-repeat'}}>
            <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: homography(q, d.w, d.h)}}>
              {d.image ? (
                <div style={{width: d.w, height: d.h, borderRadius: 18, overflow: 'hidden', background: '#fff'}}>
                  <Img src={staticFile(d.image)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 0%', display: 'block'}} />
                </div>
              ) : <AppUI w={d.w} h={d.h} variant={d.variant} t={Math.max(0, t - (d.at ?? 0.6))} accent={d.accent || '#ff9a2e'} />}
            </div>
          </div>
        ) : null}
      </div>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(30,14,4,${s.shadeTop ?? 0.9}) 0%, rgba(30,14,4,${(s.shadeTop ?? 0.9) * 0.75}) 24%, rgba(30,14,4,0) 40%, rgba(0,0,0,0) 62%, rgba(0,0,0,.55) 100%)`}} />
      {s.head ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: s.headTop ?? 250, textAlign: 'center', opacity: head, transform: `translateY(${(1 - head) * 36}px)`}}>
          {s.head.split('\n').map((ln, i) => (
            <div key={i} style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: s.headSize || 86, lineHeight: 1.12, color: i === (s.headAccent ?? -1) ? ACCENT : '#fff', textShadow: '0 6px 28px rgba(0,0,0,.6)'}}>{ln}</div>
          ))}
        </div>
      ) : null}
      {c ? (
        <>
          <AbsoluteFill style={{background: 'rgba(25,10,0,.62)', opacity: cp}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: cp, transform: `translateY(${(1 - cp) * 30}px)`}}>
            <div style={{display: 'inline-block', fontFamily: DISPLAY, fontWeight: 800, fontSize: 92, color: c.brandInk || '#2a1500', background: c.brandBg || ACCENT, padding: '10px 52px', borderRadius: 30, boxShadow: '0 14px 44px rgba(0,0,0,.5)'}}>{c.brand}</div>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 44, color: '#fff', marginTop: 30, lineHeight: 1.25, whiteSpace: 'pre-line', textShadow: '0 4px 20px rgba(0,0,0,.7)'}}>{c.tagline}</div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 780, textAlign: 'center', opacity: ease((t - (cues[0]?.from ?? 0.3)) / 0.5), transform: `scale(${0.85 + 0.15 * ease((t - (cues[0]?.from ?? 0.3)) / 0.5)})`}}>
            <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, lineHeight: 1, color: ACCENT, textShadow: '0 8px 36px rgba(0,0,0,.65)'}}>{c.big}</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 64, color: '#fff', marginTop: 8, textShadow: '0 4px 20px rgba(0,0,0,.7)'}}>{c.bigSub}</div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1130, display: 'flex', justifyContent: 'center', opacity: pp, transform: `scale(${0.85 + 0.15 * pp})`}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 70, color: c.ink || '#2a1500', background: ACCENT, padding: '16px 48px', borderRadius: 60, whiteSpace: 'nowrap', boxShadow: `0 12px 44px rgba(0,0,0,.5), 0 0 ${40 * pp}px ${ACCENT}88`}}>{c.phone}</div>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ───────────── Zaglushka (material kutilmoqda) va brend yakuniy sahnasi (BozorPro seriyasi) ─────────────
// kind:"placeholder": s.code ("S2-1"), s.head (tepada), s.caption (ramka ostida), s.device 'phone' | 'laptop'
const PlaceholderScene = ({s}) => {
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const enter = ease(t / 0.5);
  const head = ease((t - 0.2) / 0.5);
  const cap = ease((t - 0.7) / 0.5);
  const inner = (
    <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, #d5d9d7, #d5d9d7 24px, #cbd0cd 24px, #cbd0cd 48px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONT}}>
      <div style={{fontWeight: 800, fontSize: s.device === 'laptop' ? 54 : 40, color: '#4a5450', letterSpacing: 1}}>SCREEN{'\n'}KUTILMOQDA</div>
      <div style={{marginTop: 18, fontWeight: 800, fontSize: 34, color: '#66736E'}}>{s.code}</div>
    </div>
  );
  return (
    <>
      {s.head ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 250, textAlign: 'center', opacity: head, transform: `translateY(${(1 - head) * 30}px)`}}>
          {s.head.split('\n').map((ln, i) => (<div key={i} style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: s.headSize || 84, lineHeight: 1.12, color: i === (s.headAccent ?? -1) ? ACCENT : '#fff', textShadow: '0 6px 28px rgba(0,0,0,.5)', whiteSpace: 'pre-line'}}>{ln}</div>))}
        </div>) : null}
      {s.device === 'laptop' ? (
        <div style={{position: 'absolute', left: 50, top: 640 + (1 - enter) * 60, width: 980, height: 560, opacity: enter, borderRadius: 26, background: '#0a0a0f', padding: 14, boxSizing: 'border-box', boxShadow: '0 30px 90px rgba(0,0,0,.6), 0 0 0 3px #2b2f45'}}>
          <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 14, overflow: 'hidden'}}>{inner}</div>
        </div>
      ) : (
        <div style={{position: 'absolute', left: 270, top: 470 + (1 - enter) * 80, width: 540, height: 780, opacity: enter, borderRadius: 74, background: '#0a0a0f', padding: 16, boxSizing: 'border-box', boxShadow: '0 34px 90px rgba(0,0,0,.65), 0 0 0 3px #2b2f45'}}>
          <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 58, overflow: 'hidden'}}>{inner}</div>
        </div>
      )}
      {s.caption ? (
        <div style={{position: 'absolute', left: 40, right: 40, top: s.device === 'laptop' ? 1250 : 1290, textAlign: 'center', opacity: cap, transform: `scale(${0.9 + 0.1 * cap})`}}>
          <span style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: Math.min(64, Math.floor(940 / ((s.caption || '').length * 0.6 + 2))), color: '#04281d', background: ACCENT, padding: '10px 32px', borderRadius: 50, boxShadow: '0 10px 36px rgba(0,0,0,.4)', whiteSpace: 'nowrap'}}>{s.caption}</span>
        </div>) : null}
    </>
  );
};

// kind:"ui": ilova ekrani animatsiyasi. s.ui: catalog|variants|kassa|stock|batches|notify|reports; s.device: phone|laptop|card
const UiScene = ({s}) => {
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const enter = ease(t / 0.5), head = ease((t - 0.2) / 0.5), cap = ease((t - 0.7) / 0.5);
  const ui = <UiScreen type={s.ui} t={Math.max(0, t - 0.5)} />;
  const inner = s.device === 'laptop' ? <div style={{width: 762, height: 425, zoom: 1.25}}>{ui}</div> : ui;
  const frame = s.device === 'laptop'
    ? {left: 50, top: 610 + (1 - enter) * 60, width: 980, height: 560, radius: 26, pad: 14, r2: 14, sc: 1.06}
    : s.device === 'card'
      ? {left: 70, top: 600 + (1 - enter) * 60, width: 940, height: 700, radius: 40, pad: 0, r2: 40, sc: 1.04}
      : {left: 270, top: 450 + (1 - enter) * 80, width: 540, height: 780, radius: 74, pad: 16, r2: 58, sc: 1.15};
  return (
    <>
      <div style={{position: 'absolute', left: 90, right: 90, top: 560, height: 700, borderRadius: 400, background: `radial-gradient(closest-side, ${ACCENT}55, transparent)`, opacity: enter * 0.8, filter: 'blur(30px)'}} />
      {s.head ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 250, textAlign: 'center', opacity: head, transform: `translateY(${(1 - head) * 30}px) scale(${0.9 + 0.1 * head})`}}>
          {s.head.split('\n').map((ln, i) => (<div key={i} style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: s.headSize || 84, lineHeight: 1.12, color: i === (s.headAccent ?? -1) ? ACCENT : '#fff', textShadow: '0 6px 28px rgba(0,0,0,.5)'}}>{ln}</div>))}
        </div>) : null}
      <div style={{position: 'absolute', left: frame.left, top: frame.top, width: frame.width, height: frame.height, opacity: enter, borderRadius: frame.radius, background: '#0a0a0f', padding: frame.pad, boxSizing: 'border-box', transform: `perspective(1800px) translateY(${Math.sin(t * 1.5) * 7}px) rotateY(${(1 - enter) * -38}deg) rotateX(${(1 - enter) * 14}deg) scale(${frame.sc * (0.94 + 0.06 * enter) * (1 + 0.012 * t)})`, transformOrigin: '50% 0', boxShadow: '0 30px 90px rgba(0,0,0,.6), 0 0 0 3px #2b2f45'}}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: frame.r2, overflow: 'hidden'}}>{inner}</div>
      </div>
      {s.caption ? (
        <div style={{position: 'absolute', left: 40, right: 40, top: s.device === 'laptop' ? 1240 : s.device === 'card' ? 1360 : 1385, textAlign: 'center', opacity: cap, transform: `scale(${0.9 + 0.1 * cap})`}}>
          <span style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: Math.min(60, Math.floor(940 / ((s.caption || '').length * 0.6 + 2))), color: '#04281d', background: ACCENT, padding: '10px 32px', borderRadius: 50, boxShadow: '0 10px 36px rgba(0,0,0,.4)', whiteSpace: 'nowrap'}}>{s.caption}</span>
        </div>) : null}
      <Pops pops={s.pops} />
    </>
  );
};

// ───────────── Reels uslubi: tez kesishli ko'p kadr, kinetik yozuv ─────────────
// s.pops: [{t, until, text, size, color:'accent'|'white'|'#hex', y, rot, bg, ink}]
const Pops = ({pops = []}) => {
  const ACCENT = useContext(AccentCtx);
  const f = useCurrentFrame();
  const t = f / 30;
  return pops.map((p, i) => {
    if (t < p.t || t > (p.until ?? 1e9)) return null;
    const sc = spring({frame: f - Math.round(p.t * 30), fps: 30, config: {damping: 9, stiffness: 150, mass: 0.55}});
    const out = p.until ? Math.min(1, (p.until - t) / 0.12) : 1;
    const col = p.color === 'accent' ? ACCENT : (p.color || '#fff');
    return (
      <div key={i} style={{position: 'absolute', left: 0, right: 0, top: p.y ?? 800, textAlign: 'center', opacity: out, transform: `rotate(${p.rot || 0}deg) scale(${(0.3 + 0.7 * sc) * (0.9 + 0.1 * out)})`}}>
        <span style={{display: 'inline-block', fontFamily: DISPLAY, fontWeight: 800, fontSize: p.size ?? 130, lineHeight: 1.05, whiteSpace: 'pre-line', color: p.bg ? (p.ink || '#04281d') : col,
          background: p.bg || 'none', padding: p.bg ? '12px 44px' : 0, borderRadius: 30, textShadow: p.bg ? 'none' : '0 8px 34px rgba(0,0,0,.65)', boxShadow: p.bg ? '0 14px 44px rgba(0,0,0,.5)' : 'none'}}>{p.text}</span>
      </div>
    );
  });
};

const ShotBg = ({sh, dur}) => {
  const f = useCurrentFrame();
  const kb = sh.kb || {from: 1.0, to: 1.12, ox: 50, oy: 50};
  const z = interpolate(f, [0, dur], [kb.from, kb.to], {easing: Easing.out(Easing.quad)}) * (1 + 0.1 * Math.exp(-f / 4));
  const st = {width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${sh.cx ?? 50}% ${sh.cy ?? 50}%`, filter: sh.filter || 'saturate(1.15) contrast(1.06)'};
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z}) rotate(${(sh.rot || 0) * (f / Math.max(1, dur))}deg)`, transformOrigin: `${kb.ox}% ${kb.oy}%`}}>
        {sh.src.match(/\.(jpe?g|png|webp)$/i)
          ? <Img src={staticFile(sh.src)} style={st} />
          : <OffthreadVideo src={staticFile(sh.src)} muted startFrom={Math.round((sh.from || 0) * 30)} style={st} />}
      </div>
      <AbsoluteFill style={{background: `rgba(255,255,255,${0.55 * Math.exp(-f / 2.5)})`}} />
    </AbsoluteFill>
  );
};

const ReelScene = ({s, dur}) => {
  const ACCENT = useContext(AccentCtx);
  const f = useCurrentFrame();
  const sh = s.shots, tw = sh.reduce((a, b) => a + (b.w || 1), 0);
  let acc = 0;
  const seq = sh.map((x) => { const a = Math.round(acc / tw * dur); acc += (x.w || 1); const b = Math.round(acc / tw * dur); return {x, a, d: b - a}; });
  const t = f / 30;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {seq.map((q, i) => (<Sequence key={i} from={q.a} durationInFrames={q.d}><ShotBg sh={q.x} dur={q.d} /></Sequence>))}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 20%, rgba(255,170,60,.28), rgba(255,170,60,0) 55%)', mixBlendMode: 'screen', transform: `translateX(${Math.sin(t * 0.9) * 120}px)`}} />
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(4,24,18,${s.shadeTop ?? 0.75}) 0%, rgba(4,24,18,0) 34%, rgba(0,0,0,0) 58%, rgba(0,0,0,.7) 100%)`}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(0,0,0,.55)'}} />
      <Pops pops={s.pops} />
    </AbsoluteFill>
  );
};

// kind:"benefits": ikki karta (Xaridorga / Sizga), bandlar ketma-ket paydo bo'ladi
const BenefitsScene = ({s}) => {
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const Card = ({title, items, color, ink, top, t0, emoji}) => {
    const a = ease((t - t0) / 0.45);
    return (
      <div style={{position: 'absolute', left: 50, right: 50, top: top + (1 - a) * 90, opacity: a, borderRadius: 40, background: color, padding: '30px 40px', boxShadow: '0 24px 70px rgba(0,0,0,.45)'}}>
        <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 72, color: ink, marginBottom: 18}}>{emoji} {title}</div>
        {items.map((it, i) => {
          const b = ease((t - (t0 + 0.55 + i * 0.5)) / 0.35);
          return (<div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontWeight: 700, fontSize: 49, color: ink, margin: '22px 0', opacity: b, transform: `translateX(${(1 - b) * 70}px)`}}>
            <span style={{display: 'inline-flex', width: 58, height: 58, borderRadius: 29, background: ink, color: color, alignItems: 'center', justifyContent: 'center', fontSize: 38, flex: 'none'}}>✓</span>{it}</div>);
        })}
      </div>
    );
  };
  return (
    <>
      <Card title="Xaridorga qulay" emoji="🛍" items={s.buyer} color="#ffffff" ink="#0F6E56" top={260} t0={0.1} />
      <Card title="Sizga tartib" emoji="📈" items={s.seller} color={ACCENT} ink="#2a1a00" top={830} t0={0.1 + (s.gap ?? 2.0)} />
    </>
  );
};

// kind:"brandcta": logo + «30 kun tekin sinab ko'ring» + manzil
const BrandCtaScene = ({s}) => {
  const ACCENT = useContext(AccentCtx);
  const t = useT();
  const a = ease(t / 0.5), b = ease((t - 0.5) / 0.5), c = ease((t - 1.0) / 0.5);
  return (
    <AbsoluteFill style={{alignItems: 'center', fontFamily: FONT}}>
      <div style={{marginTop: 360, opacity: a, transform: `scale(${0.85 + 0.15 * a})`}}>
        {s.logo ? (<div style={{background: '#fff', borderRadius: 40, padding: '24px 40px', boxShadow: '0 20px 60px rgba(0,0,0,.4)'}}><Img src={staticFile(s.logo)} style={{display: 'block', width: s.logoWidth || 560}} /></div>)
          : (<div style={{width: 560, height: 220, borderRadius: 34, border: `5px dashed ${ACCENT}`, color: ACCENT, fontFamily: DISPLAY, fontWeight: 800, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>LOGOTIP OʻRNI</div>)}
      </div>
      <div style={{marginTop: 70, fontFamily: DISPLAY, fontWeight: 800, fontSize: 84, lineHeight: 1.12, color: '#fff', textAlign: 'center', opacity: b, transform: `translateY(${(1 - b) * 30}px)`, whiteSpace: 'pre-line'}}>{s.text || '30 kun tekin\nsinab koʻring'}</div>
      <div style={{marginTop: 60, opacity: c, transform: `scale(${0.85 + 0.15 * c})`}}>
        <div style={{fontWeight: 800, fontSize: 64, color: '#04281d', background: ACCENT, padding: '16px 48px', borderRadius: 60, whiteSpace: 'nowrap', boxShadow: `0 12px 44px rgba(0,0,0,.5), 0 0 ${40 * c}px ${ACCENT}88`}}>{s.address || 't.me/BozorProUzBot'}</div>
      </div>
    </AbsoluteFill>
  );
};

export const Montage = ({scenes, brand, cta, subs = [], accent, clipFilter, titlePos, xfadeFrames, subBottom = 200, subSize = 38, karaoke = false, subMode = 'color', subBox = true, badge, bg = false, bgColors, bgLine, fontBody, fontDisplay}) => {
  const X = xfadeFrames ?? X_DEFAULT;
  let start = 0;
  return (
    <AccentCtx.Provider value={accent || DEFAULT_ACCENT}>
    <AbsoluteFill style={{background: '#000', ...(fontBody ? {'--fb': `"${fontBody}", ${STACK}`} : {}), ...(fontDisplay || fontBody ? {'--fd': `"${fontDisplay || fontBody}", ${STACK}`} : {})}}>
      {(fontBody || fontDisplay) ? <FontGate families={[fontBody, fontDisplay].filter(Boolean)} /> : null}
      {bg ? <Bg colors={bgColors} line={bgLine} /> : null}
      {scenes.map((s, i) => {
        const dur = Math.round(s.dur * 30);
        const at = start;
        start += dur - (i < scenes.length - 1 ? X : 0);
        return (
          <Sequence key={i} from={at} durationInFrames={dur}>
            <FadeEdges dur={dur} x={X} trans={s.trans}>
              {s.src && !['screen'].includes(s.kind) ? <Clip src={s.src} from={s.from} dur={dur} cx={s.cx} dim={s.dim !== undefined ? s.dim : ((s.kind === 'title' || s.kind === 'end') ? 0.4 : 0)} filt={s.filter || clipFilter} zoom={s.zoom} zoomOut={s.zoomOut} /> : null}
              {s.kind === 'card' && <CardScene s={s} />}
              {s.kind === 'phone' && <PhoneScene s={s} />}
              {s.kind === 'screen' && <ScreenScene s={s} />}
              {s.kind === 'roadmap' && <RoadmapScene s={s} />}
              {s.kind === 'endcard' && <EndCardScene s={s} />}
              {s.kind === 'photo' && <PhotoScene s={s} dur={dur} />}
              {s.kind === 'placeholder' && <PlaceholderScene s={s} />}
              {s.kind === 'brandcta' && <BrandCtaScene s={s} />}
              {s.kind === 'ui' && <UiScene s={s} />}
              {s.kind === 'reel' && <ReelScene s={s} dur={dur} />}
              {s.kind === 'benefits' && <BenefitsScene s={s} />}
              {s.kind === 'title' && <Title text={brand} top={titlePos === 'top'} />}
              {s.kind === 'lower' && <Lower text={s.text} />}
              {s.kind === 'end' && (<><Title text={brand} top={titlePos === 'top'} /><Cta text={cta} /></>)}
            </FadeEdges>
          </Sequence>
        );
      })}
      <Subtitles subs={subs} bottom={subBottom} size={subSize} karaoke={karaoke} mode={subMode} box={subBox} />
      {badge ? <Badge text={badge} /> : null}
    </AbsoluteFill>
    </AccentCtx.Provider>
  );
};
