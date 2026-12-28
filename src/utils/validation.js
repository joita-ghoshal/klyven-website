import { ENQUIRY_PURPOSES } from '../data/site.js';

/**
 * Frontend-only enquiry validation helpers.
 * Nothing here sends data anywhere — it only checks what the visitor typed.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const PURPOSE_IDS = new Set(ENQUIRY_PURPOSES.map((purpose) => purpose.id));

export const MESSAGE_MAX_LENGTH = 1200;
export const NAME_MAX_LENGTH = 80;
export const EMAIL_MAX_LENGTH = 254;

/** Accepts 10-digit Indian mobiles (starting 6–9), optionally with +91 / 91 / 0 prefix. */
export function isValidIndianMobile(value = '') {
  const digits = String(value).replace(/\D/g, '');
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 11) return /^0[6-9]\d{9}$/.test(digits);
  if (digits.length === 12) return /^91[6-9]\d{9}$/.test(digits);
  return false;
}

export function validateName(value = '') {
  const trimmed = String(value).trim();
  if (!trimmed) return 'Please enter your full name.';
  if (trimmed.length < 2) return 'Please enter your full name.';
  if (trimmed.length > NAME_MAX_LENGTH) return `Name must be ${NAME_MAX_LENGTH} characters or fewer.`;
  return '';
}

export function validateEmail(value = '') {
  const trimmed = String(value).trim();
  if (!trimmed) return 'Please enter your email address.';
  if (trimmed.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

export function validateMobile(value = '') {
  const trimmed = String(value).trim();
  if (!trimmed) return 'Please enter your mobile number.';
  if (!isValidIndianMobile(trimmed)) {
    return 'Please enter a valid 10-digit Indian mobile number.';
  }
  return '';
}

export function validateContact(preference, value = '') {
  return preference === 'email' ? validateEmail(value) : validateMobile(value);
}

export function validatePurpose(value = '') {
  if (!value) return 'Please select a purpose for your enquiry.';
  if (!PURPOSE_IDS.has(value)) return 'Please select a valid purpose for your enquiry.';
  return '';
}

export function validateMessage(value = '') {
  const trimmed = String(value).trim();
  if (!trimmed) return 'Please enter your message.';
  if (trimmed.length > MESSAGE_MAX_LENGTH) {
    return `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`;
  }
  return '';
}

/** Validates the whole enquiry and returns an object keyed by field name. */
export function validateEnquiry(values) {
  const errors = {};
  const nameError = validateName(values.name);
  if (nameError) errors.name = nameError;

  const purposeError = validatePurpose(values.purpose);
  if (purposeError) errors.purpose = purposeError;

  const contactError = validateContact(values.contactPreference, values.contact);
  if (contactError) errors.contact = contactError;

  const messageError = validateMessage(values.message);
  if (messageError) errors.message = messageError;

  return errors;
}

/** Field-level validation for live re-checks after a field has been touched. */
export function validateEnquiryField(field, values) {
  switch (field) {
    case 'name':
      return validateName(values.name);
    case 'purpose':
      return validatePurpose(values.purpose);
    case 'contact':
      return validateContact(values.contactPreference, values.contact);
    case 'message':
      return validateMessage(values.message);
    default:
      return '';
  }
}
