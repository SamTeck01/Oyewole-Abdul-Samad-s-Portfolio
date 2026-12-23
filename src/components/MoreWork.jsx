/* eslint-disable react/prop-types */
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

const others = projects.filter((p) => !p.featured);
const half = Math.ceil(others.length / 2);

function Row({ items, x }) {
  return (
    <motion.ul style={{ x }} className="flex w-max gap-3 md:gap-6">
      {items.map((p) => (
        <li key={p.slug} className="shrink-0 w-[220px] sm:w-[300px] lg:w-[400px]">
          <Link to={p.path} className="group block focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-moss rounded-xl md:rounded-2xl">
            <span className="block overflow-hidden rounded-xl md:rounded-2xl border border-dark/10 bg-dark/5">
              <img src={p.desktop} alt="" loading="lazy" decoding="async" width="1440" height="900" className="block w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transform-none" />
            </span>
            <span className="mt-3 block font-bold text-[15px] md:text-[17px]">{p.title}</span>
          </Link>
        </li>
      ))}
    </motion.ul>
  );
}

/* The rest of the projects. The rows slide against each other as you scroll,
   and can be swiped or scrolled sideways too. */
export default function MoreWork() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const left = useTransform(p, [0, 1], ['2%', '-34%']);
  const right = useTransform(p, [0, 1], ['-34%', '2%']);
  return (
    <section ref={ref} aria-label="More projects" className="bg-paper text-dark pb-24 md:pb-32 flex flex-col gap-7 md:gap-10">
      {[[others.slice(0, half), left], [others.slice(half), right]].map(([items, x], i) => (
        <div key={i} className="overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-3 md:px-6 py-1">
          <Row items={items} x={reduce ? 0 : x} />
        </div>
      ))}
    </section>
  );
}
