import { projects, bySlug } from './projects';

export const SITE = 'https://abdul-samads-portfolio.vercel.app';
const home = {
  title: 'Abdul Samad Oyewole | Full-Stack Developer, React and Next.js',
  description: 'Full-stack developer, front end first. Websites, web apps and mobile apps in React, Next.js, TypeScript, React Native and Flutter. See 20+ projects and get a free quote.',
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
  if (path === '/services') return {
    title: 'Services | Abdul Samad Oyewole', path, image: '/og-image.jpg',
    description: 'Business websites, online stores, web apps and AI products, designed and built by Abdul Samad Oyewole. How it works, what is included and common questions.',
  };
  if (path === '/about') return {
    title: 'About | Abdul Samad Oyewole', path, image: '/og-image.jpg',
    description: 'Abdul Samad Oyewole is a full-stack developer and the founder of Tiqra. Experience, tools and CV.',
  };
  const p = path.startsWith('/work/') && bySlug(path.slice(6));
  if (p) return { title: `${p.title} case study | Abdul Samad Oyewole`, description: p.lead, path, image: `/og/${p.slug}.jpg` };
  return { title: 'Page not found | Abdul Samad Oyewole', description: home.description, path: null, image: '/og-image.jpg' };
}

export const routes = ['/', '/work', '/services', '/about', ...projects.map((p) => p.path)];
