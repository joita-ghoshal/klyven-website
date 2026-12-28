import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button.jsx';
import { NAV_LINKS, siteConfig } from '../../data/site.js';
import useLockBodyScroll from '../../hooks/useLockBodyScroll.js';
import cx from '../../utils/cx.js';

/**
 * Full-width navigation sheet shown below the header on tablet and mobile.
 * Kept mounted so it can animate; `inert` removes it from tab order when closed.
 */
export default function MobileMenu({ id, open, onClose }) {
  useLockBodyScroll(open);

  return (
    <div
      id={id}
      className={cx('mobile-menu', open && 'is-open')}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="mobile-menu__backdrop" onClick={onClose} aria-hidden="true" />
      <nav className="mobile-menu__panel" aria-label="Mobile">
        <p className="mobile-menu__label">Menu</p>
        <ul className="mobile-menu__list">
          {NAV_LINKS.map((link, index) => (
            <li key={link.to} className="mobile-menu__item" style={{ '--i': index }}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => cx('mobile-menu__link', isActive && 'is-active')}
                onClick={onClose}
              >
                <span className="mobile-menu__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{link.label}</span>
                <ArrowRight className="mobile-menu__arrow" aria-hidden="true" />
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mobile-menu__footer">
          <Button to="/contact" size="lg" icon={ArrowRight} onClick={onClose} className="mobile-menu__cta">
            Start a Conversation
          </Button>
          <p className="mobile-menu__tagline">{siteConfig.tagline}</p>
        </div>
      </nav>
    </div>
  );
}
