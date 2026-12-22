import { projects, bySlug } from './projects';

export const SITE = 'https://abdul-samads-portfolio.vercel.app';
const home = {
  title: 'Abdul Samad Oyewole | Web Developer for Websites, Stores & Web Apps',
  description: 'Full-stack developer in Nigeria building fast business websites, e-commerce stores, dashboards and AI tools with React and Next.js. See 20+ projects and get a free quote.',
};

/* One source for page titles: used by the prerender (static HTML) and by the
   browser when moving between pages. */
export function metaFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { ...home, path: '/', image: '/og-image.jpg' };
  if (path === '/work') return {
    title: 'Work | Abdul Samad Oyewole', path, image: '/og-image.jpg',
    description: `${projects.length} projects by Abdul Samad Oyewole: web apps, stores, business websites, AI tools and 3D, each with its own case study.`,
  };
  const p = path.startsWith('/work/') && bySlug(path.slice(6));
  if (p) return { title: `${p.title} case study | Abdul Samad Oyewole`, description: p.lead, path, image: `/og/${p.slug}.jpg` };
  return { title: 'Page not found | Abdul Samad Oyewole', description: home.description, path: null, image: '/og-image.jpg' };
}

export const routes = ['/', '/work', ...projects.map((p) => p.path)];
