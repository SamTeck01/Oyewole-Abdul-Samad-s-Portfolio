import ProjectCard from './ProjectCard';
import { Button, bigTitle } from './ui';
import { featured, projects } from '../data/projects';

export default function FeaturedWork() {
  return (
    <section id="projects" className="bg-paper text-dark pt-20 md:pt-28 pb-24 md:pb-32 rounded-t-4xl md:rounded-t-5xl">
      <div className="max_padd_container">
        <div className="flex flex-wrap items-end justify-between gap-8 mb-12 md:mb-16">
          <h2 className={bigTitle}>Work I&apos;m proud of</h2>
          <Button to="/work" tone="dark">See all {projects.length}</Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-12 md:gap-y-16">
          {featured.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </div>
    </section>
  );
}
