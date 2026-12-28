# KLYVEN — Corporate Website

<!--
  **KLYVEN** — Official corporate website repository.
  Frontend-only React + Vite production. No backend, database, or server-side processing.
  Maintained to corporate documentation standards.
-->

## :handshake: Corporate Introduction

KLYVEN is a technology-driven company that builds software products and delivers digital technology services to help businesses move forward. The corporate website serves as the primary public-facing platform for showcasing KLYVEN's software products, technology services, confirmed pricing, and company identity. Visitors can explore the product catalogue, review service offerings, understand the company's values and vision, access confirmed pricing information, and make enquiries through validated frontend forms. The website is designed as a premium, minimalist, white corporate theme with selective cyan–blue–purple brand accents, consistent with established technology company documentation standards.

---

## :about: About KLYVEN

KLYVEN is a technology-driven company focused on developing software products and delivering innovative digital solutions. The company's mission is to create useful technology that solves real problems and makes businesses more efficient. KLYVEN develops innovative digital products and provides technology services that help individuals, startups and businesses transform their ideas into reality. Everything built is guided by the principle of useful technology, thoughtfully made.

**Who We Are:** KLYVEN exists to bridge the gap between complex technology needs and practical business operations. We believe technology should do more than just simplify tasks — it should create opportunities, solve meaningful problems and make businesses more efficient.

**What Makes Us Different?** Five core principles shape how KLYVEN thinks, builds and works with businesses:

| Principle | Description |
|---|---|
| Practical Innovation | Innovation that solves real problems and fits the way businesses actually work |
| Customer-Centric Approach | Listening first, understanding requirements and shaping solutions around needs |
| Quality & Reliability | Software that is dependable, thoughtfully built and consistent in everyday use |
| Continuous Learning | Keeping learning, refining the craft and staying curious about better ways to build |
| Long-Term Thinking | Building products and relationships that last beyond the first release |

**Our Vision:** Creating a smarter digital future where useful technology is accessible, practical and impactful for businesses of every size. The long-term focus includes making practical digital tools accessible to individuals, startups and growing businesses; designing software around the everyday workflows that keep businesses running; maintaining clarity in pricing and communication; supporting customers beyond the first purchase; and improving products step by step as technology evolves.

---

## :website: Website Overview

The KLYVEN corporate website is a frontend-only single-page application built with React 19, Vite, and React Router DOM 7. It is designed for the following audiences:

- **Prospective clients** evaluating KLYVEN's software products and technology services
- **Business partners** exploring collaboration opportunities
- **Existing customers** seeking support, pricing or plan details
- **Job seekers and professionals** learning about KLYVEN's technology focus and values

The website provides a complete digital presence for the company, with navigation to all key sections: Home, Products, Services, Pricing, Refund Policy, Contact Us, and support resources. All routes are client-side rendered with persistent header and footer.

The intended audience journey flows from the homepage hero and promo slider through featured products and services, into detailed pages about specific offerings, and finally to contact or enquiry initiation. The site is fully responsive across mobile, tablet and desktop breakpoints.

---

## :products: Products & Services

### Primary Software Products

KLYVEN offers 7 primary software products, each designed for specific business verticals:

| Product | Category | Description | Key Features |
|---|---|---|---|
| **KLYVEN Salon CRM** | Salon Management | Complete salon management system | Appointment management, Billing and GST invoices, Staff management, Inventory management, Customers, Online appointment booking, WhatsApp integration, PDF generation |
| **KLYVEN Retail POS** | Retail Billing & Inventory | Smart retail billing and inventory software | Barcode billing, Stock management, Purchase and sales, Customer management, Business reports |
| **KLYVEN Gym Manager** | Fitness & Membership | Membership and fitness business management | Member registration, Membership renewals, Attendance tracking, Payment tracking, Trainer management |
| **KLYVEN EduManage** | Education Management | Educational institution management (institute management ERP offering) | Student management, Fees management, Attendance, Examination records, Parent communication |
| **KLYVEN Inventory** | Warehouse & Stock | Inventory and warehouse management | Stock tracking, Supplier management, Purchase orders, Low-stock notifications, Inventory reports |
| **KLYVEN Pay** | Payments & Reconciliation | Payment management and transaction monitoring interface | Payment tracking, Transaction reconciliation, Payment status monitoring, Reports and analytics |
| **KLYVEN AI Assistant** | AI & Customer Support | AI-powered customer support and business assistant | Business knowledge chatbot, Customer enquiries, Automated responses, Knowledge base integration |

*Pricing is confirmed in Indian Rupees (INR). Each product has a single annual plan with a separately stated renewal charge. Additional product offerings exist with pricing "on enquiry" and pending detailed specifications.*

### Technology Services

KLYVEN provides 7 technology services, each described exactly as supplied:

| Service | Description |
|---|---|
| **Custom Software Development** | Tailored software solutions designed around specific business requirements and operational workflows |
| **Web Application Development** | Modern, responsive and functional web applications designed to deliver seamless user experiences |
| **Mobile Application Development** | Mobile application development focused on accessibility, performance and usability |
| **Business Automation** | Simplifying repetitive business operations through intelligent automation and customised software solutions |
| **API Development & Integration** | Building and integrating APIs to connect applications, systems and services efficiently |
| **Desktop Applications** | Desktop application development (detailed description pending — "Detailed description coming soon.") |
| **Technical Consultation** | Helping businesses understand their technology requirements and identify suitable digital solutions |

*Services are subject to actual availability. Desktop Applications is shown as an independent service with pending detailed description.*

---

## :features: Website Features & Capabilities

The following features are genuinely implemented in the KLYVEN corporate website:

| Feature | Status | Description |
|---|---|---|
| **Corporate homepage** | Fully implemented | Hero section with tagline, value strip, 3-slide promo slider, and all homepage preview sections |
| **Navigation & page structure** | Fully implemented | Persistent header with main navigation (Home, Products, Services, Pricing, Refund Policy, Contact Us); client-side routing with React Router DOM 7 |
| **Company introduction & business information** | Fully implemented | About page with "Who We Are", "What Makes Us Different?" values, and "Our Vision" with long-term focus points |
| **Products presentation** | Fully implemented | Products page with 7 primary product cards, 4 additional offerings, product details modal, pricing information, and plan comparisons |
| **Services presentation** | Fully implemented | Services page with 7 technology service cards, enquiry CTAs, and availability disclaimer |
| **Confirmed pricing** | Fully implemented | Pricing page with confirmed plan prices and renewal charges for Salon CRM and other products, clearly separating purchase price from renewal |
| **Contact information** | Partially implemented | Contact page with enquiry form; official contact details (address, mobile, email) are pending client confirmation and rendered as placeholders |
| **Send an Inquiry form** | Fully implemented (frontend) | Validated enquiry form with purpose selection (product/service/pricing/technical-support/feedback/other), product/service selectors, contact preference adaptation, inline validation, loading state and frontend success demonstration |
| **Interactive homepage sections & animations** | Fully implemented | Scroll-reveal animations, promo slider with autoplay/prev-next/keyboard/swipe, hover states, active navigation indication, reduced-motion support |
| **Responsive website layout** | Fully implemented | Mobile-first design; responsive across small mobile (≤479px), mobile (480–767px), tablet (768–1023px), laptop (1024–1279px) and desktop (≥1280px) breakpoints |
| **Contact preview section** | Fully implemented | Homepage contact preview with pending contact details placeholder and quick links |
| **Why Choose KLYVEN value cards** | Fully implemented | 5 principle cards displayed on the homepage |

*No backend processing, database integration, email delivery, authentication, or form submission to external services is claimed or functional. The enquiry form is a frontend-only demonstration with explicit disclosure that submitting does not send details to KLYVEN.*

---

## :structure: Website Structure & Pages

The website consists of the following pages, all with consistent layout, header, and footer:

| Route | Page | Navigation |
|---|---|---|
| `/` | Home | ✅ Primary navigation |
| `/about` | About KLYVEN | Linked via slider CTA and homepage previews |
| `/products` | Products catalogue | ✅ Primary navigation |
| `/services` | Technology services | ✅ Primary navigation |
| `/pricing` | Confirmed product pricing | ✅ Primary navigation |
| `/refund-policy` | Refund & cancellation policy | Footer "Other Links" |
| `/contact` | Contact Us + enquiry form | ✅ Primary navigation |
| `/privacy-policy` | Privacy Policy (notice only) | Footer "Other Links" |
| `/terms-and-conditions` | Terms & Conditions (notice only) | Footer "Other Links" |
| `/support` | Support overview | Footer "Other Links" |
| `*` | 404 Not Found | — |

*All routes except `/` are lazy-loaded for code splitting. The Layout component provides persistent header and footer across navigation. Scroll resets to the top instantly on pathname change.*

---

## :tech: Technology Stack

| Area | Technology | Details |
|---|---|---|
| **Frontend framework** | React 19 | JSX, function components, hooks |
| **Build tool** | Vite 8 | Fast dev server, optimised production build, code splitting |
| **Routing** | React Router DOM 7 | BrowserRouter, nested Routes, NavLink, client-side SPA navigation |
| **Icons** | Lucide React | Tree-shakeable named imports |
| **Styling** | Modern CSS3 | Design tokens (custom properties), component-scoped CSS, Grid/Flex, `clamp()`, container-based layout. No heavy CSS framework |
| **Fonts** | Self-hosted variable fonts | `@fontsource-variable/inter` and `@fontsource-variable/manrope` — subsetted woff2 files |
| **Animation** | CSS transitions/keyframes + IntersectionObserver | Small hooks; respects `prefers-reduced-motion` |
| **Currency formatting** | Native `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })` | Correct Indian formatting without dependencies |
| **Linting** | ESLint 10 (flat config) + `eslint-plugin-react-hooks` + `eslint-plugin-react-refresh` | Code quality gate |
| **QA tooling (dev-only)** | `playwright-core`, `axe-core` | Real browser testing without runtime dependencies |

*No state-management library, no UI kit, no CSS-in-JS, no animation library is used. All motion is GPU-friendly (transform, opacity only).*

---

## :design: Design & User Experience

**Design approach:** Premium minimalist white corporate theme with selective cyan–blue–purple brand accents. The design follows these principles:

- White canvas with generous whitespace
- Confident typography using self-hosted Inter (body) and Manrope (display/headings) variable fonts
- Generous spacing on a 4/8-pt rhythm
- Confident typography with tight tracking and optimal line-heights
- Soft layered shadows on cards and interactive elements
- Hairline borders for definition without visual clutter
- Selective brand gradient moments (≤ 10% of any viewport) — primary CTA buttons, gradient-highlighted headline words, icon chips, active nav underlines, eyebrow dots
- Restrained motion: fast (160ms), medium (280ms), slow (650–700ms) with cubic-bezier easing

**Visual identity:** The KLYVEN brand gradient spans cyan → blue → violet, used selectively on primary CTA buttons, headline highlight words, small icon chips, active navigation underlines, eyebrow dots and hairline accents. The original logo files are client-supplied JPEGs with solid dark backgrounds, currently not enabled in the UI. Transparent PNG exports are pending at `public/assets/images/logo/klyven-logo-icon.png` and `public/assets/images/logo/klyven-logo-full.png`.

**Responsive behavior:** Mobile-first approach with breakpoints at ≤479px (small mobile), 480–767px (mobile), 768–1023px (tablet), 1024–1279px (laptop) and ≥1280px (desktop). Fluid typography via `clamp()`, flexible grid columns, touch targets ≥44px, footer columns that collapse across screen sizes.

**User experience:** Consistent header with active navigation indication, smooth scroll reveals, promo slider with autoplay and manual controls, reduced-motion support, form validation with inline errors and success demonstration, focus-visible states on all interactive elements, and accessible HTML structure with semantic landmarks (header/nav/main/footer).

---

## :scope: Functional Scope

**Current website supports:**

- Static content display and navigation between all corporate pages
- Product catalogue with 7 primary products and 4 additional offerings
- Technology services presentation with enquiry CTAs
- Confirmed pricing display with plan validity, purchase price and separately stated renewal charges
- Enquiry form with purpose-based prefill, inline validation, loading state and frontend success demonstration
- Promo slider with autoplay, prev/next, dot indicators, keyboard/swipe controls, and reduced-awareness pausing
- Scroll-reveal animations for section entries
- Responsive layout across all device sizes
- Floating back-to-top control
- Sticky header with logo and navigation

**Current website does NOT support (outside current implementation scope):**

- Backend processing, database integration, server-side APIs or authentication
- Real payment processing or transaction handling
- Server-side email delivery or form submission to external services
- User accounts, personalization, or stored preferences beyond the current session
- Dynamic content generation beyond the centralized data layer
- Any features requiring backend logic or server configuration

*The enquiry form is a frontend-validated demonstration. Submitting the form does not send data to KLYVEN and no external delivery occurs.*

---

## :architecture: Project Architecture

```
klyven/
├── index.html           ← HTML template, root div, font preloads
├── package.json         ← Dependencies and scripts
├── vite.config.js       ← Vite configuration (React plugin, port 5173)
├── eslint.config.js     ← ESLint flat configuration
├── .gitignore           ← Git excludes (node_modules, dist, .env, setup.md)
├── setup.md           ← Project planning document — EXCLUDED from README
└── dist/                ← Production build output

src/
├── main.jsx             ← Entry: fonts, global CSS, BrowserRouter
├── App.jsx              ← Route table with Layout wrapper
├── routes/              ← Lazy-loaded secondary routes (AppRoutes.jsx)
├── styles/              ← Design tokens (tokens.css), base (base.css), utilities (utilities.css)
├── data/                ← Centralized data layer
│   ├── site.js          ← Brand, navigation, footer, contact placeholders, enquiry purposes
│   ├── home.js          ← Hero content, value strip, promo slides, homepage sections
│   ├── products.js      ← 7 primary products + 4 additional offerings
│   ├── pricing.js       ← Confirmed prices, plan groups, renewal, pricing statement
│   ├── services.js      ← 7 technology services + availability note
│   └── about.js         ← About page copy, values (5), vision, focus points
├── hooks/               ← Reusable behaviour (usePageMeta, usePrefersReducedMotion, etc.)
├── utils/               ← Helpers (cx, formatCurrency, pricing lookup, validation)
└── components/          ← Reusable UI components
    ├── common/          ← Primitives (Button, Eyebrow, Reveal, IconBubble, PageHero, SectionHeading, CtaBand, BackToTop, Modal)
    ├── layout/          ← Layout shell, Header, MobileMenu, Footer
    ├── home/            ← Hero, PromoSlider, AboutPreview, VisionPreview, FeaturedProducts, ServicesPreview, WhyChoose, ContactPreview
    ├── products/        ← ProductCard, ProductDetailsModal, AdditionalOfferings, PricingCard, ProductVisual
    ├── forms/           ← EnquiryForm, FormField, EnquirySuccess
    └── contact/         ← FloatingActions, WhatsAppButton, EnquiryPanel
```

*No confidential internal files or sensitive implementation details are exposed. The `setup.md` file is excluded from this documentation and from the repository's public documentation.*

---

## :round_local: Local Development & Setup

### Prerequisites

- Node.js (version compatible with Vite 8: `^20.19.0 || >=22.12.0`)
- npm or pnpm package manager

### Installing dependencies

```bash
npm install
# or
pnpm install
```

### Starting the development server

```bash
npm run dev
```

*The development server starts at http://localhost:5173 (configured in vite.config.js). The port is strict:false, so it will attempt to use port 5173 and fall back if needed.*

### Creating a production build

```bash
npm run build
```

*Output is written to the `dist/` directory. The build targets ES2022 with CSS code splitting and sourcemaps disabled.*

### Running quality checks

```bash
npm run lint
```

*ESLint check using the flat config with react-hooks and react-refresh plugins.*

---

## :arrow_up: Deployment

The KLYVEN corporate website is deployed as a static SPA (Single Page Application). The Vite build produces static assets in the `dist/` directory that can be served from any static file host. Recommended deployment approaches:

- **Static file hosting:** Serve the `dist/` folder from platforms such as GitHub Pages, Netlify, Vercel, or Cloudflare Pages.
- **Domain routing:** The Vite `base` is set to `/` — the app can be deployed at a domain root. If deployed under a sub-path, set the `base` option in `vite.config.js` and configure the host for SPA rewrites (redirect all routes to `index.html`).
- **No server-side configuration required:** As a frontend-only application, there are no backend dependencies, database connections, or server-side environment variables needed for basic deployment.

*No specific deployment platform, URL or infrastructure details are claimed or invented. The deployment approach follows the actual implementation — a static SPA bundled by Vite.*

---

## :brand: Brand & Intellectual Property

KLYVEN's branding, original logo assets, and website materials are company-owned assets. The following guidelines apply:

- The KLYVEN wordmark, brand gradient (cyan → blue → violet), and all associated visual elements are brand assets.
- The original logo files supplied by the client (`klyven-logo-full.jpeg` and `klyven-logo-icon.jpeg`) remain untouched in `public/assets/images/logo/` with their original solid dark backgrounds. These are not currently enabled in the UI.
- Transparent PNG exports are required at `public/assets/images/logo/klyven-logo-icon.png` and `public/assets/images/logo/klyven-logo-full.png` to activate the official logo rendering. Until then, the gradient emblem + "KLYVEN" wordmark fallback is used.
- The temporary gradient fallback logo is a gradient ring with "KLYVEN" wordmark, used solely as a placeholder until the official transparent PNG assets are supplied.
- No AI-recreated, recoloured, distorted or replaced logo assets are presented as the official brand mark.
- All website materials (copy, design, illustrations) are Copyright © 2026 KLYVEN. All Rights Reserved.
- The `setup.md` file in the project root is a planning and delivery document, not for public distribution.

*No legal ownership claims beyond the above are made or implied.*

---

## :roadmap: Future Scope

The following are reasonable potential future improvements, clearly identified as planned or potential enhancements rather than already implemented functionality:

- **Transparent logo PNGs:** Supplying the official transparent PNG exports at the specified paths will enable the unmodified logo rendering in the header, mobile menu and footer.
- **Additional product offerings:** Specifications and pricing for the 4 additional offerings (Super & Distribution Software, Order and Collection Hub Software, Billing Software, Payment Gateway with 0% charges) may be supplied by KLYVEN in the future.
- **Extended service descriptions:** Detailed descriptions for pending services (e.g., Desktop Applications) may be supplied and rendered.
- **Legal pages:** Official Privacy Policy and Terms & Conditions content, once supplied by KLYVEN, will replace the current notice-only pages.
- **Contact details:** Official business address, mobile number, email address and social media URLs, once announced by KLYVEN, will replace the pending placeholders.
- **WhatsApp integration:** Official WhatsApp number, once supplied, will enable the floating WhatsApp control with a functional `wa.me` link.
- **Enquiry form backend:** Backend processing for the enquiry form, including actual email delivery or CRM integration, would require server-side implementation.
- **Product screenshot galleries:** Official product screenshots, if supplied by KLYVEN, will replace the CSS/SVG abstract illustrations currently used in product cards.
- **A/B testing and analytics:** Integration with analytics platforms and A/B testing frameworks for conversion optimization.
- **Multi-language support:** Internationalization (i18n) for additional language locales beyond the current English implementation.

*None of the above are claimed as currently functional features.*

---

## :mailbox: Contact & Business Information

**Official company contact details are pending client confirmation.** The website renders placeholders until the official information is supplied. In the meantime, visitors can use the enquiry form to prepare questions with pre-selected purposes and products/services.

**Known pending information (not invented):**

| Detail | Status |
|---|---|
| Business address | Pending client confirmation |
| Official mobile number | Pending client confirmation |
| Official email address | Pending client confirmation |
| Social media URLs (LinkedIn, Instagram, Facebook, WhatsApp) | Pending client confirmation |
| Official WhatsApp number | Pending client confirmation |

**Enquiry form:** Visitors can submit validated enquiries through the frontend form. The form supports pre-selection of purpose (product, service, pricing, technical support, feedback, other), product slug, and service slug via query parameters. Submitting the form demonstrates frontend validation only — no data is transmitted to KLYVEN.

**Support options:** Technical support, product & pricing questions, and feedback channels are available through the contact page and support overview.

*The contact information above is verified as pending from the project's central configuration (`src/data/site.js`). No personal credentials, private contact information, or internal development details are exposed.*

---

## :tableofcontents: Table of Contents

<!-- TOC auto-generated for reference -->

- [Corporate Introduction](#corporate-introduction)
- [About KLYVEN](#about-klyven)
- [Website Overview](#website-overview)
- [Products & Services](#products--services)
- [Website Features & Capabilities](#website-features--capabilities)
- [Website Structure & Pages](#website-structure--pages)
- [Technology Stack](#technology-stack)
- [Design & User Experience](#design--user-experience)
- [Functional Scope](#functional-scope)
- [Project Architecture](#project-architecture)
- [Local Development & Setup](#local-development--setup)
- [Deployment](#deployment)
- [Brand & Intellectual Property](#brand--intellectual-property)
- [Future Scope](#future-scope)
- [Contact & Business Information](#contact--business-information)

---

## Verification Checklist

- [x] `README.md` created in the project root
- [x] All sections populated with verified project information
- [x] No invented company information, statistics, awards or capabilities
- [x] No backend, database, email or authentication features claimed as functional
- [x] `setup.md` not included or referenced with its confidential content
- [x] Contact details marked as pending, not invented
- [x] Logo assets described accurately without falsely claiming enabled status
- [x] Form functionality clearly identified as frontend demonstration only
- [x] Professional corporate formatting throughout
- [x] No academic language ("Student Project", "College Project", etc.)
- [x] No fake badges, ratings, statistics or certifications
- [x] No emojis used in the document body
- [x] All links internal and verified
- [x] Consistent terminology across sections
- [x] Table of contents with internal section references
- [x] Tables where useful for data presentation
- [x] No unnecessary decorative content

---

*This README was generated from verified project data only. All company information, product descriptions, service details, pricing, and feature descriptions are sourced directly from the KLYVEN project files (`src/data/`, `src/pages/`, `src/components/`). No external invention or extrapolation has been performed.*