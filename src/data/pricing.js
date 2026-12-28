/**
 * CONFIRMED KLYVEN PRICING — the single source of truth for every price and
 * renewal amount shown on the website.
 *
 * Products page, Product details modal, Pricing page and homepage featured
 * cards all read from this file through `getProductPricing()` /
 * `getGroupPricing()` in `src/utils/pricing.js`. Product data only references
 * a plan group id (`pricingCategory`) — never its own numbers.
 *
 * Rules:
 *  - Do not add any other monetary amount anywhere in the UI.
 *  - Renewal is always displayed as a distinct line, separate from the
 *    purchase price (never merged with a multi-year plan price).
 *  - Pending commercial items (customisation, subscriptions, extra services)
 *    carry NO amounts and are rendered as "On enquiry".
 */

export const CURRENCY = 'INR';

/** Confirmed purchase plans and renewal charge per product group. */
export const PLAN_GROUPS = {
  'salon-crm': {
    id: 'salon-crm',
    name: 'KLYVEN Salon CRM',
    badge: 'Salon CRM plan',
    summary: 'Complete salon management system.',
    plans: [
      { id: 'salon-1-year', validity: '1 Year', price: 3999 },
      { id: 'salon-3-years', validity: '3 Years', price: 6999 },
    ],
    renewal: 800,
    renewalPeriod: 'year',
  },
  standard: {
    id: 'standard',
    name: 'Other KLYVEN Products',
    badge: 'Standard plan',
    summary: 'One straightforward plan for every other primary KLYVEN product.',
    plans: [{ id: 'standard-1-year', validity: '1 Year', price: 4999 }],
    renewal: 800,
    renewalPeriod: 'year',
  },
};

/** Required supporting statement on the Pricing page. */
export const PRICING_STATEMENT = 'No hidden surprises. Clear pricing. Clear communication.';

/**
 * Additional pricing information — deliberately NO amounts.
 * Shown on the Pricing page as "On enquiry" only.
 */
export const ADDITIONAL_PRICING_INFO = [
  {
    id: 'customisation',
    title: 'Customisation charges',
    text: 'Changes tailored to your specific requirements are quoted individually.',
    priceLabel: 'On enquiry',
  },
  {
    id: 'subscriptions',
    title: 'Subscription possibilities',
    text: 'Monthly or yearly subscription options can be discussed for your requirement.',
    priceLabel: 'On enquiry',
  },
  {
    id: 'additional-services',
    title: 'Additional service pricing',
    text: 'Pricing for additional services is shared based on the scope of work.',
    priceLabel: 'On enquiry',
  },
];
