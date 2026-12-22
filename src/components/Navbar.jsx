import { Link } from 'react-router-dom';

// eslint-disable-next-line react/prop-types
export default function Navbar({ containerStyles, onClick }) {
  const navLinks = [
    { title: 'Home', to: '/#home' },
    { title: 'Services', to: '/#services' },
    { title: 'Work', to: '/work' },
    { title: 'About me', to: '/#about' },
    { title: 'Experience', to: '/#experience' },
    { title: 'FAQ', to: '/#faq' },
  ];

  return (
    <nav className={`${containerStyles}`}>
      {navLinks.map((link, index) => (
        <Link
          key={index}
          to={link.to}
          onClick={onClick}
          className="text-white/60 hover:text-white transition-colors font-inter text-sm font-medium relative group"
        >
          {link.title}
        </Link>
      ))}
    </nav>
  );
}
