/**
 * Formats an amount as Indian Rupees with Indian digit grouping.
 * Single formatting entry point used by every pricing display; amounts
 * themselves are defined only in `src/data/pricing.js`.
 */
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export default function formatCurrency(amount) {
  return inrFormatter.format(amount);
}
