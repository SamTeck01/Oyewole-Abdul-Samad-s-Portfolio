/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import ProjectCard from './ProjectCard';
import MotionClip from './MotionClip';
import { Button, bigTitle } from './ui';
import { featured, projects } from '../data/projects';

/* Colours are taken from each product. */
const looks = {
  labbridge: { bg: '#0D1F1B', light: true },
  excel: { bg: '#FBD9BC' },
  edukate: { bg: '#CBE3EC' },
};

function Panel({ p, i }) {
  const { bg, light } = looks[p.slug] || { bg: '#EDEDED' };
  return (
    <article
      style={{ backgroundColor: bg, '--top': `${88 + i * 18}px` }}
      className={`group relative lg:sticky lg:top-[var(--top)] flex flex-col overflow-hidden rounded-4xl lg:rounded-5xl lg:h-[calc(100vh-150px)] lg:min-h-[560px] lg:max-h-[820px] ${light ? 'text-white' : 'text-dark'}`}
    >
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 px-6 pt-8 pb-7 md:px-12 md:pt-12 md:pb-10">
        <h3 className="font-black uppercase tracking-[-0.055em] leading-[0.86] text-[48px] md:text-[72px] xl:text-[96px] lg:whitespace-nowrap">
          <Link to={p.path} className="after:absolute after:inset-0 after:rounded-5xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-4 focus-visible:after:-outline-offset-4 focus-visible:after:outline-purple">{p.title}</Link>
        </h3>
        <p className={`max-w-xl xl:max-w-sm text-lg md:text-xl leading-snug ${light ? 'text-white/80' : 'text-dark/80'}`}>{p.lead}</p>
      </div>
      <div className="relative flex-1 min-h-0 mx-4 md:mx-12 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto rounded-t-2xl md:rounded-t-4xl overflow-hidden shadow-[0_-10px_80px_rgba(0,0,0,0.22)]">
        {p.video ? (
          <MotionClip src={p.video} poster={p.desktop} label={`${p.title} in motion`} fill />
        ) : (
          <img src={p.desktop} alt={`${p.title} on a computer`} loading="lazy" decoding="async" width="1440" height="900" className="absolute inset-0 w-full h-full object-cover object-top" />
        )}
      </div>
    </article>
  );
}

export default function FeaturedWork() {
  const lead = featured.slice(0, 3);
  const rest = featured.slice(3);
  return (
    <section id="projects" className="bg-white text-dark pt-20 md:pt-32 pb-24 md:pb-36 rounded-t-4xl md:rounded-t-5xl">
      <div className="max_padd_container">
        <h2 className={`${bigTitle} mb-12 md:mb-20`}>Work I&apos;m <br />proud of 🍯</h2>
        <div className="space-y-6 lg:space-y-10">
          {lead.map((p, i) => <Panel key={p.slug} p={p} i={i} />)}
        </div>
        <div className="mt-16 md:mt-28 grid md:grid-cols-6 gap-x-8 gap-y-14 md:gap-y-20">
          {rest.map((p, i) => (
            <div key={p.slug} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
              <ProjectCard project={p} compact />
            </div>
          ))}
        </div>
        <div className="mt-16 md:mt-24"><Button to="/work" tone="dark">See all {projects.length} projects</Button></div>
      </div>
    </section>
  );
}
