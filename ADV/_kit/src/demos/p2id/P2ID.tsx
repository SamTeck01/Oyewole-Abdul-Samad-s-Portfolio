// Pvium P2ID contest film. One continuous take: address pill -> @friend -> ID chips -> vault -> claim -> ZK check -> balance -> lockup.
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE, tw, prog} from '../../kit/core';

const s = (x: number) => Math.round(x * 60);
export const P2ID_DURATION = s(24);
const BG = '#050508', BLUE = '#2B86C6', TEAL = '#277A96', INK = '#F4F7FA', MUTE = '#7C8796';
const HEAD = '"Space Grotesk", sans-serif', BODY = '"DM Sans", sans-serif';
const GLIDE = EASE.inOut;

const useU = () => {
  const {width: W, height: H} = useVideoConfig();
  return {W, H, u: (Math.min(W, H) / 1080) * (H > W ? 1.3 : 1), tall: H > W};
};

/** dot grid that drifts slowly so the frame is never still */
const Grid: React.FC = () => {
  const f = useCurrentFrame();
  const {u} = useU();
  const g = 44 * u;
  return <AbsoluteFill style={{backgroundImage: `radial-gradient(circle, rgba(255,255,255,.09) ${1.3 * u}px, transparent ${1.6 * u}px)`, backgroundSize: `${g}px ${g}px`, backgroundPosition: `${(f * 0.15) % g}px ${(f * 0.3) % g}px`}} />;
};

/** a word slam: rises from below with a spring, leaves upward */
const Slam: React.FC<{text: string; at: number; out: number; size: number; color?: string; y: number}> = ({text, at, out, size, color = INK, y}) => {
  const f = useCurrentFrame();
  if (f < s(at) - 2 || f > s(out) + 14) return null;
  const pin = prog(f, s(at), s(at) + 16, EASE.back);
  const pout = prog(f, s(out), s(out) + 12, EASE.in);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', overflow: 'hidden', height: size * 1.25}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, letterSpacing: '-0.045em', color, lineHeight: 1.15,
        transform: `translateY(${(1 - pin) * size * 1.2 - pout * size * 1.2}px)`}}>{text}</div>
    </div>
  );
};

const ADDR = '0x7a3F9c1B4e8D2a6F0b5C9e3A1d7B4f2E8c6A9d1';
const GLY = '!<>-_\\/[]{}=+*^?#0123456789abcdef';

/** the one object that never cuts */
const Hero: React.FC = () => {
  const f = useCurrentFrame();
  const {u, W, H, tall} = useU();
  const cx = W / 2, cy = H / 2 + (tall ? 40 : 20) * u;
  // phases
  const shrink = prog(f, s(2.6), s(3.4), GLIDE); // address -> @friend
  const split = prog(f, s(5.2), s(6.0), GLIDE); // @friend -> three chips
  const merge = prog(f, s(8.0), s(8.8), GLIDE); // chips -> vault
  const exit = prog(f, s(10.6), s(11.3), GLIDE); // vault drops for the claim screen
  if (f > s(11.5) && f < s(14.6)) return null;

  // address text: glitches 1.2 s - 2.6 s
  const g = prog(f, s(1.2), s(2.6));
  const shown = ADDR.split('').map((c, i) => {
    const r = Math.abs(Math.sin(i * 12.9898 + Math.floor(f / 3) * 78.233)) % 1;
    return r < g * 0.9 ? GLY[Math.floor(r * 997) % GLY.length] : c;
  }).join('');
  const jitter = g > 0 && shrink < 1 ? Math.sin(f * 2.1) * 6 * g * (1 - shrink) * u : 0;

  const pillW = tw(shrink, [0, 1], [tall ? 760 : 1180, 420]) * u;
  const pillH = 132 * u;
  const chipDX = (tall ? 0 : 400) * u * split, chipDY = (tall ? 190 : 0) * u * split;
  const chips = [
    {label: 'ada@mail.com', icon: '✉'},
    {label: '@friend', icon: '𝕏'},
    {label: '+234 801 •••', icon: '☏'},
  ];
  const vaultS = 300 * u;
  const opacity = 1 - exit;
  const drop = exit * 420 * u;

  if (merge > 0) {
    // vault: rounded square with a dial, eyes peek like a little character
    const sz = tw(merge, [0, 1], [pillH, vaultS]);
    const r = tw(merge, [0, 1], [pillH / 2, 64 * u]);
    const blink = (f % 150) > 140 ? 0.15 : 1;
    const look = Math.sin(f / 30) * 10 * u;
    const dial = prog(f, s(9.0), s(10.2), EASE.inOut) * 300;
    return (
      <div style={{position: 'absolute', left: cx - sz / 2, top: cy - sz / 2 + drop, width: sz, height: sz, borderRadius: r, background: `linear-gradient(160deg, ${BLUE}, ${TEAL})`, opacity,
        boxShadow: `0 ${40 * u}px ${80 * u}px rgba(43,134,198,.25)`, transform: `scale(${1 + Math.sin(merge * Math.PI) * 0.08})`}}>
        <div style={{position: 'absolute', left: '50%', top: '58%', width: sz * 0.38, height: sz * 0.38, marginLeft: -sz * 0.19, marginTop: -sz * 0.19, borderRadius: '50%',
          border: `${10 * u}px solid rgba(255,255,255,.9)`, boxSizing: 'border-box', transform: `rotate(${dial}deg)`, opacity: prog(merge, 0.6, 1)}}>
          <div style={{position: 'absolute', left: '50%', top: -4 * u, width: 10 * u, height: 30 * u, marginLeft: -5 * u, borderRadius: 5 * u, background: '#fff'}} />
        </div>
        {[-1, 1].map((k) => (
          <div key={k} style={{position: 'absolute', left: sz / 2 + k * sz * 0.14 - 11 * u + look, top: sz * 0.22, width: 22 * u, height: 30 * u * blink, borderRadius: 11 * u, background: BG, opacity: prog(merge, 0.7, 1)}} />
        ))}
      </div>
    );
  }

  if (split > 0) {
    return (
      <>
        {chips.map((c, i) => {
          const k = i - 1;
          const appear = i === 1 ? 1 : prog(f, s(5.2) + i * 4, s(6.0) + i * 4, GLIDE);
          const pull = tw(merge, [0, 1], [1, 0]);
          const w = tw(appear, [0, 1], [pillH, tall ? 640 : 360]) * u / (tall ? 1 : 1);
          const ww = i === 1 ? tw(split, [0, 1], [420 * u, (tall ? 640 : 360) * u]) : w;
          const x = cx + k * chipDX * pull - ww / 2, y = cy + k * chipDY * pull - pillH / 2;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y, width: ww, height: pillH, borderRadius: pillH / 2, background: i === 1 ? BLUE : '#10151D',
              border: `${2 * u}px solid ${i === 1 ? BLUE : 'rgba(255,255,255,.14)'}`, display: 'flex', alignItems: 'center', gap: 22 * u, padding: `0 ${40 * u}px`, boxSizing: 'border-box',
              opacity: i === 1 ? 1 : Math.min(1, appear * 2), fontFamily: HEAD, fontWeight: 500, fontSize: 46 * u, color: INK, whiteSpace: 'nowrap', overflow: 'hidden'}}>
              <span style={{fontSize: 44 * u, opacity: 0.85}}>{c.icon}</span>{c.label}
            </div>
          );
        })}
      </>
    );
  }

  // pill: address -> @friend
  const fill = shrink;
  return (
    <div style={{position: 'absolute', left: cx - pillW / 2 + jitter, top: cy - pillH / 2, width: pillW, height: pillH, borderRadius: pillH / 2,
      background: `rgba(43,134,198,${fill})`, border: `${2 * u}px solid ${fill > 0.5 ? BLUE : 'rgba(255,255,255,.16)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', transform: `scale(${tw(f, [s(0), s(0.5)], [0.6, 1], EASE.back)})`}}>
      <div style={{position: 'absolute', fontFamily: '"JetBrains Mono", monospace', fontSize: (tall ? 34 : 40) * u, color: g > 0.3 ? '#FF6B6B' : MUTE, letterSpacing: '0.02em',
        opacity: 1 - prog(shrink, 0, 0.5), transform: `scaleX(${1 - shrink * 0.6})`, whiteSpace: 'nowrap'}}>{tall ? shown.slice(0, 22) + '…' : shown}</div>
      <div style={{position: 'absolute', fontFamily: HEAD, fontWeight: 700, fontSize: 64 * u, color: '#fff', letterSpacing: '-0.03em',
        opacity: prog(shrink, 0.5, 1), transform: `translateY(${(1 - prog(shrink, 0.4, 1, EASE.back)) * 40 * u}px)`}}>@friend</div>
    </div>
  );
};

/** circle-mask reveal of the real Pvium screen, cursor taps Claim */
const Claim: React.FC = () => {
  const f = useCurrentFrame();
  const {u, W, H, tall} = useU();
  if (f < s(10.9) || f > s(15.2)) return null;
  const open = prog(f, s(10.9), s(11.6), GLIDE);
  const close = prog(f, s(14.3), s(15.0), GLIDE);
  const R = Math.hypot(W, H) * (open - close * 0.999);
  const sc = (tall ? 0.9 : 0.95) * u;
  const press = tw(f, [s(13.2), s(13.3), s(13.45)], [1, 0.93, 1]);
  const curX = tw(f, [s(11.9), s(13.1)], [W * 0.85, W / 2 + 300 * sc], GLIDE);
  const curY = tw(f, [s(11.9), s(13.1)], [H * 0.95, H / 2 + 330 * sc], GLIDE);
  const done = f > s(13.3);
  return (
    <AbsoluteFill style={{clipPath: `circle(${R}px at 50% 55%)`, background: '#0A0F16'}}>
      <div style={{position: 'absolute', left: W / 2, top: H / 2, transform: `translate(-50%,-50%) scale(${sc * tw(f, [s(10.9), s(14.3)], [1.06, 1])})`}}>
        <div style={{position: 'relative', width: 910, height: 760}}>
          <Img src={staticFile('p2id/quick.png')} style={{width: 910, height: 760, borderRadius: 24, display: 'block'}} />
          {/* claim card laid over the real form */}
          <div style={{position: 'absolute', left: 32, right: 32, top: 190, height: 470, borderRadius: 20, background: '#0D131B', border: '1.5px solid rgba(43,134,198,.6)',
            padding: 44, boxSizing: 'border-box', fontFamily: BODY, color: INK}}>
            <div style={{fontFamily: HEAD, fontSize: 30, fontWeight: 700}}>You have a payout waiting</div>
            <div style={{fontSize: 22, color: MUTE, marginTop: 10}}>Sent to @friend on X · Base</div>
            <div style={{fontFamily: HEAD, fontSize: 96, fontWeight: 700, letterSpacing: '-0.04em', marginTop: 34}}>$50.00 <span style={{fontSize: 34, color: MUTE}}>USDC</span></div>
            <div style={{position: 'absolute', right: 44, bottom: 44, padding: '22px 48px', borderRadius: 14, background: done ? '#1F9D6B' : BLUE, fontSize: 30, fontWeight: 600,
              transform: `scale(${press})`}}>{done ? 'Verifying…' : 'Sign in with X to claim'}</div>
          </div>
        </div>
      </div>
      {f < s(13.8) && (
        <svg style={{position: 'absolute', left: curX, top: curY}} width={46 * u} height={46 * u} viewBox="0 0 24 24">
          <path d="M5 3l14 8-6 1.6L10 19z" fill="#fff" stroke="#000" strokeWidth={1.3} strokeLinejoin="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** ZK proof: ring of dots fills, becomes a check */
const Proof: React.FC = () => {
  const f = useCurrentFrame();
  const {u, W, H} = useU();
  if (f < s(14.4) || f > s(17.6)) return null;
  const n = 24, fillP = prog(f, s(14.6), s(15.9), EASE.inOut);
  const toCheck = prog(f, s(15.9), s(16.5), GLIDE);
  const leave = prog(f, s(17.0), s(17.5), EASE.in);
  const R = 150 * u;
  return (
    <AbsoluteFill style={{opacity: 1 - leave}}>
      {Array.from({length: n}).map((_, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2 + f / 90;
        const on = i / n < fillP;
        const rr = R * (1 - toCheck);
        return <div key={i} style={{position: 'absolute', left: W / 2 + Math.cos(a) * rr - 9 * u, top: H / 2 + Math.sin(a) * rr - 9 * u, width: 18 * u, height: 18 * u, borderRadius: '50%',
          background: on ? BLUE : 'rgba(255,255,255,.18)', opacity: 1 - toCheck}} />;
      })}
      <svg style={{position: 'absolute', left: W / 2 - 110 * u, top: H / 2 - 110 * u}} width={220 * u} height={220 * u} viewBox="0 0 100 100">
        <circle cx={50} cy={50} r={46} fill={BLUE} transform={`scale(${toCheck})`} style={{transformOrigin: '50px 50px'}} />
        <path d="M30 52 L44 65 L71 37" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={70} strokeDashoffset={70 * (1 - prog(f, s(16.2), s(16.7), GLIDE))} />
      </svg>
    </AbsoluteFill>
  );
};

/** coins stream into the balance, counter rolls by whole values */
const Balance: React.FC = () => {
  const f = useCurrentFrame();
  const {u, W, H, tall} = useU();
  if (f < s(17.2) || f > s(20.4)) return null;
  const inP = prog(f, s(17.2), s(17.7), EASE.back);
  const v = Math.round(tw(f, [s(17.6), s(18.9)], [0, 50], EASE.out));
  const leave = prog(f, s(19.9), s(20.3), EASE.in);
  return (
    <AbsoluteFill style={{opacity: 1 - leave}}>
      {Array.from({length: 9}).map((_, i) => {
        const t0 = s(17.4) + i * 5;
        const p = prog(f, t0, t0 + 26, EASE.in);
        if (p <= 0 || p >= 1) return null;
        const sx = W / 2 + (i - 4) * 90 * u, sy = H * 0.12;
        return <div key={i} style={{position: 'absolute', left: tw(p, [0, 1], [sx, W / 2]) - 26 * u, top: tw(p, [0, 1], [sy, H / 2]) - 26 * u, width: 52 * u, height: 52 * u, borderRadius: '50%',
          background: `radial-gradient(circle at 35% 30%, #6FC3FF, ${BLUE})`, border: `${3 * u}px solid rgba(255,255,255,.6)`, fontFamily: HEAD, fontWeight: 700, fontSize: 26 * u, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>$</div>;
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: H / 2 - 130 * u, textAlign: 'center', transform: `scale(${0.7 + inP * 0.3})`, opacity: inP}}>
        <div style={{fontFamily: BODY, fontSize: 34 * u, color: MUTE}}>@friend's wallet</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 190 * u, letterSpacing: '-0.05em', color: INK, lineHeight: 1}}>${v}.00</div>
      </div>
    </AbsoluteFill>
  );
};

/** diagonal blue wipe with the line, then lockup */
const Close: React.FC = () => {
  const f = useCurrentFrame();
  const {u, W, H, tall} = useU();
  if (f < s(19.9)) return null;
  const wipe = prog(f, s(19.9), s(20.5), EASE.inOut);
  const back = prog(f, s(22.0), s(22.6), EASE.inOut);
  const d = Math.hypot(W, H);
  const size = (tall ? 150 : 140) * u;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: W / 2 - d, top: H / 2 - d, width: d * 2, height: d * 2, background: BLUE,
        transform: `rotate(-24deg) translateX(${(1 - wipe) * d * 2 + back * d * 2}px)`}} />
      {back < 1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: H / 2 - size * (tall ? 1.9 : 0.62), opacity: 1 - back}}>
          {tall ? (
            ['Pay', 'the', 'ID.'].map((w, i) => (
              <Slam key={w} text={w} at={20.35 + i * 0.22} out={21.9} size={size * 1.1} y={i * size * 1.25} color="#fff" />
            ))
          ) : (
            <Slam text="Pay the ID." at={20.35} out={21.9} size={size} y={0} color="#fff" />
          )}
        </div>
      )}
      {f > s(22.2) && <Lockup />}
    </AbsoluteFill>
  );
};

const Lockup: React.FC = () => {
  const f = useCurrentFrame();
  const {u, W, H} = useU();
  const a = prog(f, s(22.3), s(22.9), EASE.back);
  const b = prog(f, s(22.7), s(23.2));
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26 * u, transform: `scale(${0.8 + a * 0.2})`, opacity: a}}>
        <Img src={staticFile('p2id/mark.png')} style={{height: 120 * u}} />
        <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 112 * u, color: INK, letterSpacing: '-0.03em'}}>pvium</div>
      </div>
      <div style={{marginTop: 34 * u, fontFamily: HEAD, fontWeight: 500, fontSize: 40 * u, color: MUTE, opacity: b, transform: `translateY(${(1 - b) * 20 * u}px)`}}>
        P2ID · Base · BNB Chain
      </div>
      <div style={{marginTop: 26 * u, fontFamily: HEAD, fontWeight: 700, fontSize: 44 * u, color: BLUE, opacity: b}}>#P2IDbyPvium</div>
    </AbsoluteFill>
  );
};

/** words that ride along with the hero */
const Words: React.FC = () => {
  const {u, H, tall} = useU();
  const sz = (tall ? 84 : 92) * u;
  const y = H / 2 - (tall ? 330 : 300) * u;
  return (
    <>
      <Slam text="Send $50 to…" at={0.25} out={2.5} size={sz} y={y} />
      <Slam text="a name." at={3.1} out={5.0} size={sz} y={y} color={BLUE} />
      <Slam text="Email. X. Phone." at={5.6} out={7.8} size={sz} y={y} />
      <Slam text="It waits in a vault." at={8.4} out={10.5} size={sz * 0.9} y={y} />
      <Slam text="They prove it's them." at={14.5} out={16.9} size={sz * 0.85} y={y} />
      <Slam text="Zero knowledge. Zero address." at={16.6} out={17.2} size={sz * 0.6} y={H / 2 + (tall ? 260 : 190) * u} color={MUTE} />
    </>
  );
};

export const P2ID: React.FC<{mute?: boolean}> = ({mute}) => (
  <AbsoluteFill style={{background: BG}}>
    <Grid />
    <Hero />
    <Claim />
    <Proof />
    <Balance />
    <Words />
    <Close />
    {!mute && <Audio src={staticFile('p2id/mix.wav')} />}
  </AbsoluteFill>
);
