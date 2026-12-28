import { ArrowRight, Check, MessageSquareText, RefreshCw } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import { PRODUCTS } from '../../data/products.js';
import { getGroupPricing } from '../../utils/pricing.js';
import cx from '../../utils/cx.js';
import './PricingCard.css';

/**
 * One confirmed plan group on the Pricing page.
 * Purchase plans, validity and the separate renewal charge all come from
 * `getGroupPricing()` — the same source used by every ProductCard.
 */
export default function PricingCard({ groupId, featured = false, delay = 0 }) {
  const pricing = getGroupPricing(groupId);
  if (!pricing) return null;

  const covered = PRODUCTS.filter((product) => product.pricingCategory === groupId);
  const enquireTo =
    groupId === 'salon-crm'
      ? '/contact?purpose=product&product=salon-crm'
      : '/contact?purpose=product';

  return (
    <Reveal
      as="article"
      delay={delay}
      className={cx('pricing-card-wrap', featured && 'pricing-card-wrap--featured')}
    >
      <div className="pricing-card">
        <header className="pricing-card__head">
          <span className="pricing-card__badge">{pricing.badge}</span>
          <h3 className="pricing-card__name">{pricing.groupName}</h3>
          <p className="pricing-card__summary">{pricing.summary}</p>
        </header>

        <div className="pricing-card__plans">
          <p className="mini-label">Purchase Price</p>
          <ul className="pricing-card__plan-list">
            {pricing.plans.map((plan) => (
              <li key={plan.id} className="pricing-card__plan">
                <span className="pricing-card__validity">Validity: {plan.validity}</span>
                <span className="pricing-card__price">{plan.priceLabel}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pricing-card__renewal">
          <span className="pricing-card__renewal-icon" aria-hidden="true">
            <RefreshCw strokeWidth={2} />
          </span>
          <span className="pricing-card__renewal-text">
            <span className="pricing-card__renewal-line">{pricing.renewalLine}</span>
            <span className="pricing-card__renewal-note">
              Renewal is charged separately from the purchase price.
            </span>
          </span>
        </div>

        <div className="pricing-card__covered">
          <p className="mini-label">
            {groupId === 'salon-crm' ? 'This plan covers' : 'Covered Products'}
          </p>
          <ul className="pricing-card__covered-list">
            {covered.map((product) => (
              <li key={product.slug}>
                <Check aria-hidden="true" strokeWidth={2.5} />
                <span>{product.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pricing-card__actions">
          <Button to="/contact?purpose=pricing" icon={ArrowRight} className="pricing-card__cta">
            Request Pricing
          </Button>
          <Button
            to={enquireTo}
            variant="secondary"
            icon={MessageSquareText}
            iconPosition="left"
          >
            Enquire About Product
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
