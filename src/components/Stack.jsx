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

/* Front end takes the most room because it is most of what I do. */
export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-16 bg-paper text-dark pb-24 md:pb-32">
      <div className="max_padd_container">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 mb-10 md:mb-14">
          <h2 className={bigTitle}>What I code with</h2>
          <a href="https://github.com/SamTeck01" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 py-3 font-bold text-base md:text-[17px] underline underline-offset-[5px] decoration-2 decoration-dark/30 hover:decoration-dark">
            <HugeiconsIcon icon={Github01Icon} size={26} strokeWidth={1.8} />See my GitHub
          </a>
        </div>
        <h3 className="font-black text-[22px] md:text-2xl">Front end</h3>
        <ul className="mt-8 md:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10 md:gap-y-14">
          {stack.front.map(([name, id, color], i) => (
            <li key={name} className="group flex flex-col gap-4 md:gap-5 font-bold text-base md:text-lg">
              <Logo id={id} color={color} delay={(i % 4) * 0.12} className="w-14 h-14 md:w-[92px] md:h-[92px]" />{name}
            </li>
          ))}
        </ul>
        <div className="mt-14 md:mt-20 pt-10 md:pt-12 border-t border-dark/15 grid lg:grid-cols-[2fr,1fr,1fr] gap-x-12 gap-y-12">
          {stack.rest.map(([title, items]) => (
            <div key={title}>
              <h3 className="font-black text-[22px] md:text-2xl">{title}</h3>
              <ul className={`mt-6 grid grid-cols-2 gap-x-6 gap-y-5 ${title === 'Back end' ? '' : 'lg:grid-cols-1'}`}>
                {items.map(([name, id, color], i) => (
                  <li key={name} className="group flex items-center gap-3 md:gap-3.5 font-bold text-base md:text-[17px]">
                    <Logo id={id} color={color} delay={i * 0.06} className="w-8 h-8 md:w-9 md:h-9" />{name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
