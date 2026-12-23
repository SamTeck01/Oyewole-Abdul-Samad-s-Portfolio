import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { bigTitle } from './ui';
import { services } from '../data/services';

/* The light that follows the mouse is adapted from Magic UI's Magic Card (MIT). */
const track = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
};

export default function ServicesTeaser() {
  return (
    <section id="services" className="bg-dark rounded-3xl md:rounded-[36px] py-20 md:py-28">
      <div className="max_padd_container">
        <h2 className={`${bigTitle} text-white mb-10 md:mb-14`}>What I build</h2>
        <ul className="grid md:grid-cols-2 border-t border-white/15">
          {services.map((s) => (
            <li key={s.id} className="border-b border-white/15 md:odd:border-r md:even:[&>a]:pl-12">
              <Link to={`/services#${s.id}`} onPointerMove={track} className="group relative flex flex-col h-full overflow-hidden py-10 md:py-14 md:pr-12 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent">
                <span aria-hidden="true" className="absolute inset-0 opacity-0 transition-opacity duration-500 md:group-hover:opacity-100 bg-[radial-gradient(420px_circle_at_var(--x,50%)_var(--y,50%),rgba(205,215,78,0.13),transparent)]" />
                <HugeiconsIcon icon={s.icon} size={120} strokeWidth={1} className="relative w-[88px] h-[88px] md:w-[120px] md:h-[120px] -ml-1.5 text-accent transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transform-none" />
                <h3 className="relative mt-8 md:mt-10 font-black text-white text-[26px] md:text-[32px] leading-tight">{s.title}</h3>
                <p className="relative mt-3 max-w-[40ch] text-white/75 text-base md:text-[19px] leading-normal">{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
