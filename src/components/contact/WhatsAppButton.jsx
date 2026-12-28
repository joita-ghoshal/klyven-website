import { useEffect, useRef, useState } from 'react';
import { BRAND_ICONS } from '../common/BrandIcons.jsx';
import { WHATSAPP_NUMBER } from '../../data/site.js';
import cx from '../../utils/cx.js';

const TOAST_MS = 3600;
const digits = String(WHATSAPP_NUMBER ?? '').replace(/\D/g, '');
const whatsappHref = digits ? `https://wa.me/${digits}` : null;

/**
 * Floating WhatsApp control.
 * Uses the official number only when configured in `site.js`. While the number
 * is pending, the control explains that in a polite toast instead of linking
 * to a dead or invented number.
 */
export default function WhatsAppButton() {
  const [toast, setToast] = useState(false);
  const timerRef = useRef(0);
  const Icon = BRAND_ICONS.whatsapp;

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const showToast = () => {
    setToast(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(false), TOAST_MS);
  };

  return (
    <div className="float-wa">
      <div className={cx('float-wa__toast', toast && 'is-visible')} role="status" aria-live="polite">
        {toast ? 'Official WhatsApp number coming soon.' : ''}
      </div>

      {whatsappHref ? (
        <a
          className="float-btn float-btn--wa"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with KLYVEN on WhatsApp"
          title="Chat with KLYVEN on WhatsApp"
        >
          <Icon aria-hidden="true" />
        </a>
      ) : (
        <button
          type="button"
          className="float-btn float-btn--wa"
          onClick={showToast}
          aria-label="WhatsApp — official number coming soon"
          title="Official WhatsApp number coming soon."
        >
          <Icon aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
