import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import useLockBodyScroll from '../../hooks/useLockBodyScroll.js';
import cx from '../../utils/cx.js';
import './Modal.css';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog rendered in a portal on <body>.
 *  - role="dialog" + aria-modal + labelled heading
 *  - focus moves into the dialog on open, Tab is trapped, Escape closes
 *  - backdrop click closes; body scroll is locked
 *  - focus returns to the element that opened it
 *  - becomes a bottom sheet on small screens (CSS)
 */
export default function Modal({
  open,
  onClose,
  title,
  eyebrow,
  children,
  size = 'md',
  labelledBy,
  className,
}) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useLockBodyScroll(open);

  // Keep the latest onClose reachable from the key handler without re-running the focus effect.
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return undefined;

    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    // The app root is inert while the dialog is open so pointer, keyboard and
    // assistive-technology users cannot reach the page behind the backdrop.
    // (The dialog itself is portalled to <body>, outside #root.)
    const root = document.getElementById('root');
    if (root) root.inert = true;

    const focusTimer = window.setTimeout(() => {
      if (!dialog) return;
      const target =
        dialog.querySelector('[data-autofocus]') || dialog.querySelector(FOCUSABLE) || dialog;
      target.focus({ preventScroll: true });
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current?.();
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;

      const nodes = Array.from(dialog.querySelectorAll(FOCUSABLE)).filter(
        (node) => node.getClientRects().length > 0 && node.getAttribute('aria-hidden') !== 'true',
      );

      if (nodes.length === 0) {
        event.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || active === dialog || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown, true);
      if (root) root.inert = false;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [open]);

  if (!open) return null;

  const close = () => onCloseRef.current?.();
  const headingId = labelledBy || (title ? titleId : undefined);

  return createPortal(
    <div className={cx('modal', className)}>
      <div className="modal__backdrop" onClick={close} aria-hidden="true" />
      <div
        ref={dialogRef}
        className={cx('modal__dialog', `modal__dialog--${size}`)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        tabIndex={-1}
      >
        <button type="button" className="modal__close" onClick={close} aria-label="Close dialog">
          <X aria-hidden="true" strokeWidth={2.1} />
        </button>

        {title ? (
          <div className="modal__header">
            {eyebrow ? <p className="modal__eyebrow">{eyebrow}</p> : null}
            <h2 id={titleId} className="modal__title">
              {title}
            </h2>
          </div>
        ) : null}

        <div className="modal__body">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
