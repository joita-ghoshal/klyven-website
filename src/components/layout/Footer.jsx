import { Link, NavLink } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '../common/Logo.jsx';
import { BRAND_ICONS } from '../common/BrandIcons.jsx';
import {
  CONTACT_INFO,
  FOOTER_OTHER_LINKS,
  FOOTER_QUICK_LINKS,
  SOCIAL_LINKS,
  siteConfig,
} from '../../data/site.js';
import cx from '../../utils/cx.js';
import './Footer.css';

const CONTACT_ROWS = [
  { id: 'address', label: 'Address', icon: MapPin, value: CONTACT_INFO.address },
  { id: 'mobile', label: 'Mobile', icon: Phone, value: CONTACT_INFO.mobile },
  { id: 'email', label: 'Email', icon: Mail, value: CONTACT_INFO.email },
];

function FooterLink({ to, children }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) => cx('site-footer__link', isActive && 'is-active')}
    >
      {children}
    </NavLink>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="visually-hidden">
        KLYVEN — company information and links
      </h2>
      <div className="container">
        <div className="site-footer__top">
          {/* Company identity */}
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo">
              <Logo variant="full" />
            </Link>
            <p className="site-footer__tagline">{siteConfig.tagline}</p>
            <p className="site-footer__statement">{siteConfig.footerStatement}</p>

            <p className="site-footer__heading site-footer__heading--connect">Connect With Us</p>
            <ul className="site-footer__socials" aria-label="Social channels">
              {SOCIAL_LINKS.map((social) => {
                const Icon = BRAND_ICONS[social.id];
                if (!social.href) {
                  return (
                    <li key={social.id}>
                      <span
                        className="site-footer__social is-pending"
                        title={`${social.label} — official link coming soon`}
                      >
                        <Icon aria-hidden="true" />
                        <span className="visually-hidden">
                          {social.label} — official link coming soon
                        </span>
                      </span>
                    </li>
                  );
                }
                return (
                  <li key={social.id}>
                    <a
                      className="site-footer__social"
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`KLYVEN on ${social.label}`}
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick links */}
          <nav className="site-footer__col" aria-label="Quick links">
            <h3 className="site-footer__heading">Quick Links</h3>
            <ul className="site-footer__list">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <FooterLink to={link.to}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact details — official values are pending from the client */}
          <div className="site-footer__col">
            <h3 className="site-footer__heading">Contact Details</h3>
            <ul className="site-footer__contact">
              {CONTACT_ROWS.map((row) => {
                const Icon = row.icon;
                return (
                  <li key={row.id} className="site-footer__contact-row">
                    <span className="site-footer__contact-icon" aria-hidden="true">
                      <Icon strokeWidth={1.9} />
                    </span>
                    <span className="site-footer__contact-text">
                      <span className="site-footer__contact-label">{row.label}</span>
                      {row.value ? (
                        <span className="site-footer__contact-value">{row.value}</span>
                      ) : (
                        <span className="site-footer__contact-value is-pending">
                          {CONTACT_INFO.pendingLabel}
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Other links */}
          <nav className="site-footer__col" aria-label="Other links">
            <h3 className="site-footer__heading">Other Links</h3>
            <ul className="site-footer__list">
              {FOOTER_OTHER_LINKS.map((link) => (
                <li key={link.to}>
                  <FooterLink to={link.to}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p>{siteConfig.copyright}</p>
          <p>{siteConfig.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
