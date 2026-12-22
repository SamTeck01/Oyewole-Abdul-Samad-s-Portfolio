import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppShell } from './App.jsx';

export { metaFor, routes, SITE } from './data/meta';
export { projects } from './data/projects';

/* Build-time only: renders a page to static HTML so crawlers, link previews
   and visitors without JavaScript still get the full content. The browser then
   mounts the live app over it (see main.jsx). */
export function render(url = '/') {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </StrictMode>,
  );
}
