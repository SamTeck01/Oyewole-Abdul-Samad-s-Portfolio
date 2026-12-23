import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Button } from './ui';
import HeroFilm from './HeroFilm';
import Role from './Role';

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // The film leans back, then stands up as you scroll to it.
  const p = useSpring(useTransform(scrollY, [0, 420], [0, 1]), { stiffness: 140, damping: 28 });
  const rotateX = useTransform(p, [0, 1], [13, 0]);
  const scale = useTransform(p, [0, 1], [0.9, 1]);

  return (
    <section id="home" className="bg-paper text-dark pt-28 md:pt-40 pb-24 md:pb-32">
      <div className="px-5 text-center">
        <h1 className="mx-auto font-black !tracking-[-0.045em] leading-[1.06] text-[clamp(20px,7.7vw,44px)] md:text-[56px] xl:text-[68px] whitespace-nowrap">
          <span className="block overflow-hidden pb-[.12em] -mb-[.12em]"><span className="line-up block">I&apos;m Abdul Samad,</span></span>
          <span className="block overflow-hidden pb-[.16em] -mb-[.16em]"><span className="line-up block [animation-delay:.09s]">a <Role /> developer.</span></span>
        </h1>
        <p className="rise [animation-delay:.25s] mx-auto mt-5 md:mt-7 max-w-[46ch] text-dark/75 text-base md:text-[19px] leading-normal text-pretty">
          I write React, Next.js and TypeScript most days, and I care how every screen feels in your hand.
        </p>
        <div className="rise [animation-delay:.33s] mt-7 md:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          <Button to="/work" tone="dark" className="!px-4 min-[360px]:!px-5 sm:!px-8 !gap-2 sm:!gap-3 max-[359px]:!text-sm">See my work</Button>
          <Button to="/#contact" tone="lineDark" arrow={false} className="!px-4 min-[360px]:!px-5 sm:!px-8 max-[359px]:!text-sm">Start a project</Button>
        </div>
      </div>
      <div className="rise [animation-delay:.42s] mx-auto max-w-[1760px] mt-10 md:mt-14 px-3 md:px-6 [perspective:2000px]">
        <motion.div style={reduce ? undefined : { rotateX, scale, transformOrigin: '50% 0%' }}>
          <HeroFilm />
        </motion.div>
      </div>
    </section>
  );
}
