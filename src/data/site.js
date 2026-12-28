/**
 * Central site configuration — brand, navigation, footer, enquiry options and
 * pending-information placeholders.
 * Pending client values are intentionally `null` so the UI renders honest
 * placeholders instead of invented details.
 */

export const siteConfig = {
  name: 'KLYVEN',
  tagline: 'Technology. Innovation. Possibilities.',
  supportingStatement: 'Building technology that moves businesses forward.',
  footerStatement: 'Building digital solutions for a smarter tomorrow.',
  footerNote: 'Designed to innovate. Built to make a difference.',
  copyright: '© 2026 KLYVEN. All Rights Reserved.',
  /**
   * Official logo assets:
   * Client-supplied files currently in `public/assets/images/logo/` are
   * `klyven-logo-icon.jpeg` and `klyven-logo-full.jpeg` — both have solid
   * black/dark backgrounds and cannot sit on the white theme unmodified.
   * They are NOT enabled. Once transparent PNG exports exist at the paths in
   * `LOGO_PATHS` below, set this flag to `true`; `Logo` switches to the
   * unmodified `<img>` automatically (no component changes needed).
   */
  logoAssetsProvided: false,
};

export const LOGO_PATHS = {
  icon: '/assets/images/logo/klyven-logo-icon.png',
  full: '/assets/images/logo/klyven-logo-full.png',
};

/** Primary navigation (exact labels). */
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Refund Policy', to: '/refund-policy' },
  { label: 'Contact Us', to: '/contact' },
];

/** Footer quick links (primary navigation + About KLYVEN). */
export const FOOTER_QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About KLYVEN', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Refund Policy', to: '/refund-policy' },
  { label: 'Contact Us', to: '/contact' },
];

export const FOOTER_OTHER_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Refund Policy', to: '/refund-policy' },
  { label: 'Support', to: '/support' },
];

/** Official contact details are pending from the client. Never invent them. */
export const CONTACT_INFO = {
  pendingLabel: 'To be announced',
  address: null,
  mobile: null,
  email: null,
};

/** Social URLs are pending. Items with `href: null` render as non-link pending markers. */
export const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: null },
  { id: 'instagram', label: 'Instagram', href: null },
  { id: 'facebook', label: 'Facebook', href: null },
  { id: 'whatsapp', label: 'WhatsApp', href: null },
];

/**
 * Official WhatsApp number (digits with country code, e.g. "9198XXXXXXXX").
 * Pending: while null, the floating WhatsApp control explains that the number
 * is coming soon instead of opening a dead link.
 */
export const WHATSAPP_NUMBER = null;

/** Enquiry form purpose options (exact labels). */
export const ENQUIRY_PURPOSES = [
  { id: 'product', label: 'Product Enquiry' },
  { id: 'service', label: 'Service Enquiry' },
  { id: 'pricing', label: 'Pricing Information' },
  { id: 'technical-support', label: 'Technical Support' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'other', label: 'Other' },
];

export function getPurposeLabel(id) {
  return ENQUIRY_PURPOSES.find((purpose) => purpose.id === id)?.label ?? '';
}

/** Contact preference options — the contact field adapts to the choice. */
export const CONTACT_PREFERENCES = [
  { id: 'mobile', label: 'Mobile Number' },
  { id: 'email', label: 'Email Address' },
];

/** Simulated wait before the frontend-only success demonstration. */
export const FORM_DEMO_DELAY_MS = 900;

/** Privacy Policy / Terms & Conditions — notice-only pages until KLYVEN supplies the legal text. */
export const LEGAL_PAGES = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    intro: 'How KLYVEN handles information shared through this website.',
    noticeTitle: 'Official Privacy Policy coming soon',
    noticeBody:
      'The official Privacy Policy content is pending from KLYVEN and will be published on this page once it is supplied. No legal terms have been drafted, assumed or substituted.',
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    intro: "The terms that apply to the use of KLYVEN's website and services.",
    noticeTitle: 'Official Terms & Conditions coming soon',
    noticeBody:
      'The official Terms & Conditions content is pending from KLYVEN and will be published on this page once it is supplied. No legal terms have been drafted, assumed or substituted.',
  },
};

/** Support page quick-routing cards (no service levels, hours or channels are invented). */
export const SUPPORT_OPTIONS = [
  {
    id: 'technical',
    title: 'Technical Support',
    text: 'Have a question about using a KLYVEN product or service? Start a technical support enquiry.',
    icon: 'LifeBuoy',
    accent: 'blue',
    ctaLabel: 'Start a Technical Support Enquiry',
    to: '/contact?purpose=technical-support',
  },
  {
    id: 'product',
    title: 'Product & Pricing Questions',
    text: 'Need details about a product, its plans or renewal charges before you decide?',
    icon: 'Package',
    accent: 'cyan',
    ctaLabel: 'Ask About a Product',
    to: '/contact?purpose=product',
  },
  {
    id: 'feedback',
    title: 'Feedback & Suggestions',
    text: 'Have an idea or feedback that could help us improve? We would like to hear it.',
    icon: 'MessageSquareText',
    accent: 'violet',
    ctaLabel: 'Share Feedback',
    to: '/contact?purpose=feedback',
  },
];

/** Contact page helper links. */
export const CONTACT_QUICK_LINKS = [
  { label: 'Explore Products', to: '/products' },
  { label: 'View Pricing', to: '/pricing' },
  { label: 'Visit Support', to: '/support' },
];
