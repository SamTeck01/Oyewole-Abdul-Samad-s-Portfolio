import { Link, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  SentIcon,
  WhatsappIcon,
  Menu01Icon,
  Cancel01Icon
} from '@hugeicons/core-free-icons';
import { whatsapp } from '../data/services';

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
  // The home hero is light, so the bar uses dark text until you scroll.
  const light = pathname === '/' && !scrolled && !menuOpened;
  const contact = ['/services', '/about'].includes(pathname) ? `${pathname}#contact` : '/#contact';

  const toggleMenu = () => setMenuOpened(!menuOpened);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark py-3' : menuOpened ? 'bg-dark py-6' : 'bg-transparent py-6'}`}>
      <div className="max_padd_container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 group">
          <motion.span
            className={`block text-[14px] min-[360px]:text-[16px] md:text-[22px] font-black tracking-wide ${light ? 'text-dark' : 'text-white'}`}
            whileHover={{ y: -1 }}
          >
            ABDULSAMAD<span className={light ? 'text-moss' : 'text-accent'}>.</span>
          </motion.span>
        </Link>

        {/* Desktop Navbar */}
        <Navbar containerStyles="hidden md:flex items-center gap-x-10" light={light} />

        {/* Buttons */}
        <div className="flex items-center gap-x-4">
          {/* Phones go straight to WhatsApp; computers go to the contact section. */}
          <a href={whatsapp("Hi Abdul Samad, I'd like to talk about a project.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="md:hidden inline-flex items-center gap-2 h-11 px-4 rounded-full bg-accent text-dark font-black text-sm">
            <HugeiconsIcon icon={WhatsappIcon} size={20} color="currentColor" strokeWidth={2.4} /> Chat
          </a>
          <Link to={contact} className="group hidden md:inline-flex items-center gap-3 h-[52px] pl-2 pr-6 rounded-full bg-accent text-dark font-black text-base hover:bg-white transition-colors duration-300">
            <span className="w-9 h-9 rounded-full bg-dark flexCenter transition-transform group-hover:rotate-12">
              <HugeiconsIcon icon={SentIcon} size={18} color="#CDD74E" strokeWidth={2.5} />
            </span>
            Say hello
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
