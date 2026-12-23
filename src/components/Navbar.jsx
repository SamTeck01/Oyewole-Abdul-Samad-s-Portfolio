/* eslint-disable react/prop-types */
import { NavLink } from 'react-router-dom';

const links = [['Work', '/work'], ['Services', '/services'], ['About', '/about']];

export default function Navbar({ containerStyles, linkStyles = 'text-base', light = false, onClick }) {
  return (
    <nav aria-label="Main" className={containerStyles}>
      {links.map(([title, to]) => (
        <NavLink key={to} to={to} onClick={onClick} className={({ isActive }) => `font-bold transition-colors ${linkStyles} ${isActive ? (light ? 'text-moss' : 'text-accent') : light ? 'text-dark hover:text-moss' : 'text-white/75 hover:text-white'}`}>
          {title}
        </NavLink>
      ))}
    </nav>
  );
}
