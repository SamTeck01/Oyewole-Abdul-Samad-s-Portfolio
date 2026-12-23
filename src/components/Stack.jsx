/* eslint-disable react/prop-types */
import { HugeiconsIcon } from '@hugeicons/react';
import { Github01Icon } from '@hugeicons/core-free-icons';
import { bigTitle } from './ui';
import { useSeen } from './motion';
import { logos } from '../data/logos';
import { stack } from '../data/stack';

function Logo({ id, color, delay = 0, className }) {
  const [ref, seen] = useSeen('0px 0px -8% 0px');
  return (
    <svg ref={ref} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ '--d': `${delay}s`, '--c': color }} className={`ink ${seen ? 'is-seen' : ''} shrink-0 overflow-visible transition-[color,transform] duration-300 group-hover:text-[var(--c)] group-hover:-translate-y-1.5 motion-reduce:transform-none ${className}`}><path pathLength="1" d={logos[id]} /></svg>
  );
}

const main = ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'PostgreSQL', 'Supabase', 'React Native', 'Flutter', 'Figma'];
const tools = [...stack.front, ...stack.rest.flatMap(([, items]) => items)].filter(([name]) => main.includes(name));

/* One quiet strip. The full list is on About. */
export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-16 bg-paper text-dark pb-24 md:pb-32">
      <div className="max_padd_container">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 mb-9 md:mb-12">
          <h2 className={bigTitle}>What I build with</h2>
          <a href="https://github.com/SamTeck01" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 py-3 font-bold text-base md:text-[17px] underline underline-offset-[5px] decoration-2 decoration-dark/30 hover:decoration-dark">
            <HugeiconsIcon icon={Github01Icon} size={26} strokeWidth={1.8} />See my GitHub
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-5 md:gap-x-11 md:gap-y-8">
          {tools.map(([name, id, color], i) => (
            <li key={name} className="group flex items-center gap-2.5 md:gap-3.5 font-bold text-base md:text-xl">
              <Logo id={id} color={color} delay={(i % 7) * 0.06} className="w-7 h-7 md:w-10 md:h-10" />{name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
