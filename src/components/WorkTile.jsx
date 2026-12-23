/* eslint-disable react/prop-types */
import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { shot } from '../data/projects';

/* A project on its own colour. The recorded clip plays while a mouse is over it. */
export default function WorkTile({ project: p, wide }) {
  const [hover, setHover] = useState(false);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // The phone climbs faster than the page, so the two screens separate.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 0.55], [130, 0]);
  const { ground, desktop, phone, line } = p.tile;
  return (
    <article
      ref={ref}
      className={`group relative ${wide ? 'md:col-span-7' : 'md:col-span-5'}`}
      onPointerEnter={(e) => { if (p.video && e.pointerType === 'mouse' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) setHover(true); }}
      onPointerLeave={() => setHover(false)}
    >
      <div style={{ background: `radial-gradient(90% 80% at 30% 0%, rgba(255,255,255,.17), transparent 70%), ${ground}` }} className="relative overflow-hidden rounded-2xl md:rounded-[20px] h-[290px] sm:h-[400px] md:h-[380px] lg:h-[500px]">
        <div className={`absolute left-6 top-8 sm:left-10 sm:top-12 aspect-[16/10] overflow-hidden rounded-lg md:rounded-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,.55)] transition-transform duration-700 ease-out group-hover:-translate-y-2 motion-reduce:transform-none w-[112%] sm:w-[92%] ${wide ? 'md:w-[96%] lg:w-[92%]' : 'md:w-[125%] lg:w-[116%]'}`}>
          <img src={shot(desktop)} alt={`${p.title} on a computer`} loading="lazy" decoding="async" width="1440" height="900" className="w-full h-full object-cover object-left-top" />
          {hover && <video src={p.video} autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-top" />}
        </div>
        {phone && (
          <motion.div style={reduce ? undefined : { y }} className={`absolute right-4 sm:right-8 -bottom-12 w-[112px] sm:w-[160px] md:w-[120px] ${wide ? 'lg:w-[176px]' : 'lg:w-[156px]'}`}>
            <img src={shot(phone)} alt={`${p.title} on a phone`} decoding="async" width="390" height="844" className="w-full h-auto bg-dark rounded-[18px] lg:rounded-[26px] border-[3px] lg:border-[5px] border-[#0b0c08] shadow-[0_24px_50px_-10px_rgba(0,0,0,.6)] transition-transform duration-700 ease-out group-hover:-translate-y-6 motion-reduce:transform-none" />
          </motion.div>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-black text-xl md:text-2xl leading-tight">
            <Link to={p.path} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-4 focus-visible:after:outline-moss">{p.title}</Link>
          </h3>
          <p className="mt-2 text-dark/75 text-base md:text-[17px] leading-snug max-w-[44ch]">{line}</p>
          <p className="mt-2 text-dark/65 text-[15px] md:text-[15px] leading-snug">{p.tags.join(', ')}</p>
        </div>
        <HugeiconsIcon icon={ArrowUpRight01Icon} size={32} strokeWidth={1.8} className="shrink-0 transition-transform duration-500 group-hover:rotate-45" />
      </div>
    </article>
  );
}
