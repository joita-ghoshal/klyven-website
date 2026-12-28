import { Link } from 'react-router-dom';
import cx from '../../utils/cx.js';
import './Button.css';

/**
 * Polymorphic call-to-action.
 * Renders a router <Link> when `to` is set, an <a> when `href` is set, otherwise a <button>.
 */
export default function Button({
  to,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  className,
  children,
  ...rest
}) {
  const classes = cx(
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    Icon && `btn--icon-${iconPosition}`,
    className,
  );

  const content = (
    <>
      {Icon && iconPosition === 'left' ? (
        <Icon className="btn__icon" aria-hidden="true" strokeWidth={2.1} />
      ) : null}
      <span className="btn__label">{children}</span>
      {Icon && iconPosition === 'right' ? (
        <Icon className="btn__icon" aria-hidden="true" strokeWidth={2.1} />
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
