import { ArrowRight, Check, MessageSquareText, RefreshCw } from 'lucide-react';
import Modal from '../common/Modal.jsx';
import Button from '../common/Button.jsx';
import IconBubble from '../common/IconBubble.jsx';
import ProductVisual from './ProductVisual.jsx';
import { getProductPricing } from '../../utils/pricing.js';
import getIcon from '../../utils/icons.js';
import './ProductDetailsModal.css';

/**
 * Accessible product details dialog: illustration, full feature list, plans
 * with validity, purchase price and the separately stated renewal charge.
 */
export default function ProductDetailsModal({ product, open, onClose }) {
  const pricing = product ? getProductPricing(product) : null;
  const Icon = product ? getIcon(product.icon) : null;
  const titleId = product ? `product-modal-title-${product.slug}` : undefined;
  const enquireTo = product ? `/contact?purpose=product&product=${product.slug}` : '/contact';

  return (
    <Modal
      open={Boolean(open && product)}
      onClose={onClose}
      size="lg"
      labelledBy={titleId}
      className="product-modal"
    >
      {product && pricing ? (
        <article className="pm">
          <div className="pm__top">
            <ProductVisual variant={product.visual} accent={product.accent} className="pm__visual" />
            <div className="pm__intro">
              <div className="pm__meta">
                <IconBubble icon={Icon} tone={product.accent} size="sm" />
                <span className="pm__category">{product.category}</span>
              </div>
              <h2 id={titleId} className="pm__title">
                {product.name}
              </h2>
              <p className="pm__desc">{product.description}</p>
            </div>
          </div>

          <div className="pm__grid">
            <div className="pm__features">
              <h3 className="pm__label">Key Features</h3>
              <ul className="pm__feature-list">
                {product.features.map((feature) => (
                  <li key={feature}>
                    <Check aria-hidden="true" strokeWidth={2.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pm__pricing">
              <h3 className="pm__label">Plans &amp; Pricing</h3>
              <ul className="pm__plans">
                {pricing.plans.map((plan) => (
                  <li key={plan.id} className="pm__plan">
                    <span className="pm__plan-validity">Validity: {plan.validity}</span>
                    <span className="pm__plan-price">{plan.priceLabel}</span>
                  </li>
                ))}
              </ul>
              <div className="pm__renewal">
                <span className="pm__renewal-icon" aria-hidden="true">
                  <RefreshCw strokeWidth={2.1} />
                </span>
                <span className="pm__renewal-text">
                  <span className="pm__renewal-line">{pricing.renewalLine}</span>
                  <span className="pm__renewal-note">
                    Renewal is shown separately from the purchase price above.
                  </span>
                </span>
              </div>
            </div>
          </div>

          <footer className="pm__actions">
            <Button to={enquireTo} icon={ArrowRight}>
              Get Started
            </Button>
            <Button
              to={enquireTo}
              variant="secondary"
              icon={MessageSquareText}
              iconPosition="left"
            >
              Enquire Now
            </Button>
            <Button to="/pricing" variant="ghost">
              Compare Plans
            </Button>
          </footer>
        </article>
      ) : null}
    </Modal>
  );
}
