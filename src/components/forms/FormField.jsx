import { cloneElement, isValidElement } from 'react';
import cx from '../../utils/cx.js';
import './FormField.css';

/**
 * Accessible field wrapper: label, optional hint, required marker and inline
 * error. It injects `id`, `aria-invalid`, `aria-describedby` and `aria-required`
 * into the single form control passed as `children`.
 */
export default function FormField({
  id,
  label,
  error,
  hint,
  required = false,
  className,
  children,
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ');

  const control = isValidElement(children)
    ? cloneElement(children, {
        id,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': describedBy || undefined,
        'aria-required': required ? 'true' : undefined,
      })
    : children;

  return (
    <div className={cx('field', error && 'has-error', className)}>
      <label htmlFor={id} className="field__label">
        {label}
        {required ? (
          <span className="field__req" aria-hidden="true">
            {' '}
            *
          </span>
        ) : (
          <span className="field__optional">(optional)</span>
        )}
      </label>

      {hint ? (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      ) : null}

      <div className="field__control">{control}</div>

      {error ? (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
