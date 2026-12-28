import {
  Boxes,
  Code2,
  Compass,
  Dumbbell,
  Globe,
  Globe2,
  GraduationCap,
  Lightbulb,
  Monitor,
  Plug,
  Rocket,
  Scissors,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Wallet,
  Workflow,
} from 'lucide-react';
import cx from '../../utils/cx.js';
import './SlideVisual.css';

/**
 * Decorative illustrations for the three promo slides.
 * Built from CSS + Lucide icons — no stock photos, no fake screenshots.
 */

const PRODUCT_TILES = [
  { name: 'Klyven Salon CRM', note: 'Complete salon management', icon: Scissors, tint: 'cyan', wide: true },
  { name: 'Klyven AI Assistant', note: 'AI-powered business support', icon: Sparkles, tint: 'violet', wide: true },
  { name: 'Klyven Retail POS', note: 'Billing & inventory', icon: Store, tint: 'blue' },
  { name: 'Klyven Gym Manager', note: 'Membership & fitness', icon: Dumbbell, tint: 'cyan' },
  { name: 'Klyven EduManage', note: 'Institute management', icon: GraduationCap, tint: 'violet' },
  { name: 'Klyven Inventory', note: 'Stock & warehouse management', icon: Boxes, tint: 'blue', wide: true },
  { name: 'Klyven Pay', note: 'Payments & transaction monitoring', icon: Wallet, tint: 'cyan', wide: true },
];

function ProductsVisual() {
  return (
    <ul className="sv-bento">
      {PRODUCT_TILES.map((tile) => {
        const Icon = tile.icon;
        return (
          <li
            key={tile.name}
            className={cx('sv-tile', tile.wide && 'sv-tile--wide', `sv-tint-${tile.tint}`)}
          >
            <span className="sv-tile__icon">
              <Icon strokeWidth={1.9} />
            </span>
            <span className="sv-tile__text">
              <strong>{tile.name}</strong>
              {tile.wide ? <span>{tile.note}</span> : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

const SERVICE_STEPS = [
  { title: 'Discover', note: 'Understand your requirement', icon: Compass, tint: 'cyan' },
  { title: 'Design & Build', note: 'Software shaped around your workflow', icon: Code2, tint: 'blue' },
  { title: 'Launch & Support', note: 'Reliable delivery and long-term care', icon: Rocket, tint: 'violet' },
];

const SERVICE_CHIPS = [
  { label: 'Web Apps', icon: Globe },
  { label: 'Mobile Apps', icon: Smartphone },
  { label: 'Desktop Apps', icon: Monitor },
  { label: 'Automation', icon: Workflow },
  { label: 'APIs', icon: Plug },
];

function ServicesVisual() {
  return (
    <div className="sv-services">
      <div className="sv-services__panel" />
      <div className="sv-services__card">
        <div className="sv-services__head">
          <div>
            <p className="sv-services__label">From idea to solution</p>
            <p className="sv-services__title">How we build with you</p>
          </div>
          <span className="sv-services__badge">7 services</span>
        </div>

        <ol className="sv-services__steps">
          {SERVICE_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className={cx('sv-step', `sv-tint-${step.tint}`)}>
                <span className="sv-step__icon">
                  <Icon strokeWidth={1.9} />
                </span>
                <span className="sv-step__text">
                  <strong>{step.title}</strong>
                  <span>{step.note}</span>
                </span>
                <span className="sv-step__num">{String(index + 1).padStart(2, '0')}</span>
              </li>
            );
          })}
        </ol>

        <ul className="sv-services__chips">
          {SERVICE_CHIPS.map((chip) => {
            const Icon = chip.icon;
            return (
              <li key={chip.label}>
                <Icon strokeWidth={1.9} />
                {chip.label}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

const VISION_CHIPS = [
  { label: 'Global products', icon: Globe2, tint: 'blue' },
  { label: 'AI & emerging tech', icon: Lightbulb, tint: 'violet' },
  { label: 'Digital transformation', icon: TrendingUp, tint: 'cyan' },
];

function VisionVisual() {
  return (
    <div className="sv-vision">
      <div className="sv-vision__orb">
        <span className="sv-vision__ring sv-vision__ring--outer" />
        <span className="sv-vision__ring sv-vision__ring--mid" />
        <span className="sv-vision__ring sv-vision__ring--inner" />
        <span className="sv-vision__core">
          <Sparkles strokeWidth={1.7} />
        </span>
      </div>
      <ul className="sv-vision__chips">
        {VISION_CHIPS.map((chip) => {
          const Icon = chip.icon;
          return (
            <li key={chip.label} className={cx('sv-chip', `sv-tint-${chip.tint}`)}>
              <Icon strokeWidth={1.9} />
              {chip.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function SlideVisual({ variant }) {
  return (
    <div className="sv" aria-hidden="true">
      {variant === 'products' ? <ProductsVisual /> : null}
      {variant === 'services' ? <ServicesVisual /> : null}
      {variant === 'vision' ? <VisionVisual /> : null}
    </div>
  );
}
