/**
 * Homepage content — hero, value strip and promo slider.
 * Slider slides live here so promotional copy can be updated in one place.
 */

export const HERO_CONTENT = {
  badge: 'KLYVEN',
  tagline: 'Technology. Innovation. Possibilities.',
  headline: {
    lead: 'Building technology that ',
    highlight: 'moves businesses forward.',
  },
  paragraphs: [
    'At KLYVEN, we believe technology should do more than just simplify tasks. It should create opportunities, solve meaningful problems and make businesses more efficient.',
    'We develop innovative digital products and provide technology services that help individuals, startups and businesses transform their ideas into reality.',
  ],
  closing: 'Explore our products. Discover our services. Build the future with KLYVEN.',
  primaryCta: { label: 'Explore Products', to: '/products' },
  secondaryCta: { label: 'Discover Services', to: '/services' },
};

export const VALUE_STRIP = [
  {
    icon: 'Package',
    title: '7 Core Products',
    text: 'Software built around real business operations',
  },
  {
    icon: 'Layers',
    title: '7 Technology Services',
    text: 'From first idea to a reliable digital solution',
  },
  {
    icon: 'BadgeIndianRupee',
    title: 'Transparent Pricing',
    text: 'Clear plan prices and clearly stated renewals',
  },
  {
    icon: 'HeartHandshake',
    title: 'Long-Term Thinking',
    text: 'Lasting relationships through reliable products and support',
  },
];

export const SLIDES = [
  {
    id: 'products',
    visual: 'products',
    accent: 'cyan',
    eyebrow: 'Our Products',
    headline: 'Technology designed for real-world challenges.',
    description:
      'Discover our range of digital products developed to simplify business operations, improve productivity and deliver smarter experiences.',
    cta: { label: 'Explore Products', to: '/products' },
  },
  {
    id: 'services',
    visual: 'services',
    accent: 'blue',
    eyebrow: 'Our Services',
    headline: 'Your ideas. Our technology.',
    description:
      'From custom software development to modern web applications, we help turn business requirements into reliable digital solutions.',
    cta: { label: 'Explore Services', to: '/services' },
  },
  {
    id: 'vision',
    visual: 'vision',
    accent: 'violet',
    eyebrow: 'Our Vision',
    headline: 'Innovation starts with a problem worth solving.',
    description:
      'We aim to make useful technology accessible, practical and impactful for businesses of every size.',
    cta: { label: 'About KLYVEN', to: '/about' },
  },
];

/** Autoplay interval for the promo slider (ms). Each slide visible ~1.5s, transition ~0.75s. */
export const SLIDER_AUTOPLAY_MS = 1500;

/** Featured products shown on the homepage (full catalogue lives in `products.js`). */
export const FEATURED_PRODUCT_SLUGS = ['salon-crm', 'retail-pos', 'ai-assistant'];

/**
 * Homepage preview section headings and intros.
 * The values, vision focus points, product and service details themselves come
 * from `about.js`, `products.js` and `services.js` so there is one source.
 */
export const HOME_SECTIONS = {
  about: {
    eyebrow: 'About KLYVEN',
    title: { lead: 'Technology that ', highlight: 'moves businesses forward.' },
    text: 'KLYVEN is a technology-driven company focused on developing software products and delivering innovative digital solutions. We build practical tools that help individuals, startups and businesses turn ideas into reality.',
    secondaryCta: { label: 'Our Vision', to: '/about#vision' },
  },
  vision: {
    eyebrow: 'Our Vision',
    title: 'Creating a Smarter Digital Future',
    text: 'Innovation starts with a problem worth solving. We aim to make useful technology accessible, practical and impactful for businesses of every size.',
    cta: { label: 'More About KLYVEN', to: '/about' },
  },
  products: {
    eyebrow: 'Featured Products',
    title: 'Software built around real business operations',
    text: 'A closer look at a few of our core products — with clear plans, confirmed prices and separately stated renewal charges.',
  },
  services: {
    eyebrow: 'Our Services',
    title: 'Technology services that bring ideas to life',
    text: 'From custom software development to technical consultation, we help turn business requirements into reliable digital solutions.',
  },
  whyChoose: {
    eyebrow: 'Why Choose KLYVEN',
    title: 'What makes us different?',
    text: 'Five principles shape how we think, build and work with businesses.',
  },
  contact: {
    eyebrow: 'Contact Us',
    title: "Let's build something together.",
    text: 'Have a question, business requirement or product enquiry? We would love to hear from you.',
  },
};
