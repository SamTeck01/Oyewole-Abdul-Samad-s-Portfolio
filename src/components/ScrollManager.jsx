import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { metaFor } from '../data/meta';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const STORE = 'scroll-positions';
const read = () => {
  try { return JSON.parse(sessionStorage.getItem(STORE)) || {}; } catch { return {}; }
};

/* New page: start at the top. Hash link: go to that section. Back, forward or
   reload: return to where the visitor was. Also keeps the tab title right. */
export default function ScrollManager() {
  const location = useLocation();
  const type = useNavigationType();
  const positions = useRef(null);
  const current = useRef('');
  const lastPath = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    const onScroll = () => { positions.current[current.current] = window.scrollY; };
    const save = () => {
      try { sessionStorage.setItem(STORE, JSON.stringify(positions.current)); } catch { /* storage blocked */ }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', save);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', save);
    };
  }, []);

  useIsoLayoutEffect(() => {
    positions.current ??= read();
    current.current = location.key + location.pathname;
    document.title = metaFor(location.pathname).title;

    const samePage = lastPath.current === location.pathname;
    lastPath.current = location.pathname;
    // A freshly opened link has no history entry of its own, so an old saved
    // position must not win over it. Reload and back still restore.
    const fresh = first.current && performance.getEntriesByType('navigation')[0]?.type === 'navigate';
    first.current = false;
    const saved = fresh ? undefined : positions.current[current.current];
    if (type === 'POP' && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' });
      return;
    }
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: samePage ? 'smooth' : 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location, type]);

  return null;
}
