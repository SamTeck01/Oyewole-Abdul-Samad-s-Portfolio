/* eslint-disable react/prop-types */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';

/* The whole card is one real link, so it can be opened in a new tab or shared. */
export default function ProjectCard({ project, heading: Heading = 'h3' }) {
  // The clip loads only when a mouse is over the card, so phones and quick
  // scrolling never download it.
  const [hover, setHover] = useState(false);
  const canPlay = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
      className="group relative"
      onPointerEnter={(e) => { if (project.video && e.pointerType === 'mouse' && canPlay()) setHover(true); }}
      onPointerLeave={() => setHover(false)}
    >
      <div className="relative overflow-hidden rounded-4xl md:rounded-5xl border-[3px] border-dark/5 bg-white shadow-sm group-hover:shadow-xl transition-shadow duration-500 p-3 md:p-4">
        <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-dark/5">
          <img
            src={project.desktop}
            alt={`${project.title} on a computer`}
            loading="lazy"
            decoding="async"
            width="1440"
            height="900"
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
          {hover && (
            <video src={project.video} autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-top" />
          )}
          {project.mobile && !project.video && (
            <img
              src={project.mobile}
              alt=""
              loading="lazy"
              decoding="async"
              width="390"
              height="844"
              className="hidden md:block absolute right-6 -bottom-6 w-[21%] rounded-2xl border-4 border-dark shadow-2xl translate-y-[115%] group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-500 ease-out"
            />
          )}
        </div>
      </div>

      <div className="mt-6 md:mt-8 flex items-start justify-between gap-4">
        <div>
          <Heading className="text-[26px] md:text-3xl font-black text-dark mb-3 uppercase tracking-tighter leading-none">
            <Link to={project.path} className="after:absolute after:inset-0 after:rounded-5xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-4 focus-visible:after:outline-purple">
              {project.title}
            </Link>
          </Heading>
          <p className="text-dark/70 text-base md:text-base leading-snug mb-5 max-w-sm">{project.lead}</p>
          <div className="flex flex-wrap gap-2">
            <span className="px-4 py-1.5 border-2 border-dark/5 rounded-full text-[11px] font-black uppercase text-dark/60 italic tracking-widest">{project.type}</span>
            {project.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="px-4 py-1.5 bg-dark/5 rounded-full text-[11px] font-black uppercase text-dark/60 tracking-widest">{tag}</span>
            ))}
          </div>
        </div>
        <span aria-hidden="true" className="flex-shrink-0 w-14 h-14 md:w-20 md:h-20 rounded-full border-[3px] border-dark/5 flexCenter text-dark transition-all duration-300 group-hover:border-dark group-hover:bg-dark group-hover:text-accent">
          <HugeiconsIcon icon={ArrowUpRight01Icon} size={30} color="currentColor" strokeWidth={3} className="group-hover:rotate-45 transition-transform duration-500" />
        </span>
      </div>
    </motion.article>
  );
}
