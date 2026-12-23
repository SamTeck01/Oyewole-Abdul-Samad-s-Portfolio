import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { calm } from './motion';

const roles = ['full-stack', 'front-end', 'React', 'mobile app'];
const TURNS = roles.length * 2;
const ease = [0.16, 1, 0.3, 1];

/* The word rolls through what I do, then rests on the first one. */
export default function Role() {
  const [n, setN] = useState(0);
  const [widths, setWidths] = useState([]);
  const ruler = useRef(null);

  useEffect(() => {
    const measure = () => { if (ruler.current) setWidths([...ruler.current.children].map((c) => c.getBoundingClientRect().width)); };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(ruler.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (n >= TURNS || calm()) return undefined;
    const t = setTimeout(() => setN(n + 1), n ? 1500 : 2200);
    return () => clearTimeout(t);
  }, [n]);

  const i = n % roles.length;
  return (
    <span className="relative inline-block align-bottom">
      <span className="sr-only">full-stack</span>
      <span ref={ruler} aria-hidden="true" className="invisible absolute left-0 top-0 whitespace-nowrap">
        {roles.map((r) => <span key={r} className="inline-block">{r}</span>)}
      </span>
      <motion.span aria-hidden="true" initial={false} animate={{ width: widths[i] ?? 'auto' }} transition={{ duration: 0.6, ease }} className="relative inline-block h-[1.22em] -mb-[.17em] overflow-hidden whitespace-nowrap align-bottom">
        <AnimatePresence initial={false}>
          <motion.span key={n} initial={{ y: '105%' }} animate={{ y: 0 }} exit={{ y: '-105%' }} transition={{ duration: 0.6, ease }} className={`left-0 top-0 inline-block text-moss ${widths.length ? 'absolute' : ''}`}>{roles[i]}</motion.span>
        </AnimatePresence>
      </motion.span>
    </span>
  );
}
