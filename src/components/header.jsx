/* eslint-disable react/prop-types */
import { Link, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  WhatsappIcon,
  Menu01Icon,
  Cancel01Icon
} from '@hugeicons/core-free-icons';
import { whatsapp } from '../data/services';

/* A caret and a cursor: an A, the way a developer types it. */
const Mark = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" className={`shrink-0 ${className}`}><path d="M25.5 9h13L60 55H46.5L32 23.500 17.500 55H4Z" /><path d="M25 45h14v10H25z" /></svg>
);

export default function Header() {
  const [menuOpened, setMenuOpened] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll(); // the page can load already scrolled
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { pathname } = useLocation();
  // Home starts light. Other pages start dark and turn light on scroll.
  const light = (pathname === '/' || scrolled) && !menuOpened;
  const contact = ['/services', '/about'].includes(pathname) ? `${pathname}#contact` : '/#contact';

  const toggleMenu = () => setMenuOpened(!menuOpened);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${menuOpened ? 'bg-dark py-3' : scrolled ? 'bg-paper py-3 border-b border-dark/10' : 'bg-transparent py-6'}`}>
      <div className="max_padd_container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 md:gap-2.5 group">
          <Mark className={`w-8 h-8 md:w-9 md:h-9 ${light ? 'text-dark' : 'text-accent'}`} />
          <motion.span
            className={`sr-only min-[350px]:not-sr-only whitespace-nowrap min-[350px]:!whitespace-nowrap text-lg md:text-[22px] font-outfit font-black tracking-[-0.03em] ${light ? 'text-dark' : 'text-white'}`}
            whileHover={{ y: -1 }}
          >
            Abdul Samad
          </motion.span>
        </Link>

        {/* Desktop Navbar */}
        <Navbar containerStyles="hidden md:flex items-center gap-x-10" light={light} />

        {/* Buttons */}
        <div className="flex items-center gap-x-4">
          {/* Phones go straight to WhatsApp; computers go to the contact section. */}
          <a href={whatsapp("Hi Abdul Samad, I'd like to talk about a project.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className={`md:hidden inline-flex items-center gap-2 h-11 px-3 min-[360px]:px-4 rounded-full font-black text-sm ${light ? 'bg-dark text-white' : 'bg-accent text-dark'}`}>
            <HugeiconsIcon icon={WhatsappIcon} size={20} color="currentColor" strokeWidth={2.4} /> Chat
          </a>
          <Link to={contact} className={`hidden md:inline-flex items-center h-12 px-6 rounded-full font-black text-base transition-colors duration-300 ${light ? 'bg-dark text-white hover:bg-accent hover:text-dark' : 'bg-accent text-dark hover:bg-white'}`}>
            Start a project
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden p-2 ${light ? 'text-dark' : 'text-white'}`}
            onClick={toggleMenu}
            aria-label={menuOpened ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpened}
          >
            {menuOpened ? (
              <HugeiconsIcon icon={Cancel01Icon} size={32} color="currentColor" strokeWidth={2} />
            ) : (
              <HugeiconsIcon icon={Menu01Icon} size={32} color="currentColor" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {menuOpened && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-full right-4 left-4 mt-2 bg-dark border border-white/15 p-8 md:hidden shadow-2xl rounded-3xl z-50 backdrop-blur-xl"
          >
            <Navbar
              containerStyles="flex flex-col gap-y-5"
              linkStyles="text-[32px] !font-black tracking-[-0.02em] leading-none"
              onClick={() => setMenuOpened(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
