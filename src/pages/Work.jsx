import { useSearchParams } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { Github01Icon } from '@hugeicons/core-free-icons';
import ProjectCard from '../components/ProjectCard';
import { projects, categories } from '../data/projects';

export default function Work() {
  const [params, setParams] = useSearchParams();
  const active = categories.includes(params.get('type')) ? params.get('type') : 'All';
  const shown = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <section className="bg-dark pt-36 md:pt-48 pb-16 md:pb-24">
        <div className="max_padd_container">
          <h1 className="text-[52px] md:text-[120px] font-black uppercase tracking-tighter leading-[0.88] text-white">
            All my 🍯work
          </h1>
          <p className="mt-8 max-w-2xl">
            {projects.length} projects for clients, for teams and of my own. Open any of them to see the problem, what I built and how it looks.
          </p>
        </div>
      </section>

      <section className="bg-white text-dark pt-10 md:pt-14 pb-24 md:pb-32">
        <div className="max_padd_container">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 md:gap-3 mb-14 md:mb-20">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active === c}
                onClick={() => setParams(c === 'All' ? {} : { type: c }, { replace: true, preventScrollReset: true })}
                className={`min-h-[44px] px-5 md:px-6 rounded-full font-black text-sm transition-colors ${active === c ? 'bg-dark text-accent' : 'bg-dark/5 text-dark hover:bg-dark/10'}`}
              >
                {c} <span className="opacity-60">{c === 'All' ? projects.length : projects.filter((p) => p.category === c).length}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-24">
            {shown.map((p) => <ProjectCard key={p.slug} project={p} heading="h2" />)}
          </div>
          <div className="mt-20 md:mt-28 text-center">
            <a href="https://github.com/SamTeck01" target="_blank" rel="noreferrer" className="inline-flex items-center gap-4 px-8 md:px-12 py-5 bg-accent text-dark font-black rounded-full hover:bg-dark hover:text-white transition-colors">
              <HugeiconsIcon icon={Github01Icon} size={24} color="currentColor" strokeWidth={2} />
              See more on GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
