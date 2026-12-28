/**
 * KLYVEN technology services (7).
 * Descriptions are exactly as supplied by KLYVEN. Desktop Applications is shown
 * as an independent service; its detailed description is pending, so only the
 * supplied "Detailed description coming soon." line is displayed.
 */

export const SERVICES = [
  {
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    description:
      'Tailored software solutions designed around your specific business requirements and operational workflows.',
    icon: 'CodeXml',
    accent: 'cyan',
  },
  {
    slug: 'web-application-development',
    name: 'Web Application Development',
    description:
      'Modern, responsive and functional web applications designed to deliver seamless user experiences.',
    icon: 'Globe',
    accent: 'blue',
  },
  {
    slug: 'mobile-application-development',
    name: 'Mobile Application Development',
    description:
      'Mobile application development focused on accessibility, performance and usability.',
    icon: 'Smartphone',
    accent: 'violet',
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    description:
      'Simplifying repetitive business operations through intelligent automation and customised software solutions.',
    icon: 'Workflow',
    accent: 'cyan',
  },
  {
    slug: 'api-development-integration',
    name: 'API Development & Integration',
    description:
      'Building and integrating APIs to connect applications, systems and services efficiently.',
    icon: 'Plug',
    accent: 'blue',
  },
  {
    slug: 'desktop-applications',
    name: 'Desktop Applications',
    description: null,
    pendingText: 'Detailed description coming soon.',
    icon: 'AppWindow',
    accent: 'violet',
  },
  {
    slug: 'technical-consultation',
    name: 'Technical Consultation',
    description:
      'Helping businesses understand their technology requirements and identify suitable digital solutions.',
    icon: 'Lightbulb',
    accent: 'cyan',
  },
];

/** Required availability note (verbatim). */
export const SERVICES_NOTE = 'Services listed here are subject to actual service availability.';

export function getServiceBySlug(slug) {
  return SERVICES.find((service) => service.slug === slug) ?? null;
}
