import { Link } from 'react-router-dom';
import { ArrowRight, LifeBuoy, Mail, MapPin, Phone } from 'lucide-react';
import Eyebrow from '../common/Eyebrow.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import { CONTACT_INFO, CONTACT_QUICK_LINKS } from '../../data/site.js';
import { HOME_SECTIONS } from '../../data/home.js';
import './ContactPreview.css';

const CONTACT_ROWS = [
  { id: 'address', label: 'Address', icon: MapPin, value: CONTACT_INFO.address },
  { id: 'mobile', label: 'Mobile', icon: Phone, value: CONTACT_INFO.mobile },
  { id: 'email', label: 'Email', icon: Mail, value: CONTACT_INFO.email },
];

export default function ContactPreview() {
  const { contact } = HOME_SECTIONS;

  return (
    <section className="contact-preview section" aria-labelledby="contact-preview-title">
      <div className="container">
        <Reveal className="contact-preview__panel">
          <span className="contact-preview__glow" aria-hidden="true" />

          <div className="contact-preview__copy">
            <Eyebrow>{contact.eyebrow}</Eyebrow>
            <h2 id="contact-preview-title" className="contact-preview__title">
              {contact.title}
            </h2>
            <p className="contact-preview__text">{contact.text}</p>
            <div className="contact-preview__actions">
              <Button to="/contact" icon={ArrowRight}>
                Start an Enquiry
              </Button>
              <Button
                to="/support"
                variant="secondary"
                icon={LifeBuoy}
                iconPosition="left"
              >
                Visit Support
              </Button>
            </div>
            <div className="contact-preview__links">
              {CONTACT_QUICK_LINKS.map((link) => (
                <Link key={link.to} to={link.to} className="contact-preview__link">
                  {link.label}
                  <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="contact-preview__card">
            <p className="mini-label">Contact Details</p>
            <ul className="contact-preview__rows">
              {CONTACT_ROWS.map((row) => {
                const Icon = row.icon;
                return (
                  <li key={row.id} className="contact-preview__row">
                    <span className="contact-preview__row-icon" aria-hidden="true">
                      <Icon strokeWidth={1.9} />
                    </span>
                    <span className="contact-preview__row-text">
                      <span className="contact-preview__row-label">{row.label}</span>
                      <span
                        className={
                          row.value
                            ? 'contact-preview__row-value'
                            : 'contact-preview__row-value is-pending'
                        }
                      >
                        {row.value ?? CONTACT_INFO.pendingLabel}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="contact-preview__pending-note">
              Official contact details will be published here as soon as they are announced.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
