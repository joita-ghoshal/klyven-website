import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquareText } from 'lucide-react';
import BackToTop from '../common/BackToTop.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';
import EnquiryPanel from './EnquiryPanel.jsx';
import './FloatingActions.css';

/**
 * Fixed bottom-right utility stack: BackToTop, WhatsApp control and the quick
 * enquiry launcher. Panel open state is keyed on `pathname`, so any route
 * change (including browser back/forward) closes the panel without an effect.
 */
export default function FloatingActions() {
  const { pathname } = useLocation();
  const [panel, setPanel] = useState({ open: false, path: pathname });
  const panelOpen = panel.open && panel.path === pathname;

  return (
    <>
      <div className="floating-actions">
        <BackToTop />
        <WhatsAppButton />
        <button
          type="button"
          className="float-btn float-btn--enquiry"
          onClick={() => setPanel({ open: true, path: pathname })}
          aria-haspopup="dialog"
          aria-expanded={panelOpen}
          aria-label="Enquire — open quick enquiry form"
        >
          <MessageSquareText aria-hidden="true" strokeWidth={2.1} />
          <span className="float-btn__label">Enquire</span>
        </button>
      </div>

      <EnquiryPanel open={panelOpen} onClose={() => setPanel({ open: false, path: pathname })} />
    </>
  );
}
