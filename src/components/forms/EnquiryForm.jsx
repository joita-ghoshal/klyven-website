import { useEffect, useRef, useState } from 'react';
import { Info, LoaderCircle, Mail, Phone, Send } from 'lucide-react';
import Button from '../common/Button.jsx';
import FormField from './FormField.jsx';
import EnquirySuccess from './EnquirySuccess.jsx';
import {
  CONTACT_PREFERENCES,
  ENQUIRY_PURPOSES,
  FORM_DEMO_DELAY_MS,
} from '../../data/site.js';
import { ADDITIONAL_OFFERINGS, PRODUCTS } from '../../data/products.js';
import { SERVICES } from '../../data/services.js';
import {
  EMAIL_MAX_LENGTH,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  validateEnquiry,
  validateEnquiryField,
} from '../../utils/validation.js';
import cx from '../../utils/cx.js';
import './EnquiryForm.css';

const FIELD_ORDER = ['name', 'purpose', 'contact', 'message'];

function createValues(compact, initialValues = {}) {
  return {
    name: '',
    purpose: compact ? 'other' : '',
    product: '',
    service: '',
    contactPreference: 'mobile',
    contact: '',
    message: '',
    ...initialValues,
  };
}

/**
 * Validated enquiry form (frontend only).
 * - purpose-specific optional product / service selector
 * - contact field adapts to the chosen contact preference (mobile / email)
 * - inline errors, focus to first invalid field, loading state
 * - success view clearly states it is a frontend demonstration (nothing is sent)
 */
export default function EnquiryForm({ compact = false, initialValues, idPrefix = 'enquiry', className }) {
  const [values, setValues] = useState(() => createValues(compact, initialValues));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [submitted, setSubmitted] = useState(null);
  const timerRef = useRef(0);
  const formRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const submitting = status === 'submitting';
  const idFor = (name) => `${idPrefix}-${name}`;

  const handleChange = (event) => {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };

    if (name === 'purpose') {
      if (value !== 'product') next.product = '';
      if (value !== 'service') next.service = '';
    }

    if (name === 'contactPreference') {
      // Switching between Mobile Number and Email Address clears the old value
      // so an email is never left inside the mobile field (or vice versa).
      next.contact = '';
      setValues(next);
      setErrors((previous) => ({ ...previous, contact: '' }));
      return;
    }

    setValues(next);

    if (errors[name]) {
      const nextError = validateEnquiryField(name, next);
      setErrors((previous) => ({ ...previous, [name]: nextError }));
    }
  };

  const handleBlur = (event) => {
    if (submitting) return;
    const { name } = event.target;
    // Once a field has been touched, its error is shown; after that, keep it
    // updated as the user types (see handleChange).
    const nextError = validateEnquiryField(name, values);
    if (nextError !== (errors[name] ?? '')) {
      setErrors((previous) => ({ ...previous, [name]: nextError }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const node = formRef.current?.querySelector(`[name="${firstInvalid}"]`);
      if (node) node.focus();
      return;
    }

    setStatus('submitting');
    timerRef.current = window.setTimeout(() => {
      setSubmitted({
        ...values,
        name: values.name.trim(),
        contact: values.contact.trim(),
        message: values.message.trim(),
      });
      setStatus('success');
    }, FORM_DEMO_DELAY_MS);
  };

  const handleReset = () => {
    window.clearTimeout(timerRef.current);
    setValues(createValues(compact, initialValues));
    setErrors({});
    setSubmitted(null);
    setStatus('idle');
    window.setTimeout(() => {
      const node = formRef.current?.querySelector('[data-enquiry-first]');
      if (node) node.focus();
    }, 40);
  };

  if (status === 'success' && submitted) {
    return (
      <div className={cx('enquiry-form', 'enquiry-form--success', className)}>
        <EnquirySuccess enquiry={submitted} onReset={handleReset} compact={compact} />
      </div>
    );
  }

  const isEmail = values.contactPreference === 'email';
  const contactLabel = isEmail ? 'Email Address' : 'Mobile Number';
  const contactHint = isEmail
    ? 'Enter a valid email address, for example name@example.com.'
    : 'Enter a 10-digit Indian mobile number (you may add +91).';
  const contactPlaceholder = isEmail ? 'name@example.com' : '10-digit mobile number';

  return (
    <form
      ref={formRef}
      className={cx('enquiry-form', compact && 'enquiry-form--compact', className)}
      onSubmit={handleSubmit}
      noValidate
      aria-label={compact ? 'Quick enquiry form' : 'Enquiry form'}
    >
      <fieldset className="enquiry-form__fields" disabled={submitting}>
        <legend className="visually-hidden">Your enquiry</legend>

        <FormField id={idFor('name')} label="Full Name" error={errors.name} required>
          <input
            type="text"
            name="name"
            className="field__input"
            placeholder="Your full name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="name"
            maxLength={NAME_MAX_LENGTH}
            data-enquiry-first=""
            data-autofocus={compact ? '' : undefined}
          />
        </FormField>

        <FormField id={idFor('purpose')} label="Purpose of Enquiry" error={errors.purpose} required>
          <select
            name="purpose"
            className="field__select"
            value={values.purpose}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">Select a purpose</option>
            {ENQUIRY_PURPOSES.map((purpose) => (
              <option key={purpose.id} value={purpose.id}>
                {purpose.label}
              </option>
            ))}
          </select>
        </FormField>

        {values.purpose === 'product' ? (
          <FormField id={idFor('product')} label="Product of Interest" className="enquiry-form__full">
            <select
              name="product"
              className="field__select"
              value={values.product}
              onChange={handleChange}
            >
              <option value="">Select a product (optional)</option>
              <optgroup label="Primary Products">
                {PRODUCTS.map((product) => (
                  <option key={product.slug} value={product.slug}>
                    {product.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Additional Offerings">
                {ADDITIONAL_OFFERINGS.map((offering) => (
                  <option key={offering.slug} value={offering.slug}>
                    {offering.name}
                  </option>
                ))}
              </optgroup>
            </select>
          </FormField>
        ) : null}

        {values.purpose === 'service' ? (
          <FormField id={idFor('service')} label="Service of Interest" className="enquiry-form__full">
            <select
              name="service"
              className="field__select"
              value={values.service}
              onChange={handleChange}
            >
              <option value="">Select a service (optional)</option>
              {SERVICES.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.name}
                </option>
              ))}
            </select>
          </FormField>
        ) : null}

        <fieldset className="enquiry-form__pref enquiry-form__full">
          <legend className="field__label">
            Contact Preference <span className="field__req" aria-hidden="true">*</span>
          </legend>
          <div className="enquiry-form__pref-options">
            {CONTACT_PREFERENCES.map((preference) => {
              const selected = values.contactPreference === preference.id;
              const Icon = preference.id === 'email' ? Mail : Phone;
              return (
                <label
                  key={preference.id}
                  className={cx('enquiry-form__pref-option', selected && 'is-selected')}
                >
                  <input
                    type="radio"
                    name="contactPreference"
                    value={preference.id}
                    checked={selected}
                    onChange={handleChange}
                  />
                  <Icon aria-hidden="true" strokeWidth={2} />
                  <span>{preference.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <FormField
          id={idFor('contact')}
          label={contactLabel}
          error={errors.contact}
          hint={contactHint}
          required
          className="enquiry-form__full"
        >
          <input
            type={isEmail ? 'email' : 'tel'}
            name="contact"
            className="field__input"
            placeholder={contactPlaceholder}
            value={values.contact}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete={isEmail ? 'email' : 'tel'}
            inputMode={isEmail ? 'email' : 'tel'}
            maxLength={isEmail ? EMAIL_MAX_LENGTH : 18}
          />
        </FormField>

        <FormField
          id={idFor('message')}
          label="Message / Feedback"
          error={errors.message}
          hint={`${values.message.length} / ${MESSAGE_MAX_LENGTH} characters`}
          required
          className="enquiry-form__full"
        >
          <textarea
            name="message"
            className="field__textarea"
            rows={compact ? 3 : 4}
            placeholder="Tell us how we can help…"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={MESSAGE_MAX_LENGTH}
          />
        </FormField>
      </fieldset>

      <div className="enquiry-form__footer">
        <p className="enquiry-form__demo-note">
          <Info aria-hidden="true" />
          <span>
            This form is a frontend demonstration — submitting it does not send your details to
            KLYVEN.
          </span>
        </p>
        <Button
          type="submit"
          size="lg"
          icon={submitting ? LoaderCircle : Send}
          disabled={submitting}
          className={cx('enquiry-form__submit', submitting && 'is-loading')}
        >
          {submitting ? 'Please wait…' : 'Submit Enquiry'}
        </Button>
      </div>
    </form>
  );
}
