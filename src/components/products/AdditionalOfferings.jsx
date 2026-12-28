import { ArrowRight, Info } from 'lucide-react';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';
import IconBubble from '../common/IconBubble.jsx';
import Button from '../common/Button.jsx';
import { ADDITIONAL_OFFERINGS } from '../../data/products.js';
import getIcon from '../../utils/icons.js';
import './AdditionalOfferings.css';

/**
 * Additional product offerings. Only the supplied names and the pending /
 * "Pricing on enquiry" wording are shown — no invented specs or commercial terms.
 */
export default function AdditionalOfferings() {
  return (
    <section
      id="additional-offerings"
      className="offerings section section--soft"
      aria-labelledby="offerings-title"
    >
      <div className="container">
        <SectionHeading
          id="offerings-title"
          eyebrow="More From KLYVEN"
          title="Additional Product Offerings"
          description="Further software offerings from KLYVEN. Detailed specifications for these items are pending, and pricing is shared on enquiry."
        />

        <div className="offerings__grid">
          {ADDITIONAL_OFFERINGS.map((offering, index) => {
            const Icon = getIcon(offering.icon);
            return (
              <Reveal
                as="article"
                key={offering.slug}
                delay={(index % 4) * 70}
                className="offerings__item"
              >
                <div className="offering-card">
                  <IconBubble icon={Icon} tone={offering.accent} size="md" />
                  <h3 className="offering-card__name">{offering.name}</h3>
                  <p className="offering-card__note">{offering.note}</p>
                  <p className="offering-card__price">{offering.pricingLabel}</p>
                  <Button
                    to={`/contact?purpose=product&product=${offering.slug}`}
                    variant="secondary"
                    size="sm"
                    icon={ArrowRight}
                    className="offering-card__cta"
                    aria-label={`Enquire Now about ${offering.name}`}
                  >
                    Enquire Now
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="offerings__note" delay={120}>
          <Info aria-hidden="true" />
          <p>
            These offerings are not part of the standard product plans above. Pricing is on
            enquiry, and detailed specifications will be added once they are supplied by KLYVEN.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
