/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, Clock01Icon, Wifi01Icon, WifiOff01Icon } from '@hugeicons/core-free-icons';
import { bigTitle } from './ui';
import { calm, useSeen } from './motion';
import cobalt from '../assets/play/cobalt.webp';
import cherry from '../assets/play/cherry.webp';
import lilac from '../assets/play/lilac.webp';
import sage from '../assets/play/sage.webp';
import plum from '../assets/play/plum.webp';

const ring = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-current';

function Caption({ title, children, to, name }) {
  return (
    <div className="mt-5">
      <h3 className="font-black text-xl md:text-2xl leading-tight">{title}</h3>
      <p className="mt-2 max-w-[46ch] text-dark/75 text-base md:text-[17px] leading-snug">{children}</p>
      <Link to={to} className="mt-2 inline-block py-2 font-bold text-base underline underline-offset-4 decoration-2 decoration-dark/30 hover:decoration-dark">How I built {name}</Link>
    </div>
  );
}

const shades = [['Cobalt', cobalt, '#3E63D0'], ['Cherry', cherry, '#C41526'], ['Lilac', lilac, '#B7A2DC'], ['Sage', sage, '#97BBA3'], ['Plum', plum, '#7E1F56']];

/* The new shade opens as a circle from the swatch you pressed. */
function Shades() {
  const [now, setNow] = useState(0);
  const [under, setUnder] = useState(0);
  const pick = (i) => { if (i !== now) { setUnder(now); setNow(i); } };
  return (
    <div className="relative overflow-hidden rounded-2xl md:rounded-[20px] h-[340px] sm:h-[420px] lg:h-[480px]" style={{ background: shades[under][2] }}>
      <img src={shades[under][1]} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
      <motion.img
        key={now} src={shades[now][1]} alt={`Press-on nails in ${shades[now][0]}`} loading="lazy" decoding="async"
        initial={calm() || now === under ? false : { clipPath: `circle(0% at ${50 + (now - 2) * 9}% 92%)` }} animate={{ clipPath: `circle(150% at ${50 + (now - 2) * 9}% 92%)` }}
        transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }} className="absolute inset-0 w-full h-full object-cover"
      />
      <div role="group" aria-label="Choose a nail colour" className="absolute left-1/2 -translate-x-1/2 bottom-5 flex gap-1 rounded-full bg-paper p-1.5">
        {shades.map(([name, , hex], i) => (
          <button key={name} type="button" aria-label={name} aria-pressed={i === now} onClick={() => pick(i)} className={`w-11 h-11 md:w-12 md:h-12 rounded-full flexCenter ${ring} text-dark`}>
            <span style={{ background: hex }} className={`block rounded-full transition-all duration-300 ${i === now ? 'w-10 h-10 md:w-11 md:h-11' : 'w-7 h-7 hover:w-8 hover:h-8'}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

const BEFORE = 936;
const AFTER = 110;

/* 936 marks, one per draw call. Pressing "After" sends the extra ones away. */
function DrawCalls() {
  const [box, seen] = useSeen('0px 0px -30% 0px');
  const canvas = useRef(null);
  const [fast, setFast] = useState(false);
  const [count, setCount] = useState(BEFORE);
  const state = useRef({ k: 0, to: 0 });

  useEffect(() => { if (!seen) return undefined; const t = setTimeout(() => setFast(true), 900); return () => clearTimeout(t); }, [seen]);

  useEffect(() => {
    const el = canvas.current;
    const g = el.getContext('2d');
    const s = state.current;
    s.to = fast ? 1 : 0;
    if (calm()) s.k = s.to;
    let raf;
    const paint = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const d = Math.min(window.devicePixelRatio || 1, 2);
      if (el.width !== Math.round(w * d)) { el.width = Math.round(w * d); el.height = Math.round(h * d); }
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, w, h);
      const lay = (n) => { const c = Math.ceil(Math.sqrt((n * w) / h)); return [c, w / c, h / Math.ceil(n / c)]; };
      const [c0, a0, b0] = lay(BEFORE);
      const [c1, a1, b1] = lay(AFTER);
      for (let i = 0; i < BEFORE; i++) {
        const late = ((i * 37) % 100) / 100 * 0.45;
        const q = Math.min(1, Math.max(0, (s.k - late) / 0.55));
        const e = q * q * (3 - 2 * q);
        const j = i % Math.round(BEFORE / AFTER) === 0 ? i / Math.round(BEFORE / AFTER) : -1;
        const x0 = ((i % c0) + 0.5) * a0;
        const y0 = (Math.floor(i / c0) + 0.5) * b0;
        const r0 = Math.min(a0, b0) * 0.3;
        if (j >= 0 && j < AFTER) {
          const x1 = ((j % c1) + 0.5) * a1;
          const y1 = (Math.floor(j / c1) + 0.5) * b1;
          const r = r0 + (Math.min(a1, b1) * 0.3 - r0) * e;
          g.fillStyle = '#CDD74E';
          g.beginPath(); g.arc(x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, r, 0, 7); g.fill();
        } else if (e < 1) {
          g.fillStyle = `rgba(237,239,226,${0.62 * (1 - e)})`;
          g.beginPath(); g.arc(x0, y0 + e * 46, r0 * (1 - e * 0.6), 0, 7); g.fill();
        }
      }
    };
    const step = () => {
      const gap = s.to - s.k;
      s.k = Math.abs(gap) < 0.012 ? s.to : s.k + Math.sign(gap) * 0.012;
      setCount(Math.round(BEFORE + (AFTER - BEFORE) * (s.k * s.k * (3 - 2 * s.k))));
      paint();
      if (s.k !== s.to) raf = requestAnimationFrame(step);
    };
    step();
    const ro = new ResizeObserver(paint);
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [fast]);

  return (
    <div ref={box} className="rounded-2xl md:rounded-[20px] h-[340px] sm:h-[420px] lg:h-[480px] bg-[#1E2C2A] text-paper p-6 md:p-8 flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <p className="text-paper text-base md:text-[17px] leading-snug"><span aria-hidden="true" className="block font-outfit font-black text-[44px] md:text-[60px] leading-none tracking-[-0.045em]">{count}</span><span className="sr-only">{fast ? AFTER : BEFORE}</span> jobs for the phone</p>
        <div role="group" aria-label="Compare before and after" className="flex rounded-full bg-white/10 p-1">
          {[['Before', false], ['After', true]].map(([t, v]) => (
            <button key={t} type="button" aria-pressed={fast === v} onClick={() => setFast(v)} className={`h-11 px-4 md:px-5 rounded-full font-bold text-[15px] transition-colors ${ring} ${fast === v ? 'bg-accent text-dark' : 'hover:bg-white/10'}`}>{t}</button>
          ))}
        </div>
      </div>
      <canvas ref={canvas} aria-hidden="true" className="mt-6 w-full flex-1 min-h-0" />
    </div>
  );
}

const goods = [['20W USB-C charger', 20], ['Phone case', 8], ['Power bank', 32], ['Earbuds', 45]];
const money = (n) => `$${n}`;

/* A small version of the till: sales wait in line while the network is down. */
function Till() {
  const reduce = useReducedMotion();
  const [online, setOnline] = useState(true);
  const [sales, setSales] = useState([['Earbuds', 45], ['Phone case', 8], ['Power bank', 32], ['20W USB-C charger', 20]].map(([name, price], i) => ({ id: 4 - i, name, price, sent: true })));
  const next = useRef(5);
  const waiting = sales.filter((s) => !s.sent).length;

  useEffect(() => {
    if (!online || !waiting) return undefined;
    const t = setTimeout(() => setSales((all) => {
      const oldest = [...all].reverse().find((s) => !s.sent);
      return all.map((s) => (s === oldest ? { ...s, sent: true } : s));
    }), 480);
    return () => clearTimeout(t);
  }, [online, waiting, sales]);

  const sell = () => {
    const id = next.current++;
    const [name, price] = goods[id % goods.length];
    setSales((all) => [{ id, name, price, sent: false }, ...all].slice(0, 30));
  };

  return (
    <div className="grid lg:grid-cols-[1fr,1.15fr] gap-x-10 gap-y-8 rounded-2xl md:rounded-[20px] text-white p-6 sm:p-8 lg:p-14" style={{ background: 'radial-gradient(90% 90% at 15% 0%, rgba(255,255,255,.15), transparent 70%), #4A1712' }}>
      <div className="flex flex-col items-start">
        <HugeiconsIcon icon={online ? Wifi01Icon : WifiOff01Icon} size={96} strokeWidth={1.1} className="-ml-1.5 w-16 h-16 md:w-24 md:h-24" />
        <h3 className="mt-5 font-black text-[26px] md:text-[34px] leading-[1.1]">Pull the plug. It keeps selling.</h3>
        <p className="mt-3 max-w-[42ch] text-white/80 text-base md:text-[17px] leading-normal">Turn the internet off, make some sales, then turn it back on and watch them sync. This is a small copy of how the Toyes Tech till works.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" role="switch" aria-checked={online} onClick={() => setOnline(!online)} className={`inline-flex items-center gap-3 h-14 pl-5 pr-3 rounded-full border border-white/35 hover:border-white font-bold text-base ${ring}`}>
            Internet
            <span aria-hidden="true" className={`flex w-14 h-8 p-1 rounded-full transition-colors duration-300 ${online ? 'bg-white/25 justify-end' : 'bg-white/10 justify-start'}`}><motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} className={`w-6 h-6 rounded-full ${online ? 'bg-accent' : 'bg-white'}`} /></span>
          </button>
          <button type="button" onClick={sell} className={`h-14 px-7 rounded-full bg-accent text-dark font-black text-base hover:bg-white transition-[background-color,transform] active:scale-95 ${ring}`}>Make a sale</button>
        </div>
        <Link to="/work/toyes" className="mt-4 inline-block py-2 font-bold text-base underline underline-offset-4 decoration-2 decoration-white/35 hover:decoration-white">How I built Toyes Tech</Link>
      </div>
      <div className="rounded-xl bg-white text-dark p-5 md:p-7 h-[330px] lg:h-[400px] overflow-hidden flex flex-col">
        <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-dark/10">
          <p className="text-dark font-black text-lg md:text-xl">Sales</p>
          <p role="status" className="text-dark/70 text-[15px] md:text-base text-right leading-tight">{waiting ? `${waiting} waiting to sync` : 'All synced'}</p>
        </div>
        <ul className="flex-1 min-h-0 overflow-hidden">
          <AnimatePresence initial={false}>
            {sales.slice(0, 7).map((s) => (
              <motion.li key={s.id} layout={!reduce} initial={reduce ? false : { opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }} className="flex items-center gap-3 py-3 border-b border-dark/10 text-[15px] md:text-base">
                <motion.span key={String(s.sent)} initial={reduce ? false : { scale: 0.4 }} animate={{ scale: 1 }} className={s.sent ? 'text-moss' : 'text-[#B4371F]'}><HugeiconsIcon icon={s.sent ? CheckmarkCircle02Icon : Clock01Icon} size={26} strokeWidth={1.8} /></motion.span>
                <span className="flex-1 min-w-0 truncate font-bold">{s.name}<span className="sr-only">{s.sent ? ', synced' : ', waiting'}</span></span>
                <span className="tabular-nums">{money(s.price)}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

export default function Playground() {
  return (
    <section id="play" aria-labelledby="play-title" className="scroll-mt-16 bg-paper text-dark pb-24 md:pb-32">
      <div className="max_padd_container">
        <h2 id="play-title" className={bigTitle}>Play with my work</h2>
        <p className="mt-4 mb-10 md:mb-14 max-w-[52ch] text-dark/75 text-base md:text-[19px] leading-normal">Small working pieces from three real projects. Tap around.</p>
        <div className="grid md:grid-cols-12 gap-x-6 gap-y-12">
          <div className="md:col-span-7 min-w-0"><Shades /><Caption title="Pick a shade" to="/work/tintashift" name="TintaShift">Shoppers see the nails in every colour before they buy. Tap one.</Caption></div>
          <div className="md:col-span-5 min-w-0"><DrawCalls /><Caption title="A science lab that fits in a phone" to="/work/labbridge" name="LabBridge">Each dot is work the phone does to show the 3D lab. I cut it by more than eight times, so cheap phones can run it too.</Caption></div>
          <div className="md:col-span-12 min-w-0"><Till /></div>
        </div>
      </div>
    </section>
  );
}
