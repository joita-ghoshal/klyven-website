import { ArrowRight, Check, Eye, MessageSquareText, RefreshCw } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import IconBubble from '../common/IconBubble.jsx';
import Button from '../common/Button.jsx';
import ProductVisual from './ProductVisual.jsx';
import { getProductPricing } from '../../utils/pricing.js';
import getIcon from '../../utils/icons.js';
import cx from '../../utils/cx.js';
import './ProductCard.css';

/**
 * Product card used on the Products page (`variant="full"`) and on the
 * homepage Featured Products section (`variant="compact"`).
 * Plans and renewal are read from the central pricing helper — never hard-coded.
 */
export default function ProductCard({
  product,
  variant = 'full',
  featured = false,
  delay = 0,
  onView,
  headingLevel: Heading = 'h3',
}) {
  const pricing = getProductPricing(product);
  if (!pricing) return null;

  const compact = variant === 'compact';
  const Icon = getIcon(product.icon);
  const enquireTo = `/contact?purpose=product&product=${product.slug}`;
  const features = compact ? product.features.slice(0, 3) : product.features;

  const viewButton = (
    <Button
      type="button"
      variant="secondary"
      icon={Eye}
      iconPosition="left"
      onClick={() => onView?.(product)}
      aria-label={`View Product details for ${product.name}`}
    >
      View Product
    </Button>
  );

  return (
    <Reveal
      as="article"
      id={`product-${product.slug}`}
      delay={delay}
      className={cx(
        'pcard-wrap',
        featured && 'pcard-wrap--featured',
        compact && 'pcard-wrap--compact',
      )}
    >
      <div className="pcard">
        <div className="pcard__media">
          <ProductVisual variant={product.visual} accent={product.accent} />
        </div>

        <div className="pcard__body">
          <header className="pcard__head">
            <div className="pcard__meta">
              <IconBubble icon={Icon} tone={product.accent} size="sm" />
              <span className="pcard__category">{product.category}</span>
            </div>
            <Heading className="pcard__name">{product.name}</Heading>
            <p className="pcard__desc">{product.description}</p>
          </header>

          <div className="pcard__features">
            <p className="mini-label">Key Features</p>
            <ul className={cx('pcard__feature-list', compact && 'pcard__feature-list--chips')}>
              {features.map((feature) => (
                <li key={feature}>
                  <Check aria-hidden="true" strokeWidth={2.5} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pcard__pricing">
            <p className="mini-label">Plans &amp; Pricing</p>
            <ul className="pcard__plans">
              {pricing.plans.map((plan) => (
                <li key={plan.id} className="pcard__plan">
                  <span className="pcard__plan-validity">Validity: {plan.validity}</span>
                  <span className="pcard__plan-price">{plan.priceLabel}</span>
                </li>
              ))}
            </ul>
            <p className="pcard__renewal">
              <RefreshCw aria-hidden="true" strokeWidth={2.1} />
              <span>{pricing.renewalLine}</span>
            </p>
          </div>

          <div className="pcard__actions">
            {compact ? (
              <>
                <Button to={enquireTo} icon={ArrowRight} className="pcard__cta">
                  Enquire Now
                </Button>
                {viewButton}
              </>
            ) : (
              <>
                <Button to={enquireTo} icon={ArrowRight} className="pcard__cta">
                  Get Started
                </Button>
                {viewButton}
                <Button
                  to={enquireTo}
                  variant="ghost"
                  icon={MessageSquareText}
                  iconPosition="left"
                  className="pcard__enquire"
                >
                  Enquire Now
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
