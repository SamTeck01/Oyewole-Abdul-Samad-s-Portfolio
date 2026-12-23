import { Link } from 'react-router-dom';
import WorkTile from './WorkTile';
import { bigTitle } from './ui';
import { featured, projects } from '../data/projects';

export default function FeaturedWork() {
  return (
    <section id="projects" className="bg-paper text-dark pt-24 md:pt-32 pb-24 md:pb-32">
      <div className="max_padd_container">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 mb-9 md:mb-12">
          <h2 className={bigTitle}>Selected work</h2>
          <Link to="/work" className="py-3 font-bold text-base md:text-[17px] underline underline-offset-[5px] decoration-2 decoration-dark/30 hover:decoration-dark">See all {projects.length} projects</Link>
        </div>
        <div className="grid md:grid-cols-12 gap-x-6 gap-y-12 md:gap-y-16">
          {featured.map((p, i) => <WorkTile key={p.slug} project={p} wide={[0, 3].includes(i % 4)} />)}
        </div>
      </div>
    </section>
  );
}
