// Pvium P2ID contest film v2: beat-for-beat on the Phantom "BNB Chain is live" structure.
// Black, Pvium blue, white. Snaps not fades. A white ID-tag buddy plays the ghost.
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE, tw, prog} from '../../kit/core';

const s = (x: number) => Math.round(x * 60);
export const P2ID_DURATION = s(14.6);
const BG = '#050508', BLUE = '#2B86C6', INK = '#FFFFFF', LINE = '#1C1C1C', GREY = '#3A3F47';
const HEAD = '"Space Grotesk", sans-serif';

const useU = () => {
  const {width: W, height: H} = useVideoConfig();
  const tall = H > W;
  return {W, H, tall, u: tall ? (W / 1080) * 1.05 : H / 1080};
};
const inWin = (f: number, a: number, b: number) => f >= s(a) && f < s(b);
const pop = (f: number, at: number, dur = 0.25) => prog(f, s(at), s(at + dur), EASE.back);

/** 4-point sparkle: pops, spins a little, shrinks away */
const Sparkle: React.FC<{x: number; y: number; at: number; size: number; color?: string}> = ({x, y, at, size, color = INK}) => {
  const f = useCurrentFrame();
  const t = (f - s(at)) / s(0.5);
  if (t < 0 || t > 1) return null;
  const sc = t < 0.35 ? EASE.back(t / 0.35) : 1 - EASE.in((t - 0.35) / 0.65);
  return (
    <svg style={{position: 'absolute', left: x - size / 2, top: y - size / 2, transform: `scale(${sc}) rotate(${t * 45}deg)`}} width={size} height={size} viewBox="-50 -50 100 100">
      <path d="M0 -50 C6 -6 6 -6 50 0 C6 6 6 6 0 50 C-6 6 -6 6 -50 0 C-6 -6 -6 -6 0 -50Z" fill={color} />
    </svg>
  );
};
const Sparkles: React.FC<{at: number; cx: number; cy: number; r: number; size: number; color?: string}> = ({at, cx, cy, r, size, color}) => (
  <>
    {[[-1, -0.8, 0], [1.05, -0.6, 0.06], [-0.9, 0.7, 0.1], [0.85, 0.85, 0.04], [0.1, -1.1, 0.12]].map(([dx, dy, d], i) => (
      <Sparkle key={i} x={cx + dx * r} y={cy + dy * r} at={at + d} size={size * (i % 2 ? 0.7 : 1)} color={color} />
    ))}
  </>
);

/** line grid with blue intersection dots (Phantom's yellow dots), optional halftone */
const Grid: React.FC<{at: number; out: number}> = ({at, out}) => {
  const f = useCurrentFrame();
  const {W, H, u} = useU();
  if (!inWin(f, at, out)) return null;
  const g = 135 * u;
  const p = prog(f, s(at), s(at + 0.3));
  const dots: React.ReactNode[] = [];
  const ox = (W / 2) % g, oy = (H / 2) % g;
  for (let x = ox; x < W; x += g) for (let y = oy; y < H; y += g) {
    const d = Math.hypot(x - W / 2, y - H / 2) / Math.hypot(W, H);
    const k = prog(f, s(at) + d * 40, s(at) + d * 40 + 10, EASE.back);
    dots.push(<div key={`${x}-${y}`} style={{position: 'absolute', left: x - 5 * u, top: y - 5 * u, width: 10 * u, height: 10 * u, borderRadius: 2 * u, background: BLUE, transform: `scale(${k})`}} />);
  }
  return (
    <AbsoluteFill style={{opacity: p}}>
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE} ${2 * u}px, transparent ${2 * u}px), linear-gradient(90deg, ${LINE} ${2 * u}px, transparent ${2 * u}px)`,
        backgroundSize: `${g}px ${g}px`, backgroundPosition: `${ox - u}px ${oy - u}px`}} />
      {dots}
    </AbsoluteFill>
  );
};

type Mood = 'dots' | 'happy' | 'squint' | 'blue';
/** the ID-tag buddy: white dome with a lanyard punch hole and two eyes */
const Buddy: React.FC<{x: number; y: number; size: number; rot?: number; mood?: Mood; blink?: boolean; look?: number}> = ({x, y, size, rot = 0, mood = 'dots', blink, look = 0}) => {
  const f = useCurrentFrame();
  const w = size, h = size * 1.12;
  const closed = blink && f % 110 > 103;
  const eye = (ex: number) => {
    const cx = w * ex + look * w * 0.05, cy = h * 0.5;
    if (mood === 'happy') return <path d={`M${cx - w * 0.07} ${cy + w * 0.03} L${cx} ${cy - w * 0.05} L${cx + w * 0.07} ${cy + w * 0.03}`} stroke={BG} strokeWidth={w * 0.045} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    if (mood === 'squint') return <rect x={cx - w * 0.07} y={cy - w * 0.018} width={w * 0.14} height={w * 0.036} rx={w * 0.018} fill={BG} />;
    const c = mood === 'blue' ? BLUE : BG;
    return <ellipse cx={cx} cy={cy} rx={w * 0.045} ry={closed ? w * 0.008 : w * 0.075} fill={c} />;
  };
  return (
    <svg style={{position: 'absolute', left: x - w / 2, top: y - h / 2, transform: `rotate(${rot}deg)`, overflow: 'visible'}} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <path d={`M0 ${h * 0.5} A${w / 2} ${h * 0.5} 0 0 1 ${w} ${h * 0.5} L${w} ${h * 0.92} Q${w} ${h} ${w * 0.92} ${h} L${w * 0.08} ${h} Q0 ${h} 0 ${h * 0.92}Z`} fill={INK} />
      <rect x={w * 0.4} y={h * 0.13} width={w * 0.2} height={w * 0.06} rx={w * 0.03} fill={BG} />
      {eye(0.36)}{eye(0.64)}
    </svg>
  );
};

/** text that snaps in (scale 0.85 -> 1 with overshoot), never fades */
const Snap: React.FC<{text: React.ReactNode; at: number; out: number; size: number; color?: string; y: number; spacing?: number; weight?: number}> = ({text, at, out, size, color = BLUE, y, spacing = -0.04, weight = 500}) => {
  const f = useCurrentFrame();
  if (!inWin(f, at, out)) return null;
  const k = tw(f, [s(at), s(at) + 7], [0.82, 1], EASE.back);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y - size * 0.6, textAlign: 'center', fontFamily: HEAD, fontWeight: weight, fontSize: size,
      letterSpacing: `${spacing}em`, color, lineHeight: 1.2, transform: `scale(${k})`, whiteSpace: 'nowrap'}}>{text}</div>
  );
};

/** 0.1 - 1.85: grey toggle snaps on to Pvium blue, sparkles, then becomes the buddy */
const Toggle: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u} = useU();
  if (!inWin(f, 0.1, 1.9)) return null;
  const inP = pop(f, 0.1, 0.3);
  const on = prog(f, s(0.63), s(0.75), EASE.out);
  const out = prog(f, s(1.6), s(1.85), EASE.in);
  const w = 330 * u, h = 180 * u;
  const col = on > 0.5 ? BLUE : GREY;
  return (
    <>
      <div style={{position: 'absolute', left: W / 2 - w / 2, top: H / 2 - h / 2, width: w, height: h, borderRadius: h, background: col,
        transform: `scale(${inP * (1 - out) * (1 + Math.sin(on * Math.PI) * 0.06)})`}}>
        <div style={{position: 'absolute', top: 16 * u, left: 16 * u + on * (w - h), width: h - 32 * u, height: h - 32 * u, borderRadius: '50%', background: INK}} />
      </div>
      <Sparkles at={0.88} cx={W / 2} cy={H / 2} r={260 * u} size={70 * u} color={BLUE} />
    </>
  );
};

/** 1.85 - 6.0: buddy spin-pops, drops to peek, the address wakes up as a name */
const Hello: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u, tall} = useU();
  if (!inWin(f, 1.85, 6.0)) return null;
  const spin = prog(f, s(1.88), s(2.13), EASE.back);
  const drop = prog(f, s(2.2), s(2.45), EASE.inOut);
  const big = 300 * u;
  const by = tw(drop, [0, 1], [H / 2, H - big * 0.42]);
  const mood: Mood = f < s(2.38) ? 'dots' : f < s(3.75) ? 'squint' : 'happy';
  // edge buddies tumble in from the sides at 2.6
  const t1 = prog(f, s(2.6), s(3.0), EASE.back), t2 = prog(f, s(2.75), s(3.15), EASE.back);
  const ty = tall ? H * 0.22 : H * 0.2;
  const sz = (tall ? 175 : 200) * u;
  const widen = prog(f, s(3.5), s(3.7), EASE.out);
  const shake = f >= s(3.5) && f < s(3.75) ? Math.sin(f * 3) * 4 * u : 0;
  return (
    <>
      <Grid at={2.25} out={6.0} />
      <Buddy x={-140 * u + t1 * 270 * u} y={ty} size={220 * u} rot={tw(t1, [0, 1], [-200, 28])} mood={mood === 'squint' ? 'dots' : mood} blink />
      <Buddy x={W + 140 * u - t2 * 270 * u} y={H - ty} size={220 * u} rot={tw(t2, [0, 1], [200, -28])} mood={mood === 'squint' ? 'dots' : mood} blink />
      <Buddy x={W / 2} y={by} size={big * spin} rot={(1 - spin) * -320} mood={mood} blink look={Math.sin(f / 20)} />
      <div style={{transform: `translateX(${shake}px)`}}>
        <Snap text="0x7a3F…9c1B" at={2.38} out={3.75} size={sz} y={H / 2 - 40 * u} spacing={-0.04 + widen * 0.12} />
      </div>
      <Snap text="@friend" at={3.75} out={4.85} size={sz * 1.15} y={H / 2 - 40 * u} weight={700} />
      <Snap text={tall ? <>email · X<br />· phone</> : 'email · X · phone'} at={4.85} out={6.0} size={sz * (tall ? 0.9 : 0.82)} y={H / 2 - (tall ? 110 : 40) * u} weight={700} color={INK} />
      <Sparkles at={3.78} cx={W / 2} cy={H / 2 - 40 * u} r={(tall ? 420 : 520) * u} size={80 * u} color={BLUE} />
      <Sparkles at={4.9} cx={W / 2} cy={H / 2 - 40 * u} r={(tall ? 440 : 640) * u} size={64 * u} />
    </>
  );
};

const flowerPath = (r: number) => {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    d += `M0 0 C${Math.cos(a - 0.6) * r * 1.3} ${Math.sin(a - 0.6) * r * 1.3} ${Math.cos(a + 0.6) * r * 1.3} ${Math.sin(a + 0.6) * r * 1.3} 0 0Z `;
  }
  return d;
};
const Flower: React.FC<{size: number; color: string; rot: number; x: number; y: number}> = ({size, color, rot, x, y}) => (
  <svg style={{position: 'absolute', left: x - size, top: y - size, transform: `rotate(${rot}deg)`}} width={size * 2} height={size * 2} viewBox={`${-size} ${-size} ${size * 2} ${size * 2}`}>
    <path d={flowerPath(size)} fill={color} />
  </svg>
);

/** origami triangle planes, gradient blue, sweeping through */
const Planes: React.FC<{at: number; out: number}> = ({at, out}) => {
  const f = useCurrentFrame();
  const {W, H} = useU();
  if (!inWin(f, at, out)) return null;
  const p = prog(f, s(at), s(out), EASE.inOut);
  const tris = [
    {pts: [[0, 0], [1, 0.45], [0, 0.9]], d: [-1, -0.3]},
    {pts: [[1, 0.1], [0.15, 0.55], [1, 1]], d: [1, 0.2]},
    {pts: [[0.2, 1], [0.6, 0.3], [0.95, 1]], d: [0.2, 1]},
  ];
  return (
    <svg style={{position: 'absolute', inset: 0}} width={W} height={H}>
      <defs>
        <linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7CC4F2" /><stop offset=".55" stopColor={BLUE} /><stop offset="1" stopColor="#0E3D63" /></linearGradient>
      </defs>
      {tris.map((t, i) => {
        const k = tw(p, [i * 0.12, 0.45 + i * 0.12], [0, 1], EASE.out);
        const o = tw(p, [0.65, 1], [0, 1], EASE.in);
        const pts = t.pts.map(([x, y]) => `${x * W + t.d[0] * (1 - k + o) * W * 0.9},${y * H + t.d[1] * (1 - k + o) * H * 0.9}`).join(' ');
        return <polygon key={i} points={pts} fill="url(#pl)" opacity={0.55 + i * 0.15} />;
      })}
    </svg>
  );
};

/** 6.0 - 9.3: black, flower, blue flood, "Pay the ID." */
const PayTheID: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u, tall} = useU();
  if (!inWin(f, 6.0, 9.3)) return null;
  const R = Math.hypot(W, H);
  const fl = pop(f, 6.25, 0.18);
  const flood = prog(f, s(6.38), s(6.6), EASE.out);
  const blob = pop(f, 6.5, 0.22);
  const bow = prog(f, s(8.6), s(9.0), EASE.in);
  const sz = (tall ? 200 : 210) * u;
  const word = (t: string, at: number, dy: number) => f >= s(at) && (
    <div style={{position: 'absolute', left: 0, right: 0, top: H / 2 + dy - sz * 0.62, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: sz, letterSpacing: '-0.05em', color: INK,
      transform: `scale(${tw(f, [s(at), s(at) + 7], [1.25, 1], EASE.out)})`}}>{t}</div>
  );
  const lines = tall ? [['Pay', 6.5, -sz * 1.05], ['the', 7.25, 0], ['ID.', 7.88, sz * 1.05]] : [['Pay', 6.5, -sz * 0.55], ['the', 7.25, -sz * 0.55], ['ID.', 7.88, sz * 0.55]];
  return (
    <AbsoluteFill style={{background: f >= s(6.38) ? BLUE : BG, clipPath: bow > 0 ? `polygon(0 ${bow * 50}%, 50% 50%, 0 ${100 - bow * 50}%, 0 100%, 100% 100%, 100% ${100 - bow * 50}%, 50% 50%, 100% ${bow * 50}%, 100% 0, 0 0)` : undefined}}>
      {f < s(6.38) && <Flower size={240 * u * fl} color={INK} rot={fl * 40} x={W / 2} y={H / 2} />}
      {f >= s(6.38) && <Flower size={(240 + flood * R) * u} color={BG} rot={40 + flood * 30} x={W / 2} y={H / 2} />}
      {f >= s(6.38) && <div style={{position: 'absolute', left: W / 2, top: H / 2, width: R * 1.2 * flood, height: R * 1.2 * flood, marginLeft: -R * 0.6 * flood, marginTop: -R * 0.6 * flood, borderRadius: '50%', background: BLUE}} />}
      {f >= s(6.5) && <div style={{position: 'absolute', left: W / 2 - 520 * u * blob, top: H / 2 - 420 * u * blob, width: 1040 * u * blob, height: 840 * u * blob, borderRadius: '46% 54% 42% 58% / 52% 44% 56% 48%', background: BG, transform: `rotate(${(f - s(6.5)) * 0.25}deg)`}} />}
      <Planes at={6.63} out={7.3} />
      {tall ? lines.map(([t, at, dy]) => <React.Fragment key={t as string}>{word(t as string, at as number, dy as number)}</React.Fragment>) : (
        <>
          {f >= s(6.5) && <div style={{position: 'absolute', left: 0, right: 0, top: H / 2 - sz * 1.2, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: sz, letterSpacing: '-0.05em', color: INK}}>
            Pay{f >= s(7.25) ? ' the' : ''}
          </div>}
          {word('ID.', 7.88, sz * 0.55)}
        </>
      )}
      <Sparkles at={7.9} cx={W / 2} cy={H / 2} r={(tall ? 420 : 600) * u} size={70 * u} />
    </AbsoluteFill>
  );
};

/** halftone blocks for the scan scene */
const Halftone: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const {W, H, u} = useU();
  const p = prog(f, s(at), s(at + 0.3));
  const g = 26 * u;
  const blocks = [[0.02, 0.05, 0.3, 0.22], [0.68, 0.7, 0.3, 0.26], [0.7, 0.04, 0.26, 0.14], [0.04, 0.74, 0.22, 0.2]];
  return (
    <>
      {blocks.map(([x, y, w, h], i) => (
        <div key={i} style={{position: 'absolute', left: x * W, top: y * H, width: w * W * p, height: h * H,
          backgroundImage: `radial-gradient(circle, ${i % 2 ? BLUE : '#2a2f36'} ${4 * u}px, transparent ${5 * u}px)`, backgroundSize: `${g}px ${g}px`}} />
      ))}
    </>
  );
};

/** 9.2 - 12.15: buddy peeks with blue eyes, ZK scan beams sweep, then mirrored cones sender <-> @friend */
const LaserEyes: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u, tall} = useU();
  if (!inWin(f, 9.2, 12.15)) return null;
  const peek = prog(f, s(9.25), s(9.55), EASE.back);
  const swipe = prog(f, s(9.63), s(9.78), EASE.inOut);
  const bsz = 360 * u;
  const bx = W / 2, by = H - bsz * 0.15 * peek - bsz * 0.05 - (H * 0.18) * swipe;
  const ang = tw(f, [s(9.75), s(11.1)], [-95, -35], EASE.inOut);
  const beamOn = inWin(f, 9.75, 11.2);
  const cones = prog(f, s(11.25), s(11.5), EASE.out);
  const proof = f >= s(10.2) ? pop(f, 10.2, 0.2) : 0;
  const eyeY = by - bsz * 0.56 * 0.0;
  const len = Math.hypot(W, H) * 1.2;
  return (
    <AbsoluteFill style={{background: BG}}>
      <Halftone at={9.2} />
      {f < s(11.25) && (
        <>
          {beamOn && [-0.14, 0.14].map((ex, i) => (
            <div key={i} style={{position: 'absolute', left: bx + ex * bsz, top: eyeY, width: len, height: 26 * u, marginTop: -13 * u, transformOrigin: '0 50%',
              transform: `rotate(${ang}deg)`, background: `linear-gradient(90deg, ${INK}, ${BLUE} 25%, rgba(43,134,198,0))`, borderRadius: 13 * u}} />
          ))}
          <Buddy x={bx} y={by} size={bsz} mood="blue" look={Math.sin(f / 18) * 0.5} />
          {f >= s(10.2) && (
            <div style={{position: 'absolute', left: 0, right: 0, top: H * (tall ? 0.24 : 0.16), textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: (tall ? 150 : 170) * u, letterSpacing: '-0.04em', color: INK, transform: `scale(${proof})`}}>
              ZK proof <span style={{color: BLUE}}>✓</span>
            </div>
          )}
        </>
      )}
      {f >= s(11.25) && (
        <>
          {[-1, 1].map((side) => (
            <svg key={side} style={{position: 'absolute', inset: 0}} width={W} height={H}>
              <polygon points={`${W / 2},${H / 2} ${W / 2 + side * W * 0.55 * cones},${H / 2 - H * 0.32 * cones} ${W / 2 + side * W * 0.55 * cones},${H / 2 + H * 0.32 * cones}`} fill={side < 0 ? '#14324A' : BLUE} />
            </svg>
          ))}
          <div style={{position: 'absolute', left: 0, width: W / 2, top: H / 2 - 50 * u, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 120 * u, color: INK, opacity: cones > 0.6 ? 1 : 0}}>you</div>
          <div style={{position: 'absolute', left: W / 2, width: W / 2, top: H / 2 - 50 * u, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 120 * u, color: BG, opacity: cones > 0.6 ? 1 : 0}}>@friend</div>
          <Buddy x={W / 2} y={H / 2} size={150 * u * pop(f, 11.3, 0.2)} mood="happy" />
        </>
      )}
    </AbsoluteFill>
  );
};

/** 12.38+: lockup "P2ID × [mark] pvium" types on, then the hashtag */
const Lockup: React.FC = () => {
  const f = useCurrentFrame();
  const {W, H, u, tall} = useU();
  if (f < s(12.3)) return null;
  const sz = (tall ? 128 : 200) * u;
  const full = 'P2ID × ';
  const n = Math.min(full.length, Math.floor((f - s(12.38)) / 3));
  const mark = pop(f, 12.75, 0.2);
  const pv = 'pvium';
  const m = Math.max(0, Math.min(pv.length, Math.floor((f - s(12.85)) / 3)));
  const tag = f >= s(13.4);
  return (
    <AbsoluteFill style={{background: BG, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 40 * u}}>
      <div style={{display: 'flex', alignItems: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: sz, letterSpacing: '-0.04em', color: INK, height: sz * 1.3, flexWrap: 'nowrap', justifyContent: 'center'}}>
        <span>{full.slice(0, n).replace('×', '')}{n >= 6 && <span style={{color: BLUE, fontWeight: 500}}>×</span>}&nbsp;</span>
        <Img src={staticFile('p2id/mark.png')} style={{height: sz * 0.95, marginRight: sz * 0.15, transform: `scale(${mark})`}} />
        <span>{pv.slice(0, m)}</span>
      </div>
      {tag && <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: sz * 0.5, color: BLUE, transform: `scale(${pop(f, 13.4, 0.2)})`}}>#P2IDbyPvium</div>}
    </AbsoluteFill>
  );
};

export const P2ID: React.FC<{mute?: boolean}> = ({mute}) => (
  <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
    <Toggle />
    <Hello />
    <PayTheID />
    <LaserEyes />
    <Lockup />
    {!mute && <Audio src={staticFile('p2id/mix.wav')} />}
  </AbsoluteFill>
);
