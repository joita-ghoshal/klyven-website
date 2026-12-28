import { Link, useSearchParams } from 'react-router-dom';
import { ArrowDown, Info, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import PageHero from '../components/common/PageHero.jsx';
import Eyebrow from '../components/common/Eyebrow.jsx';
import Reveal from '../components/common/Reveal.jsx';
import EnquiryForm from '../components/forms/EnquiryForm.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import {
  CONTACT_INFO,
  CONTACT_QUICK_LINKS,
  ENQUIRY_PURPOSES,
  getPurposeLabel,
} from '../data/site.js';
import { getProductOptionName, isKnownProductSlug } from '../data/products.js';
import { getServiceBySlug } from '../data/services.js';
import './ContactPage.css';

const VALID_PURPOSES = new Set(ENQUIRY_PURPOSES.map((purpose) => purpose.id));
const PURPOSE_ALIASES = { support: 'technical-support' };

const CONTACT_CARDS = [
  { id: 'address', label: 'Address', icon: MapPin, value: CONTACT_INFO.address },
  { id: 'mobile', label: 'Mobile', icon: Phone, value: CONTACT_INFO.mobile },
  { id: 'email', label: 'Email', icon: Mail, value: CONTACT_INFO.email },
];

/**
 * Turns query parameters into initial form values.
 * Tolerates unknown values: unknown purposes or slugs are ignored rather than
 * pre-filling something that is not a real option.
 */
function buildInitialValues(searchParams) {
  const rawPurpose = (searchParams.get('purpose') ?? '').trim().toLowerCase();
  const resolvedPurpose = PURPOSE_ALIASES[rawPurpose] ?? rawPurpose;
  const validPurpose = VALID_PURPOSES.has(resolvedPurpose) ? resolvedPurpose : '';

  const rawProduct = searchParams.get('product') ?? '';
  const rawService = searchParams.get('service') ?? '';
  const product = isKnownProductSlug(rawProduct) ? rawProduct : '';
  const service = getServiceBySlug(rawService) ? rawService : '';

  const values = {};

  if (validPurpose === 'product') {
    values.purpose = 'product';
    if (product) values.product = product;
  } else if (validPurpose === 'service') {
    values.purpose = 'service';
    if (service) values.service = service;
  } else if (validPurpose) {
    values.purpose = validPurpose;
  } else if (product) {
    values.purpose = 'product';
    values.product = product;
  } else if (service) {
    values.purpose = 'service';
    values.service = service;
  }

  return values;
}

function buildPrefillNote(prefill) {
  if (!prefill.purpose) return '';
  const parts = [getPurposeLabel(prefill.purpose)];
  if (prefill.purpose === 'product' && prefill.product) {
    parts.push(getProductOptionName(prefill.product));
  }
  if (prefill.purpose === 'service' && prefill.service) {
    parts.push(getServiceBySlug(prefill.service)?.name ?? '');
  }
  return `Pre-selected from your selection: ${parts.filter(Boolean).join(' — ')}. You can change these details below.`;
}

export default function ContactPage() {
  usePageMeta(
    'Contact Us — KLYVEN',
    'Have a question, business requirement or product enquiry? Contact KLYVEN or send an enquiry through the validated frontend form.',
  );

  const [searchParams] = useSearchParams();
  const search = searchParams.toString();
  const prefill = buildInitialValues(searchParams);
  const prefillNote = buildPrefillNote(prefill);

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Build Something Together"
        description="Have a question, business requirement or product enquiry? We would love to hear from you."
      >
        <a className="btn btn--primary btn--icon-right" href="#enquiry-form">
          <span className="btn__label">Go to Enquiry Form</span>
          <ArrowDown className="btn__icon" aria-hidden="true" strokeWidth={2.1} />
        </a>
        <Link className="btn btn--secondary" to="/support">
          <span className="btn__label">Visit Support</span>
        </Link>
      </PageHero>

      <section className="contact-page section section--soft" aria-labelledby="contact-form-title">
        <div className="container contact-page__inner">
          {/* Contact information ------------------------------------------- */}
          <Reveal className="contact-page__aside" delay={60}>
            <Eyebrow>Get in Touch</Eyebrow>
            <h2 className="contact-page__aside-title">Contact Information</h2>
            <p className="contact-page__aside-text">
              Official contact details for KLYVEN are being announced. In the meantime, you can use
              the enquiry form to prepare your question.
            </p>

            <ul className="contact-cards">
              {CONTACT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <li key={card.id} className="contact-card">
                    <span className="contact-card__icon" aria-hidden="true">
                      <Icon strokeWidth={1.9} />
                    </span>
                    <span className="contact-card__text">
                      <span className="contact-card__label">{card.label}</span>
                      <span
                        className={
                          card.value ? 'contact-card__value' : 'contact-card__value is-pending'
                        }
                      >
                        {card.value ?? CONTACT_INFO.pendingLabel}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="contact-page__links">
              <p className="mini-label">Explore While You&apos;re Here</p>
              <ul>
                {CONTACT_QUICK_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="contact-page__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Enquiry form -------------------------------------------------- */}
          <Reveal className="contact-page__form-wrap" delay={140}>
            <div id="enquiry-form" className="contact-form-card">
              <header className="contact-form-card__head">
                <Eyebrow>Enquiry Form</Eyebrow>
                <h2 id="contact-form-title" className="contact-form-card__title">
                  Send an Enquiry
                </h2>
                <p className="contact-form-card__text">
                  Fill in the details below and choose how you would like to be contacted. Fields
                  marked with an asterisk (*) are required.
                </p>
              </header>

              {prefillNote ? (
                <p className="contact-form-card__prefill" role="note">
                  <Sparkles aria-hidden="true" />
                  <span>{prefillNote}</span>
                </p>
              ) : null}

              <EnquiryForm
                key={search}
                initialValues={prefill}
                idPrefix="enquiry"
                className="contact-form-card__form"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
