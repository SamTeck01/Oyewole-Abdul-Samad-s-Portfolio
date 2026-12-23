// Writes static HTML for every route, plus 404.html, sitemap.xml and the work
// list in llms.txt (runs after both `vite build` and `vite build --ssr`).
// Fails the build loudly rather than shipping an empty page.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { render, metaFor, routes, projects, SITE } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

const template = await readFile(resolve(root, 'dist/index.html'), 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error('prerender: #root placeholder not found in dist/index.html');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, (_, a, b) => a + value + b);
};
// Scroll animations render as invisible on the server. Show that content in the
// static page, so nothing is blank before (or without) JavaScript.
const visible = (html) => html.replace(/ style="([^"]*)"/g, (all, css) => {
  if (!/(^|;)opacity:0(;|$)/.test(css)) return all;
  const rest = css.split(';').filter((d) => d && !/^(opacity|transform):/.test(d)).join(';');
  return rest ? ` style="${rest}"` : '';
});

function page(url) {
  const app = visible(render(url));
  const m = metaFor(url);
  const title = esc(m.title), desc = esc(m.description);
  let html = template.replace(marker, () => `<div id="root">${app}</div>`);
  html = swap(html, /(<title>)[^<]*(<\/title>)/, title);
  for (const key of ['name="description"', 'property="og:description"', 'name="twitter:description"']) html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), desc);
  for (const key of ['property="og:title"', 'name="twitter:title"']) html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), title);
  for (const key of ['property="og:image"', 'name="twitter:image"']) html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), SITE + m.image);
  html = swap(html, /(<meta property="og:image:alt" content=")[^"]*(")/, title);
  if (m.path) {
    html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, SITE + m.path);
    html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, SITE + m.path);
  } else {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '\n  <meta name="robots" content="noindex" />');
  }
  return { html, size: app.length };
}

for (const url of routes) {
  const { html, size } = page(url);
  if (size < 5000 || html.includes('Page not found')) throw new Error(`prerender: ${url} did not render (${size} chars)`);
  const dir = resolve(root, 'dist', `.${url}`);
  await mkdir(dir, { recursive: true });
  await writeFile(resolve(dir, 'index.html'), html);
}
await writeFile(resolve(root, 'dist/404.html'), page('/404').html);

const urls = routes.map((r) => `  <url>\n    <loc>${SITE}${r}</loc>\n  </url>`).join('\n');
await writeFile(resolve(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

const llms = resolve(root, 'dist/llms.txt');
const work = projects.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.lead}${p.link ? ` Live: ${p.link}` : ''}`).join('\n');
await writeFile(llms, (await readFile(llms, 'utf8')).replace('<!-- work -->', () => work));

await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerender: wrote ${routes.length} pages, 404.html, sitemap.xml and llms.txt`);
