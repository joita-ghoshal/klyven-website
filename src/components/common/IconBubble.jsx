import cx from '../../utils/cx.js';
import './IconBubble.css';

/** Soft-tinted icon chip used on cards, values and service blocks. */
export default function IconBubble({ icon: Icon, tone = 'cyan', size = 'md', className }) {
  if (!Icon) return null;
  return (
    <span
      className={cx('icon-bubble', `icon-bubble--${tone}`, `icon-bubble--${size}`, className)}
      aria-hidden="true"
    >
      <Icon strokeWidth={1.9} />
    </span>
  );
}
