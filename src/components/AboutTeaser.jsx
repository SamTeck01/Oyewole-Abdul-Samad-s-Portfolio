/* eslint-disable react/prop-types */
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Button, bigTitle } from './ui';

const words = 'You talk to the person who designs it, codes it and launches it.'.split(' ');

/* Words light up as you scroll. Idea from Magic UI's Text Reveal (MIT). */
function Word({ progress, i, children }) {
  const at = i / words.length;
  const opacity = useTransform(progress, [at, at + 1 / words.length], [0.18, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{' '}</>;
}

export default function AboutTeaser() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] });
  return (
    <section id="about" className="bg-paper text-dark pb-24 md:pb-36">
      <div className="max_padd_container grid lg:grid-cols-[1.35fr,1fr] gap-x-20 gap-y-8 lg:items-end">
        <h2 ref={ref} className={`${bigTitle} text-balance`}>{reduce ? words.join(' ') : words.map((w, i) => <Word key={i} progress={scrollYProgress} i={i}>{w}</Word>)}</h2>
        <div>
          <p className="text-dark/75 text-base md:text-[19px] leading-normal">I&apos;m Abdul Samad, a full-stack developer and the founder of Tiqra. I work with clients anywhere, and I care about how every screen feels.</p>
          <Button to="/about" tone="dark" className="mt-7">More about me</Button>
        </div>
      </div>
    </section>
  );
}
