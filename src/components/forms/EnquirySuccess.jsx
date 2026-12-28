import { useEffect, useRef } from 'react';
import { ArrowRight, FileCheck2, Info, RotateCcw } from 'lucide-react';
import Button from '../common/Button.jsx';
import { CONTACT_PREFERENCES, getPurposeLabel } from '../../data/site.js';
import { getProductOptionName } from '../../data/products.js';
import { getServiceBySlug } from '../../data/services.js';
import './EnquirySuccess.css';

/**
 * Frontend-only success demonstration.
 * Clearly states that nothing was sent, stored or delivered — it never claims
 * that an enquiry has been dispatched.
 */
export default function EnquirySuccess({ enquiry, onReset, compact = false }) {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const purposeLabel = getPurposeLabel(enquiry.purpose);
  const preferenceLabel =
    CONTACT_PREFERENCES.find((preference) => preference.id === enquiry.contactPreference)?.label ??
    'Contact';

  let interestLabel = '';
  let interestKind = '';
  if (enquiry.purpose === 'product' && enquiry.product) {
    interestKind = 'Product';
    interestLabel = getProductOptionName(enquiry.product);
  } else if (enquiry.purpose === 'service' && enquiry.service) {
    interestKind = 'Service';
    interestLabel = getServiceBySlug(enquiry.service)?.name ?? '';
  }

  return (
    <div className="enquiry-success" role="status" aria-live="polite">
      <span className="enquiry-success__icon" aria-hidden="true">
        <FileCheck2 strokeWidth={1.9} />
      </span>

      <h3 ref={headingRef} tabIndex={-1} className="enquiry-success__title">
        Your enquiry is ready — demonstration complete
      </h3>

      <p className="enquiry-success__text">
        Thank you, {enquiry.name}. Your details passed validation, but this is a{' '}
        <strong>frontend demonstration only</strong>: nothing has been sent, stored or delivered to
        KLYVEN.
      </p>

      <div className="enquiry-success__notice" role="note">
        <Info aria-hidden="true" />
        <p>
          No message was dispatched and no reply will follow from this form. To reach KLYVEN, please
          use the official contact details once they are announced on the Contact page.
        </p>
      </div>

      <dl className="enquiry-success__summary">
        <div>
          <dt>Name</dt>
          <dd>{enquiry.name}</dd>
        </div>
        <div>
          <dt>Purpose</dt>
          <dd>{purposeLabel}</dd>
        </div>
        {interestLabel ? (
          <div>
            <dt>{interestKind}</dt>
            <dd>{interestLabel}</dd>
          </div>
        ) : null}
        <div>
          <dt>Preferred contact</dt>
          <dd>
            {preferenceLabel}: {enquiry.contact}
          </dd>
        </div>
        <div className="enquiry-success__summary-full">
          <dt>Message</dt>
          <dd>{enquiry.message}</dd>
        </div>
      </dl>

      <div className="enquiry-success__actions">
        <Button
          type="button"
          variant="secondary"
          icon={RotateCcw}
          iconPosition="left"
          onClick={onReset}
        >
          Send Another Enquiry
        </Button>
        {!compact ? (
          <Button to="/support" variant="ghost" icon={ArrowRight}>
            Visit Support
          </Button>
        ) : null}
      </div>
    </div>
  );
}
