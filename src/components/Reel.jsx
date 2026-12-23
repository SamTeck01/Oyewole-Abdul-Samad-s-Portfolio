import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import MotionClip from './MotionClip';

const found = import.meta.glob('../assets/motion/showreel.{mp4,webp}', { eager: true, import: 'default', query: '?url' });
const src = found['../assets/motion/showreel.mp4'];
const poster = found['../assets/motion/showreel.webp'];

/* The showreel grows to full width as you scroll into it. */
export default function Reel() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.12'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  if (!src) return null;
  return (
    <section ref={ref} aria-label="Showreel" className="bg-dark pt-10 md:pt-16 pb-10 md:pb-16 px-3 md:px-6">
      <motion.div style={still ? undefined : { scale }} className="origin-top rounded-3xl md:rounded-5xl overflow-hidden max-w-[1280px] mx-auto">
        <MotionClip src={src} poster={poster} ratio="aspect-video" label="Showreel of recent projects" />
      </motion.div>
    </section>
  );
}
