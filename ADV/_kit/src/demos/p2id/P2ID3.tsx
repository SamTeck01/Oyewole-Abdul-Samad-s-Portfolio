// Pvium P2ID contest film v3: built on Phantom's "Prediction markets" film structure
// (pill nav, line with glowing coin, real UI, wobbly verb words, keyword swaps, letter morphs, flood, lockup).
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE, tw, prog} from '../../kit/core';

const s = (x: number) => Math.round(x * 60);
export const P2ID_DURATION = s(18);
const BG = '#0D0F14', PILL = '#8CC8F0', BLUE = '#2B86C6', INK = '#FFFFFF', DIM = '#1A1D24', CARD = '#151821';
const GREEN = '#3DDC97', AMBER = '#F5B942', CORAL = '#FF7A59';
const HEAD = '"Space Grotesk", sans-serif', BODY = '"DM Sans", sans-serif';

const useU = () => {
  const {width: W, height: H} = useVideoConfig();
  const tall = H > W;
  return {W, H, tall, u: tall ? W / 1080 : H / 1080};
};
const inWin = (f: number, a: number, b: number) => f >= s(a) && f < s(b);
const back = (f: number, at: number, dur = 0.3) => prog(f, s(at), s(at + dur), EASE.back);
const out = (f: number, at: number, dur = 0.3) => prog(f, s(at), s(at + dur), EASE.out);

const Sparkle: React.FC<{x: number; y: number; at: number; size: number; color?: string}> = ({x, y, at, size, color = INK}) => {
  const f = useCurrentFrame();
  const t = (f - s(at)) / s(0.6);
  if (t < 0 || t > 1) return null;
  const sc = t < 0.3 ? EASE.back(t / 0.3) : 1 - EASE.in((t - 0.3) / 0.7);
  return (
    <svg style={{position: 'absolute', left: x - size / 2, top: y - size / 2, transform: `scale(${sc}) rotate(${t * 60}deg)`}} width={size} height={size} viewBox="-50 -50 100 100">
      <path d="M0 -50 C6 -6 6 -6 50 0 C6 6 6 6 0 50 C-6 6 -6 6 -50 0 C-6 -6 -6 -6 0 -50Z" fill={color} />
    </svg>
  );
};

/** label whose letters roll vertically into a new word */
const Roll: React.FC<{a: string; b: string; at: number; color?: string}> = ({a, b, at, color = INK}) => {
  const f = useCurrentFrame();
  const n = Math.max(a.length, b.length);
  if (f >= s(at) + n * 1.5 + 12) return <span style={{color}}>{b}</span>;
  return (
    <span style={{display: 'inline-flex', color}}>
      {Array.from({length: n}).map((_, i) => {
        const p = prog(f, s(at) + i * 1.5, s(at) + i * 1.5 + 12, EASE.inOut);
        return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', height: '1.2em', lineHeight: '1.2em'}}>
            <span style={{display: 'flex', flexDirection: 'column', transform: `translateY(${-p * 1.2}em)`}}>
              <span style={{height: '1.2em', whiteSpace: 'pre'}}>{a[i] ?? ' '}</span>
              <span style={{height: '1.2em', whiteSpace: 'pre'}}>{b[i] ?? ' '}</span>
            </span>
          </span>
        );
      })}
    </span>
  );
};

/** 0.1 - 2.7: logo pill, nav pills with a sliding active pill, Earn rolls to P2ID */
const Nav: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u, tall} = useU();
  if (!inWin(f, 0.1, 2.75)) return null;
  const sc = tall ? 1.05 : 1.15;
  const ph = 150 * u * sc, fs = 62 * u * sc;
  const logoIn = back(f, 0.1, 0.35);
  const navIn = out(f, 0.6, 0.45);
  const widths = [150, 250, 260, 250].map((w) => w * u * sc);
  const gap = 18 * u;
  const total = widths.reduce((a, b) => a + b) + gap * 3;
  const x0 = W / 2 - (total / 2) * navIn - (widths[0] / 2) * (1 - navIn);
  const xs: number[] = [];
  widths.reduce((acc, w) => (xs.push(acc), acc + w + gap), x0);
  const step = navIn <= 0 ? 0 : tw(f, [s(0.75), s(1.0), s(1.3), s(1.55), s(1.85)], [0, 1, 2, 2, 3], EASE.inOut);
  const ai = Math.min(3, Math.floor(step)), af = step - ai;
  const ax = ai >= 3 ? xs[3] : xs[ai] + (xs[ai + 1] - xs[ai]) * af;
  const aw = ai >= 3 ? widths[3] : widths[ai] + (widths[ai + 1] - widths[ai]) * af;
  const zoom = prog(f, s(2.05), s(2.6), EASE.inOut);
  const leave = prog(f, s(2.45), s(2.72), EASE.in);
  const cy = H / 2 - ph / 2;
  const labels = ['Send', 'Swap', 'Earn'];
  const focusX = xs[3] + widths[3] / 2 - W / 2;
  return (
    <AbsoluteFill style={{transform: `translateY(${-leave * H * 0.7}px) scale(${1 + zoom * 0.4}) translateX(${-zoom * focusX}px)`}}>
      <div style={{position: 'absolute', left: ax, top: cy, width: aw, height: ph, borderRadius: ph, background: PILL}} />
      <div style={{position: 'absolute', left: xs[0], top: cy, width: widths[0], height: ph, borderRadius: ph, background: PILL, transform: `scale(${logoIn})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Img src={staticFile('p2id/mark.png')} style={{height: ph * 0.6, filter: 'brightness(0)'}} />
      </div>
      {labels.map((l, i) => {
        const on = Math.abs(step - (i + 1)) < 0.5;
        return (
          <div key={l} style={{position: 'absolute', left: xs[i + 1], top: cy, width: widths[i + 1], height: ph, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 500, fontSize: fs,
            color: on ? BG : INK, opacity: navIn, transform: `translateX(${(1 - navIn) * 80 * u}px)`}}>
            {i === 2 ? <Roll a="Earn" b="P2ID" at={1.55} color={on ? BG : INK} /> : l}
          </div>
        );
      })}
      {f >= s(1.9) && (
        <div style={{position: 'absolute', left: xs[3] + widths[3] - 60 * u * sc, top: cy - 34 * u, width: 90 * u * sc, height: 90 * u * sc, borderRadius: '50%', background: BLUE, color: INK,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 52 * u * sc, transform: `scale(${back(f, 1.9, 0.3)}) rotate(${(1 - back(f, 1.9, 0.3)) * -90}deg)`}}>@</div>
      )}
    </AbsoluteFill>
  );
};

const Coin: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle at 35% 35%, #9FD8FF, ${BLUE} 60%, #12507E)`,
    boxShadow: `0 0 ${r * 1.4}px ${r * 0.5}px rgba(43,134,198,.55)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={staticFile('p2id/mark.png')} style={{height: r * 1.1, filter: 'brightness(0) invert(1)'}} />
  </div>
);

const linePts = (W: number, y0: number, amp: number, n = 80) =>
  Array.from({length: n + 1}).map((_, i) => {
    const t = i / n;
    return [t * W, y0 - t * amp + Math.sin(t * 7.5) * amp * 0.28 * (1 - t * 0.6)] as [number, number];
  });
const DrawLine: React.FC<{at: number; dur: number; y0: number; amp: number; coinR: number; color?: string}> = ({at, dur, y0, amp, coinR, color = GREEN}) => {
  const f = useCurrentFrame();
  const {W, H, u} = useU();
  const p = prog(f, s(at), s(at + dur), EASE.inOut);
  const pts = linePts(W * 0.92, y0, amp);
  const k = Math.max(1, Math.round(p * (pts.length - 1)));
  const shown = pts.slice(0, k + 1);
  const tip = shown[shown.length - 1];
  return (
    <>
      <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={W} height={H}>
        <polyline points={shown.map((q) => q.join(',')).join(' ')} fill="none" stroke={color} strokeWidth={9 * u} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Coin x={tip[0]} y={tip[1]} r={coinR} />
    </>
  );
};

/** 2.55 - 3.6: line draws with the coin, "crypto, sent / to a name." */
const LineHook: React.FC = () => {
  const f = useCurrentFrame();
  const {H, u, tall} = useU();
  if (!inWin(f, 2.55, 3.65)) return null;
  const fs = (tall ? 120 : 110) * u;
  const t1 = back(f, 2.75, 0.3), t2 = back(f, 2.95, 0.3);
  const push = prog(f, s(3.3), s(3.65), EASE.in);
  return (
    <AbsoluteFill style={{transform: `scale(${1 + push * 0.5})`, opacity: 1 - push}}>
      <DrawLine at={2.55} dur={0.8} y0={H * 0.8} amp={H * 0.55} coinR={58 * u} color={BLUE} />
      <div style={{position: 'absolute', left: 0, right: 0, top: H / 2 - fs * 1.1, textAlign: 'center', fontFamily: HEAD, fontWeight: 500, fontSize: fs, color: INK, lineHeight: 1.08, letterSpacing: '-0.03em'}}>
        <div style={{transform: `translateY(${(1 - t1) * 40 * u}px) scale(${0.9 + t1 * 0.1})`, opacity: t1 > 0 ? 1 : 0}}>crypto, sent</div>
        <div style={{transform: `translateY(${(1 - t2) * 40 * u}px) scale(${0.9 + t2 * 0.1})`, opacity: t2 > 0 ? 1 : 0}}>to a <span style={{color: PILL}}>name.</span></div>
      </div>
    </AbsoluteFill>
  );
};

/** 3.6 - 6.65: send card, then a phone with the real Pvium Quick payout screen */
const SendCard: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u, tall} = useU();
  if (!inWin(f, 3.6, 6.65)) return null;
  const k0 = tall ? 1.1 : 1.45; const cw = 900 * u, ch = 560 * u;
  const cin = back(f, 3.6, 0.4);
  const typed = '@friend'.slice(0, Math.max(0, Math.floor((f - s(4.0)) / 3)));
  const amt = Math.round(tw(f, [s(3.7), s(4.3)], [0, 50]));
  const pressed = inWin(f, 4.75, 4.9);
  const toPhone = prog(f, s(5.0), s(5.4), EASE.in);
  const pw = (tall ? 680 : 500) * u, phh = pw * 2.05;
  const pin = prog(f, s(5.1), s(5.55), EASE.out);
  const scroll = prog(f, s(5.7), s(6.4), EASE.inOut);
  const leave = prog(f, s(6.35), s(6.65), EASE.in);
  return (
    <>
      {toPhone < 1 && (
        <div style={{position: 'absolute', left: W / 2 - cw / 2, top: H / 2 - ch / 2, width: cw, height: ch, borderRadius: 44 * u, background: CARD, border: `${2 * u}px solid #262B36`, padding: 44 * u, boxSizing: 'border-box',
          transform: `translateY(${-toPhone * H * 0.8}px) scale(${cin * k0})`, fontFamily: BODY, color: INK}}>
          <div style={{fontSize: 34 * u, color: '#8A93A3'}}>You send</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 130 * u, letterSpacing: '-0.04em', lineHeight: 1.1}}>${amt}<span style={{fontSize: 50 * u, color: '#8A93A3', marginLeft: 16 * u}}>USDC</span></div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20 * u, marginTop: 20 * u}}>
            <div style={{fontSize: 34 * u, color: '#8A93A3'}}>To</div>
            <div style={{padding: `${12 * u}px ${30 * u}px`, borderRadius: 60 * u, background: '#1F2A38', fontSize: 46 * u, fontWeight: 500, color: PILL, minWidth: 260 * u}}>{typed}<span style={{opacity: f % 30 < 15 ? 1 : 0}}>|</span></div>
            <div style={{marginLeft: 'auto', padding: `${10 * u}px ${24 * u}px`, borderRadius: 30 * u, background: '#10243A', color: BLUE, fontSize: 30 * u}}>Base</div>
          </div>
          <div style={{marginTop: 40 * u, height: 96 * u, borderRadius: 30 * u, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 44 * u,
            transform: `scale(${pressed ? 0.95 : 1})`}}>Send</div>
        </div>
      )}
      {pin > 0 && (
        <div style={{position: 'absolute', left: W / 2 - pw / 2, top: H / 2 - phh / 2 + (1 - pin) * H * 0.9 - leave * H * 1.1, width: pw, height: phh, borderRadius: 80 * u, border: `${8 * u}px solid ${PILL}`, background: '#07090D', overflow: 'hidden', boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', top: 24 * u, left: '50%', width: 150 * u, height: 40 * u, marginLeft: -75 * u, borderRadius: 30 * u, background: '#000', zIndex: 2}} />
          <Img src={staticFile('p2id/quick.png')} style={{position: 'absolute', left: 0, top: 100 * u - scroll * pw * 0.3, width: pw - 16 * u}} />
          <div style={{position: 'absolute', left: 30 * u, right: 30 * u, bottom: 60 * u, height: 90 * u, borderRadius: 28 * u, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 38 * u, color: INK}}>
            {f >= s(6.05) ? '✓ Sent to @friend' : 'Pay @friend'}
          </div>
        </div>
      )}
    </>
  );
};

/** wobbly verb: letters spring in and keep a gentle wave */
const Wobble: React.FC<{text: string; at: number; to: number; size: number; color?: string; sparkle?: boolean}> = ({text, at, to, size, color = PILL, sparkle}) => {
  const f = useCurrentFrame();
  const {W, H} = useU();
  if (!inWin(f, at, to)) return null;
  const gone = prog(f, s(to) - 7, s(to), EASE.in);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{display: 'flex', fontFamily: HEAD, fontWeight: 700, fontSize: size, letterSpacing: '-0.03em', color, transform: `scale(${1 + gone * 0.25})`}}>
        {text.split('').map((c, i) => {
          const p = prog(f, s(at) + i * 2, s(at) + i * 2 + 14, EASE.back);
          const wave = Math.sin((f - s(at)) / 7 + i * 0.9);
          return <span key={i} style={{display: 'inline-block', transform: `translateY(${(1 - p) * size * 0.6 + wave * size * 0.04 - gone * size}px) rotate(${wave * 5 + (1 - p) * 30}deg) scale(${p})`}}>{c}</span>;
        })}
      </div>
      {sparkle && <Sparkle x={W / 2 + size * text.length * 0.3} y={H / 2 - size * 0.55} at={at + 0.2} size={size * 0.45} color={INK} />}
    </AbsoluteFill>
  );
};

/** dim scrolling payout rows and a slow ball behind the keyword lines */
const RowsBg: React.FC<{at: number; kind: 'pay' | 'claim'}> = ({at, kind}) => {
  const f = useCurrentFrame();
  const {W, H, u} = useU();
  const names = ['ada@mail.com', '@tunde_x', '+234 801 •••', 'kemi@studio.io', '@marcus', '+1 415 •••', 'li@corp.dev', '@sara.eth', 'obi@shop.ng', '@jun'];
  const rw = Math.min(W * 0.86, 1100 * u), rh = 96 * u;
  const y0 = H * 0.06 - (f - s(at)) * 1.6 * u;
  return (
    <AbsoluteFill style={{opacity: 0.35}}>
      <div style={{position: 'absolute', left: W / 2 - H * 0.42, top: H * 0.08, width: H * 0.84, height: H * 0.84, borderRadius: '50%', background: DIM, transform: `rotate(${(f - s(at)) * 0.6}deg)`,
        backgroundImage: `radial-gradient(circle at 30% 30%, #262A33 18%, transparent 19%), radial-gradient(circle at 70% 62%, #262A33 14%, transparent 15%)`}} />
      {names.map((n, i) => (
        <div key={n} style={{position: 'absolute', left: W / 2 - rw / 2, top: y0 + i * (rh + 18 * u), width: rw, height: rh, borderRadius: 24 * u, background: CARD, display: 'flex', alignItems: 'center', padding: `0 ${30 * u}px`, boxSizing: 'border-box',
          fontFamily: BODY, fontSize: 34 * u, color: '#C9D1DD', gap: 20 * u}}>
          <div style={{width: 44 * u, height: 44 * u, borderRadius: '50%', background: [BLUE, GREEN, AMBER, CORAL][i % 4]}} />
          {kind === 'pay' ? `Sent $${[50, 120, 20, 75, 300, 40, 90, 15, 60, 25][i]} → ${n}` : `${n} claimed`}
          <div style={{marginLeft: 'auto', color: kind === 'pay' ? '#8A93A3' : GREEN}}>{kind === 'pay' ? 'in vault' : '✓ verified'}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

/** keyword swaps: new keyword + colour every ~0.5 s over a fixed tail */
const Swaps: React.FC<{at: number; to: number; words: [string, string][]; tail: string; kind: 'pay' | 'claim'}> = ({at, to, words, tail, kind}) => {
  const f = useCurrentFrame();
  const {H, u, tall} = useU();
  if (!inWin(f, at, to)) return null;
  const per = (to - at) / words.length;
  const i = Math.min(words.length - 1, Math.floor((f - s(at)) / s(per)));
  const local = f - s(at + i * per);
  const k = tw(local, [0, 8], [0.7, 1], EASE.back);
  const tin = back(f, at, 0.3);
  const fs = (tall ? 150 : 150) * u;
  return (
    <AbsoluteFill>
      <RowsBg at={at} kind={kind} />
      <div style={{position: 'absolute', left: 0, right: 0, top: H / 2 - fs * 1.05, textAlign: 'center', fontFamily: HEAD, fontWeight: 500, fontSize: fs, lineHeight: 1.08, letterSpacing: '-0.03em', color: INK}}>
        <div style={{color: words[i][1], transform: `scale(${k})`}}>{words[i][0]}</div>
        <div style={{transform: `translateY(${(1 - tin) * 30 * u}px)`}}>{tail}</div>
      </div>
    </AbsoluteFill>
  );
};

/** 12.1 - 13.6: "no address." -> o's become checks -> "Send to n✓ address✓" -> "Pay the ID." */
const Morph: React.FC = () => {
  const f = useCurrentFrame();
  const {u, tall} = useU();
  if (!inWin(f, 12.1, 13.6)) return null;
  const fs = (tall ? 110 : 130) * u;
  const check = (at: number) => <span style={{display: 'inline-block', color: GREEN, transform: `scale(${back(f, at, 0.25)})`}}>✓</span>;
  const pre = out(f, 12.8, 0.25);
  const fin = f >= s(13.15);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: fs, color: INK, letterSpacing: '-0.03em', whiteSpace: 'nowrap', transform: `scale(${0.85 + back(f, fin ? 13.15 : 12.1, 0.3) * 0.15})`}}>
        {fin ? (
          <span>Pay the <span style={{color: PILL}}>ID.</span></span>
        ) : (
          <>
            {pre > 0 && <span style={{display: 'inline-block', color: PILL, transform: `translateX(${(1 - pre) * -60 * u}px)`, opacity: pre}}>{tall ? '' : 'Send to '}</span>}
            {f >= s(12.55) ? <>n{check(12.55)} address{check(12.68)}</> : 'no address.'}
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

/** 13.6 - 14.65: pill with the line and coin running under it */
const PillLine: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u, tall} = useU();
  if (!inWin(f, 13.6, 14.65)) return null;
  const pw = (tall ? 860 : 820) * u, ph = 170 * u;
  const pin = back(f, 13.6, 0.35);
  return (
    <AbsoluteFill>
      <DrawLine at={13.65} dur={0.85} y0={H * 0.78} amp={H * 0.5} coinR={44 * u} color={GREEN} />
      <div style={{position: 'absolute', left: W / 2 - pw / 2, top: H / 2 - ph / 2, width: pw, height: ph, borderRadius: ph, background: PILL, transform: `scale(${pin})`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: HEAD, fontWeight: 500, fontSize: 76 * u, color: BG}}>
        <span style={{display: 'inline-block', overflow: 'hidden', height: '1.2em', lineHeight: '1.2em'}}><span style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${-prog(f, s(13.95), s(14.2), EASE.inOut) * 1.2}em)`}}><span>Send to a name.</span><span>Pay the ID.</span></span></span>
      </div>
    </AbsoluteFill>
  );
};

/** 14.6 - 16.65: light-blue flood, the mark ball rolls in, "P2ID has landed.", dark wipe */
const Flood: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u, tall} = useU();
  if (!inWin(f, 14.6, 16.65)) return null;
  const R = Math.hypot(W, H);
  const fl = prog(f, s(14.6), s(14.9), EASE.out);
  const ball = prog(f, s(14.7), s(15.3), EASE.out);
  const wipe = prog(f, s(16.15), s(16.6), EASE.inOut);
  const fs = (tall ? 120 : 130) * u;
  const bs = tall ? W * 0.95 : H * 0.95;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: W / 2 - R * fl, top: H / 2 - R * fl, width: R * 2 * fl, height: R * 2 * fl, borderRadius: '50%', background: PILL}} />
      <div style={{position: 'absolute', left: W * (tall ? 0.5 : 0.7) - bs / 2 + (1 - ball) * W, top: (tall ? H * 0.82 : H * 0.62) - bs / 2, width: bs, height: bs, borderRadius: '50%', background: BLUE, transform: `rotate(${(1 - ball) * 240}deg)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Img src={staticFile('p2id/mark.png')} style={{height: bs * 0.55, filter: 'brightness(0) invert(1)'}} />
      </div>
      <div style={{position: 'absolute', left: tall ? 0 : W * 0.06, right: tall ? 0 : undefined, top: tall ? H * 0.28 : H / 2 - fs * 1.1, textAlign: tall ? 'center' : 'left', fontFamily: HEAD, fontWeight: 700, fontSize: fs, lineHeight: 1.05, color: BG, letterSpacing: '-0.03em'}}>
        <div style={{transform: `scale(${back(f, 14.9, 0.3)})`, transformOrigin: tall ? 'center' : 'left'}}>P2ID</div>
        <div style={{transform: `scale(${back(f, 15.25, 0.3)})`, transformOrigin: tall ? 'center' : 'left'}}>has landed.</div>
      </div>
      {wipe > 0 && <div style={{position: 'absolute', left: -W * 0.2 + (1 - wipe) * W * 1.4, top: -H * 0.3, width: W * 1.6, height: H * 1.6, background: BG, borderRadius: '45% 0 0 45%'}} />}
    </AbsoluteFill>
  );
};

/** 16.55+: lockup, tagline, hashtag */
const Lockup: React.FC = () => {
  const f = useCurrentFrame();
  const {u, tall} = useU();
  if (f < s(16.55)) return null;
  const sz = (tall ? 150 : 170) * u;
  const m = back(f, 16.6, 0.35);
  const word = 'pvium';
  const n = Math.max(0, Math.min(word.length, Math.floor((f - s(16.75)) / 3)));
  return (
    <AbsoluteFill style={{background: BG, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 34 * u}}>
      <div style={{display: 'flex', alignItems: 'center', gap: sz * 0.18, fontFamily: HEAD, fontWeight: 700, fontSize: sz, color: INK, letterSpacing: '-0.04em', height: sz * 1.2, minWidth: sz * 3.6}}>
        <Img src={staticFile('p2id/mark.png')} style={{height: sz, transform: `scale(${m}) rotate(${(1 - m) * -120}deg)`}} />
        <span>{word.slice(0, n)}</span>
      </div>
      <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: sz * 0.34, color: INK, display: 'flex', gap: sz * 0.12}}>
        {['Send.', 'Claim.', 'Prove.'].map((w, i) => (
          <span key={w} style={{display: 'inline-block', transform: `translateY(${(1 - back(f, 17.0 + i * 0.12, 0.25)) * 30 * u}px)`, opacity: f >= s(17.0 + i * 0.12) ? 1 : 0}}>{w}</span>
        ))}
      </div>
      <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: sz * 0.3, color: PILL, transform: `scale(${back(f, 17.4, 0.25)})`}}>#P2IDbyPvium</div>
    </AbsoluteFill>
  );
};

export const P2ID: React.FC<{mute?: boolean}> = ({mute}) => {
  const {u, tall} = useU();
  const big = (tall ? 230 : 260) * u;
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <Nav />
      <LineHook />
      <SendCard />
      <Wobble text="Send" at={6.6} to={7.15} size={big} />
      <Swaps at={7.15} to={9.05} kind="pay" tail="payouts" words={[['email', AMBER], ['X handle', PILL], ['phone', GREEN], ['any ID', CORAL]]} />
      <Wobble text="Claim" at={9.05} to={9.6} size={big} />
      <Swaps at={9.6} to={11.6} kind="claim" tail="in seconds" words={[['on Base', PILL], ['on BSC', AMBER], ['with ZK', GREEN]]} />
      <Wobble text="Prove" at={11.6} to={12.1} size={big} sparkle />
      <Morph />
      <PillLine />
      <Flood />
      <Lockup />
      {!mute && <Audio src={staticFile('p2id/mix.wav')} />}
    </AbsoluteFill>
  );
};
