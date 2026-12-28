import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import Eyebrow from '../components/common/Eyebrow.jsx';
import Reveal from '../components/common/Reveal.jsx';
import IconBubble from '../components/common/IconBubble.jsx';
import Button from '../components/common/Button.jsx';
import CtaBand from '../components/common/CtaBand.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { CONTACT_INFO, SUPPORT_OPTIONS } from '../data/site.js';
import getIcon from '../utils/icons.js';
import './SupportPage.css';

const CONTACT_ROWS = [
  { id: 'address', label: 'Address', icon: MapPin, value: CONTACT_INFO.address },
  { id: 'mobile', label: 'Mobile', icon: Phone, value: CONTACT_INFO.mobile },
  { id: 'email', label: 'Email', icon: Mail, value: CONTACT_INFO.email },
];

export default function SupportPage() {
  usePageMeta(
    'Support — KLYVEN',
    'Support for KLYVEN products and services: start a technical support enquiry, ask product and pricing questions, or share feedback.',
  );

  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Support"
        description="Help with KLYVEN products and services, from setup questions to technical assistance."
      >
        <Button to="/contact?purpose=technical-support" icon={ArrowRight}>
          Start a Technical Support Enquiry
        </Button>
        <Button to="/contact" variant="secondary">
          Contact Us
        </Button>
      </PageHero>

      <section className="support-options section" aria-labelledby="support-options-title">
        <div className="container">
          <SectionHeading
            id="support-options-title"
            align="center"
            eyebrow="How Can We Help?"
            title="Choose the support path that fits your question"
            description="Each option opens the enquiry form with the matching purpose already selected."
          />

          <div className="support-options__grid">
            {SUPPORT_OPTIONS.map((option, index) => (
              <Reveal
                as="article"
                key={option.id}
                delay={index * 80}
                className="support-option-wrap"
              >
                <div className="support-option">
                  <IconBubble icon={getIcon(option.icon)} tone={option.accent} size="lg" />
                  <h3 className="support-option__title">{option.title}</h3>
                  <p className="support-option__text">{option.text}</p>
                  <Button
                    to={option.to}
                    variant="secondary"
                    icon={ArrowRight}
                    className="support-option__cta"
                  >
                    {option.ctaLabel}
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="support-details section section--soft" aria-labelledby="support-details-title">
        <div className="container support-details__inner">
          <Reveal className="support-details__copy">
            <Eyebrow>Support Details</Eyebrow>
            <h2 id="support-details-title" className="support-details__title">
              Official support channels are coming soon
            </h2>
            <p className="support-details__text">
              KLYVEN&apos;s official contact details will be published on this page and on the
              Contact page once they are announced. No support phone numbers, email addresses,
              hours or response-time promises have been invented.
            </p>
            <div className="support-details__actions">
              <Button to="/contact" icon={ArrowRight}>
                Go to Contact Page
              </Button>
              <Button to="/products" variant="secondary">
                Explore Products
              </Button>
              <Button to="/services" variant="ghost">
                Discover Services
              </Button>
            </div>
          </Reveal>

          <Reveal className="support-details__card" delay={120}>
            <p className="mini-label">Contact Details</p>
            <ul className="support-details__rows">
              {CONTACT_ROWS.map((row) => {
                const Icon = row.icon;
                return (
                  <li key={row.id} className="support-details__row">
                    <span className="support-details__row-icon" aria-hidden="true">
                      <Icon strokeWidth={1.9} />
                    </span>
                    <span className="support-details__row-text">
                      <span className="support-details__row-label">{row.label}</span>
                      <span
                        className={
                          row.value
                            ? 'support-details__row-value'
                            : 'support-details__row-value is-pending'
                        }
                      >
                        {row.value ?? CONTACT_INFO.pendingLabel}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="support-details__note">
              These placeholders are updated as soon as official details are supplied.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Still Need Help?"
        title="Send an enquiry with the right purpose selected"
        text="Choose Technical Support, Product Enquiry, Pricing Information, Feedback or Other in the contact form."
      >
        <Button to="/contact?purpose=technical-support" icon={ArrowRight}>
          Start a Technical Support Enquiry
        </Button>
        <Button to="/contact" variant="secondary">
          Contact Us
        </Button>
      </CtaBand>
    </>
  );
}
