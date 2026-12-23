/* eslint-disable react/prop-types */
import { createElement } from 'react';
import { useSeen } from './motion';

/* A HugeIcon that draws itself when it comes into view, and again on hover
   of the nearest `group`. */
export default function DrawIcon({ icon, stroke = 1, className = '' }) {
  const [ref, seen] = useSeen();
  return (
    <svg ref={ref} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`draw ${seen ? 'is-seen' : ''} ${className}`}>
      {icon.map(([tag, { key, ...a }], i) => createElement(tag, { ...a, key: key ?? i, strokeWidth: stroke, pathLength: 1, style: { '--i': i } }))}
    </svg>
  );
}
