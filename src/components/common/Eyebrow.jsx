import cx from '../../utils/cx.js';
import './Eyebrow.css';

/**
 * Small pill label used above headlines.
 * Shows a gradient dot by default, or a Lucide icon when `icon` is provided.
 */
export default function Eyebrow({ children, icon: Icon, className }) {
  return (
    <span className={cx('eyebrow', className)}>
      {Icon ? (
        <Icon className="eyebrow__icon" aria-hidden="true" strokeWidth={2.1} />
      ) : (
        <span className="eyebrow__dot" aria-hidden="true" />
      )}
      <span className="eyebrow__text">{children}</span>
    </span>
  );
}
