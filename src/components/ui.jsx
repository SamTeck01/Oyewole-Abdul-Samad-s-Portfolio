/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';

export const bigTitle = 'font-black uppercase tracking-tighter leading-[0.92] text-[44px] md:text-[80px] xl:text-[104px]';

export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* One button shape for the whole site. tone: lime | dark | lineLight | lineDark */
const tones = {
  lime: 'bg-accent text-dark hover:bg-white',
  dark: 'bg-dark text-white hover:bg-accent hover:text-dark',
  lineLight: 'border-2 border-white/25 text-white hover:border-white',
  lineDark: 'border-2 border-dark/20 text-dark hover:border-dark',
};
export function Button({ to, href, tone = 'lime', children, arrow = true, className = '', ...rest }) {
  const cls = `group/btn inline-flex items-center justify-center gap-3 min-h-[58px] px-8 rounded-full font-black text-base transition-colors duration-300 ${tones[tone]} ${className}`;
  const body = (
    <>
      {children}
      {arrow && <HugeiconsIcon icon={ArrowUpRight01Icon} size={20} strokeWidth={2.8} className="transition-transform duration-300 group-hover/btn:rotate-45" />}
    </>
  );
  return to
    ? <Link to={to} className={cls} {...rest}>{body}</Link>
    : <a href={href} className={cls} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>{body}</a>;
}
