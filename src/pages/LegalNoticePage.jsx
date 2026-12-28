import { Link } from 'react-router-dom';
import { ArrowRight, FileText, LifeBuoy, ShieldCheck } from 'lucide-react';
import PageHero from '../components/common/PageHero.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Button from '../components/common/Button.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { FOOTER_OTHER_LINKS, LEGAL_PAGES } from '../data/site.js';
import './LegalNoticePage.css';

const ICONS = {
  privacy: ShieldCheck,
  terms: FileText,
};

/**
 * Privacy Policy / Terms & Conditions notice page.
 * No legal text is drafted or substituted — it states that the official
 * content will be published once KLYVEN supplies it.
 */
export default function LegalNoticePage({ kind = 'privacy' }) {
  const page = LEGAL_PAGES[kind] ?? LEGAL_PAGES.privacy;
  const Icon = ICONS[kind] ?? FileText;
  usePageMeta(`${page.title} — KLYVEN`, page.intro);

  const currentPath = kind === 'terms' ? '/terms-and-conditions' : '/privacy-policy';
  const relatedLinks = FOOTER_OTHER_LINKS.filter((link) => link.to !== currentPath);

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.intro} />

      <section className="legal-notice section" aria-labelledby="legal-notice-title">
        <div className="container legal-notice__inner">
          <Reveal className="legal-notice__card">
            <span className="legal-notice__icon" aria-hidden="true">
              <Icon strokeWidth={1.8} />
            </span>
            <p className="mini-label">Official Content Pending</p>
            <h2 id="legal-notice-title" className="legal-notice__title">
              {page.noticeTitle}
            </h2>
            <p className="legal-notice__text">{page.noticeBody}</p>

            <div className="legal-notice__actions">
              <Button to="/contact" icon={ArrowRight}>
                Contact Us
              </Button>
              <Button to="/support" variant="secondary" icon={LifeBuoy} iconPosition="left">
                Visit Support
              </Button>
            </div>
          </Reveal>

          <Reveal className="legal-notice__related" delay={120}>
            <p className="mini-label">Related Pages</p>
            <ul className="legal-notice__links">
              {relatedLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="legal-notice__link">
                    <span>{link.label}</span>
                    <ArrowRight aria-hidden="true" strokeWidth={2.1} />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
