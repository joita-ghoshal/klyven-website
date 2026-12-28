import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Logo from '../common/Logo.jsx';
import Button from '../common/Button.jsx';
import MobileMenu from './MobileMenu.jsx';
import { NAV_LINKS } from '../../data/site.js';
import useScrolled from '../../hooks/useScrolled.js';
import cx from '../../utils/cx.js';
import './Header.css';

export default function Header() {
  const { pathname } = useLocation();
  // The menu remembers which route it was opened on, so any route change
  // (including browser back/forward) closes it without an extra effect.
  const [menu, setMenu] = useState({ open: false, path: pathname });
  const menuOpen = menu.open && menu.path === pathname;
  const setMenuOpen = (open) => setMenu({ open, path: pathname });

  const scrolled = useScrolled(10);
  const toggleRef = useRef(null);

  // Escape closes the menu and returns focus to the toggle button.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenu((previous) => ({ ...previous, open: false }));
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={cx('site-header', scrolled && 'is-scrolled', menuOpen && 'is-menu-open')}>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" onClick={() => setMenuOpen(false)}>
          <Logo variant="full" />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => cx('site-nav__link', isActive && 'is-active')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Button
            to="/contact"
            size="sm"
            icon={ArrowUpRight}
            className="site-header__cta"
          >
            Get in Touch
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="site-header__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <MobileMenu id="mobile-menu" open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
