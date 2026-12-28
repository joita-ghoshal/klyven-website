import { ArrowRight, BadgeIndianRupee, Info, MessageSquareText } from 'lucide-react';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Button from '../components/common/Button.jsx';
import CtaBand from '../components/common/CtaBand.jsx';
import PricingCard from '../components/products/PricingCard.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { ADDITIONAL_PRICING_INFO, PRICING_STATEMENT } from '../data/pricing.js';
import { ADDITIONAL_OFFERINGS } from '../data/products.js';
import './PricingPage.css';

const OFFERING_NAMES = ADDITIONAL_OFFERINGS.map((offering) => offering.name);

export default function PricingPage() {
  usePageMeta(
    'Pricing — KLYVEN',
    'Simple and transparent KLYVEN pricing: confirmed plan prices for Salon CRM and other products, with renewal charges shown separately.',
  );

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple & Transparent Pricing"
        description="We believe customers should clearly understand what they are paying for — from product costs and validity to renewals and additional services."
      >
        <Button to="/contact?purpose=pricing" icon={MessageSquareText} iconPosition="left">
          Request Pricing
        </Button>
        <Button to="/contact?purpose=product" variant="secondary">
          Enquire About Product
        </Button>
      </PageHero>

      <section className="pricing-page section" aria-labelledby="pricing-plans-title">
        <div className="container">
          <Reveal className="pricing-statement">
            <span className="pricing-statement__icon" aria-hidden="true">
              <BadgeIndianRupee strokeWidth={1.9} />
            </span>
            <p className="pricing-statement__text">{PRICING_STATEMENT}</p>
          </Reveal>

          <SectionHeading
            id="pricing-plans-title"
            eyebrow="Plans & Renewals"
            title="Confirmed product plans"
            description="Purchase prices and renewal charges are shown separately for each plan group, so every amount is clear before you decide."
          />

          <div className="pricing-page__grid">
            <PricingCard groupId="salon-crm" featured />
            <PricingCard groupId="standard" delay={100} />
          </div>

          <Reveal className="pricing-page__legend" delay={80}>
            <div className="pricing-legend__item">
              <span className="pricing-legend__dot pricing-legend__dot--purchase" aria-hidden="true" />
              <p>
                <strong>Purchase price</strong> is the plan amount for the validity shown (1 Year
                or 3 Years).
              </p>
            </div>
            <div className="pricing-legend__item">
              <span className="pricing-legend__dot pricing-legend__dot--renewal" aria-hidden="true" />
              <p>
                <strong>Renewal</strong> is listed separately for each plan group and applies per
                year.
              </p>
            </div>
            <div className="pricing-legend__item">
              <span className="pricing-legend__dot pricing-legend__dot--info" aria-hidden="true" />
              <p>
                <strong>Additional items</strong> such as customisation and extra services are
                shared on enquiry.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="pricing-extra section section--soft"
        aria-labelledby="pricing-extra-title"
      >
        <div className="container">
          <SectionHeading
            id="pricing-extra-title"
            eyebrow="Additional Pricing Information"
            title="Customisation, subscriptions & additional services"
            description="These items depend on your requirements, so pricing is shared on enquiry."
          />

          <div className="pricing-extra__grid">
            {ADDITIONAL_PRICING_INFO.map((item, index) => (
              <Reveal
                as="article"
                key={item.id}
                delay={index * 80}
                className="pricing-extra__item"
              >
                <div className="extra-card">
                  <p className="extra-card__price">{item.priceLabel}</p>
                  <h3 className="extra-card__title">{item.title}</h3>
                  <p className="extra-card__text">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="pricing-extra__more" delay={120}>
            <div className="pricing-extra__more-copy">
              <p className="mini-label">Additional Product Offerings</p>
              <h3 className="pricing-extra__more-title">Looking for other KLYVEN offerings?</h3>
              <p className="pricing-extra__more-text">
                {OFFERING_NAMES.join(', ')} are outside the plans above — pricing is on enquiry.
              </p>
            </div>
            <div className="pricing-extra__more-actions">
              <Button
                to="/products#additional-offerings"
                variant="secondary"
                icon={ArrowRight}
              >
                See Additional Offerings
              </Button>
              <Button
                to="/contact?purpose=product"
                icon={MessageSquareText}
                iconPosition="left"
              >
                Enquire Now
              </Button>
            </div>
          </Reveal>

          <Reveal className="pricing-extra__note" delay={160}>
            <Info aria-hidden="true" />
            <p>
              Customisation charges, subscription possibilities and additional service pricing do
              not have fixed listed amounts. They are always shared as{' '}
              <strong>On enquiry</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Request Pricing"
        title="Need help choosing the right plan?"
        text="Send a pricing enquiry with your question and we will help make the plan, validity and renewal charges clear."
      >
        <Button to="/contact?purpose=pricing" icon={ArrowRight}>
          Request Pricing
        </Button>
        <Button to="/contact?purpose=product" variant="secondary">
          Enquire About Product
        </Button>
        <Button to="/contact" variant="ghost">
          Contact Us
        </Button>
      </CtaBand>
    </>
  );
}
