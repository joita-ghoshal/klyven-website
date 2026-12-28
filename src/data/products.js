/**
 * KLYVEN product catalogue.
 *
 *  - `PRODUCTS` — the 7 primary products. Names, descriptions and key features
 *    are exactly as supplied by KLYVEN. Pricing lives in `pricing.js`; each
 *    product only references its plan group via `pricingCategory`.
 *  - `ADDITIONAL_OFFERINGS` — 4 further offerings. Only the supplied names /
 *    wording are shown; specifications are pending and pricing is "on enquiry".
 */

export const PRODUCTS = [
  {
    slug: 'salon-crm',
    name: 'KLYVEN Salon CRM',
    category: 'Salon Management',
    description: 'Complete salon management system.',
    features: [
      'Appointment management',
      'Billing and GST invoices',
      'Staff management',
      'Inventory management',
      'Customers',
      'Online appointment booking',
      'WhatsApp integration',
      'PDF generation',
    ],
    pricingCategory: 'salon-crm',
    icon: 'Scissors',
    accent: 'violet',
    visual: 'salon',
  },
  {
    slug: 'retail-pos',
    name: 'KLYVEN Retail POS',
    category: 'Retail Billing & Inventory',
    description: 'Smart retail billing and inventory software.',
    features: [
      'Barcode billing',
      'Stock management',
      'Purchase and sales',
      'Customer management',
      'Business reports',
    ],
    pricingCategory: 'standard',
    icon: 'Store',
    accent: 'cyan',
    visual: 'retail',
  },
  {
    slug: 'gym-manager',
    name: 'KLYVEN Gym Manager',
    category: 'Fitness & Membership',
    description: 'Membership and fitness business management.',
    features: [
      'Member registration',
      'Membership renewals',
      'Attendance tracking',
      'Payment tracking',
      'Trainer management',
    ],
    pricingCategory: 'standard',
    icon: 'Dumbbell',
    accent: 'blue',
    visual: 'gym',
  },
  {
    slug: 'edumanage',
    name: 'KLYVEN EduManage',
    category: 'Education Management',
    description: 'Educational institution management (institute management ERP offering).',
    features: [
      'Student management',
      'Fees management',
      'Attendance',
      'Examination records',
      'Parent communication',
    ],
    pricingCategory: 'standard',
    icon: 'GraduationCap',
    accent: 'violet',
    visual: 'edu',
  },
  {
    slug: 'inventory',
    name: 'KLYVEN Inventory',
    category: 'Warehouse & Stock',
    description: 'Inventory and warehouse management.',
    features: [
      'Stock tracking',
      'Supplier management',
      'Purchase orders',
      'Low-stock notifications',
      'Inventory reports',
    ],
    pricingCategory: 'standard',
    icon: 'Boxes',
    accent: 'cyan',
    visual: 'inventory',
  },
  {
    slug: 'pay',
    name: 'KLYVEN Pay',
    category: 'Payments & Reconciliation',
    description: 'Payment management and transaction monitoring interface.',
    features: [
      'Payment tracking',
      'Transaction reconciliation',
      'Payment status monitoring',
      'Reports and analytics',
    ],
    pricingCategory: 'standard',
    icon: 'Wallet',
    accent: 'blue',
    visual: 'pay',
  },
  {
    slug: 'ai-assistant',
    name: 'KLYVEN AI Assistant',
    category: 'AI & Customer Support',
    description: 'AI-powered customer support and business assistant.',
    features: [
      'Business knowledge chatbot',
      'Customer enquiries',
      'Automated responses',
      'Knowledge base integration',
    ],
    pricingCategory: 'standard',
    icon: 'Bot',
    accent: 'violet',
    visual: 'ai',
  },
];

/**
 * Additional product offerings — specifications pending.
 * These are NOT part of the standard plan group; pricing is "on enquiry".
 */
export const ADDITIONAL_OFFERINGS = [
  {
    slug: 'super-distribution-software',
    name: 'Super & Distribution Software',
    note: 'Detailed specifications pending.',
    pricingLabel: 'Pricing on enquiry',
    icon: 'Truck',
    accent: 'cyan',
  },
  {
    slug: 'order-collection-hub',
    name: 'Order and Collection Hub Software',
    note: 'Detailed specifications pending.',
    pricingLabel: 'Pricing on enquiry',
    icon: 'ClipboardList',
    accent: 'blue',
  },
  {
    slug: 'billing-software',
    name: 'Billing Software',
    note: 'Detailed specifications pending.',
    pricingLabel: 'Pricing on enquiry',
    icon: 'Receipt',
    accent: 'violet',
  },
  {
    slug: 'payment-gateway',
    name: 'Payment Gateway with 0% charges',
    note: 'Detailed specifications pending.',
    pricingLabel: 'Pricing on enquiry',
    icon: 'CreditCard',
    accent: 'cyan',
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((product) => product.slug === slug) ?? null;
}

export function getOfferingBySlug(slug) {
  return ADDITIONAL_OFFERINGS.find((offering) => offering.slug === slug) ?? null;
}

/** Resolves a query-param slug to the display name of a product or offering. */
export function getProductOptionName(slug) {
  return getProductBySlug(slug)?.name ?? getOfferingBySlug(slug)?.name ?? '';
}

/** True when `slug` is one of the 7 primary products or 4 additional offerings. */
export function isKnownProductSlug(slug) {
  return Boolean(getProductBySlug(slug) || getOfferingBySlug(slug));
}
