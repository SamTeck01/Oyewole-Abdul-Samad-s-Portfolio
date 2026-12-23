import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import WorkTile from './WorkTile';
import { bigTitle } from './ui';
import { featured, projects } from '../data/projects';

/* A label that rides beside the mouse over the projects. */
function useCursorLabel() {
  const [on, setOn] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 420, damping: 34 };
  const pos = useRef({ x, y });
  const move = (e) => {
    const over = e.pointerType === 'mouse' && !!e.target.closest('article');
    if (over !== on) setOn(over);
    pos.current.x.set(e.clientX + 18);
    pos.current.y.set(e.clientY + 18);
  };
  return { on, x: useSpring(x, spring), y: useSpring(y, spring), handlers: { onPointerMove: move, onPointerLeave: () => setOn(false) } };
}

export default function FeaturedWork() {
  const label = useCursorLabel();
  return (
    <section id="projects" className="bg-paper text-dark pb-20 md:pb-28">
      <div className="max_padd_container">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 mb-9 md:mb-12">
          <h2 className={bigTitle}>Selected work</h2>
          <Link to="/work" className="py-3 font-bold text-base md:text-[17px] underline underline-offset-[5px] decoration-2 decoration-dark/30 hover:decoration-dark">See all {projects.length} projects</Link>
        </div>
        <div {...label.handlers} className="grid md:grid-cols-12 gap-x-6 gap-y-12 md:gap-y-16">
          {featured.map((p, i) => <WorkTile key={p.slug} project={p} wide={[0, 3].includes(i % 4)} />)}
        </div>
      </div>
      <AnimatePresence>
        {label.on && (
          <motion.span aria-hidden="true" style={{ x: label.x, y: label.y }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.2 }} className="fixed left-0 top-0 z-40 pointer-events-none origin-top-left rounded-full bg-accent text-dark font-bold text-[15px] px-5 py-3">
            Open case study
          </motion.span>
        )}
      </AnimatePresence>
    </section>
  );
}
