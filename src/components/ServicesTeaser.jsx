import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { bigTitle } from './ui';
import { services } from '../data/services';
import { bySlug } from '../data/projects';

/* Four rows. On a mouse, a real project slides in behind the arrow. */
export default function ServicesTeaser() {
  return (
    <section id="services" className="bg-dark py-24 md:py-28">
      <div className="max_padd_container">
        <h2 className={`${bigTitle} text-white mb-12 md:mb-20`}>What I build</h2>
        <ul className="border-b border-white/15">
          {services.map((s) => (
            <li key={s.id} className="border-t border-white/15">
              <Link to={`/services#${s.id}`} className="group relative flex items-center justify-between gap-6 py-7 md:py-10 text-white">
                <HugeiconsIcon icon={s.icon} size={30} strokeWidth={1.8} className="shrink-0 text-accent" />
                <span className="flex-1 lg:flex-none lg:w-[44%] transition-transform duration-500 ease-out lg:group-hover:translate-x-4">
                  <span className="block font-black tracking-[-0.02em] leading-none text-[32px] md:text-[42px] transition-colors duration-300 group-hover:text-accent">{s.title}</span>
                  <span className="lg:hidden block mt-3 font-inter text-base text-white/70">{s.short}</span>
                </span>
                <span className="hidden lg:block flex-1 font-inter text-xl text-white/70">{s.short}</span>
                <img
                  src={bySlug(s.work[0]).desktop} alt="" loading="lazy" width="1440" height="900"
                  className="hidden lg:block pointer-events-none absolute right-28 top-1/2 z-10 w-[300px] h-auto rounded-2xl opacity-0 -translate-y-1/2 rotate-0 scale-90 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:-rotate-3 group-hover:scale-100"
                />
                <span aria-hidden="true" className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-white/20 flexCenter transition-colors duration-300 group-hover:bg-accent group-hover:border-accent group-hover:text-dark">
                  <HugeiconsIcon icon={ArrowUpRight01Icon} size={26} strokeWidth={2.5} className="transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
