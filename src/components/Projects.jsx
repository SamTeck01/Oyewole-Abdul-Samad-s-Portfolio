import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import ProjectCard from './ProjectCard';
import { featured, projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-white text-dark">
      <div className="max_padd_container">
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-[40px] md:text-[64px] font-black uppercase tracking-tighter leading-[0.95]">
            HERE&apos;S A GLIMPSE OF <br /> SOME EXCITING 🍯PROJECTS <br /> I&apos;VE DONE
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-24">
          {featured.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>

        <div className="mt-20 md:mt-28 text-center">
          <Link to="/work" className="inline-flex items-center gap-4 md:gap-6 px-8 md:px-14 py-5 md:py-7 bg-accent text-dark font-black rounded-full hover:bg-dark hover:text-white transition-all duration-300 group shadow-xl">
            See all {projects.length} projects
            <span className="w-12 h-12 rounded-full bg-dark/10 flexCenter group-hover:bg-accent group-hover:text-dark transition-all">
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={24} color="currentColor" strokeWidth={2.5} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
