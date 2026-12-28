import {
  ArrowRight,
  ArrowUpRight,
  BadgeIndianRupee,
  HeartHandshake,
  Layers,
  Package,
} from 'lucide-react';
import Button from '../common/Button.jsx';
import Reveal from '../common/Reveal.jsx';
import HeroVisual from './HeroVisual.jsx';
import { HERO_CONTENT, VALUE_STRIP } from '../../data/home.js';
import './Hero.css';

const VALUE_ICONS = {
  Package,
  Layers,
  BadgeIndianRupee,
  HeartHandshake,
};

export default function Hero() {
  const { badge, tagline, headline, paragraphs, closing, primaryCta, secondaryCta } = HERO_CONTENT;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="hero__grid" />
        <span className="hero__glow hero__glow--a" />
        <span className="hero__glow hero__glow--b" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__badge hero-anim" style={{ '--d': '0ms' }}>
            <span className="hero__badge-name">{badge}</span>
            <span className="hero__badge-sep" aria-hidden="true" />
            <span className="hero__badge-tagline">{tagline}</span>
          </p>

          <h1 id="hero-title" className="hero__title hero-anim" style={{ '--d': '90ms' }}>
            {headline.lead}
            <span className="gradient-text">{headline.highlight}</span>
          </h1>

          <div className="hero__copy hero-anim" style={{ '--d': '170ms' }}>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="hero__closing">{closing}</p>
          </div>

          <div className="hero__actions hero-anim" style={{ '--d': '250ms' }}>
            <Button to={primaryCta.to} size="lg" icon={ArrowRight}>
              {primaryCta.label}
            </Button>
            <Button to={secondaryCta.to} size="lg" variant="secondary" icon={ArrowUpRight}>
              {secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="hero__visual hero-anim" style={{ '--d': '330ms' }}>
          <HeroVisual />
        </div>
      </div>

      <div className="container">
        <Reveal as="ul" className="hero__strip" delay={120} aria-label="KLYVEN at a glance">
          {VALUE_STRIP.map((item) => {
            const Icon = VALUE_ICONS[item.icon];
            return (
              <li key={item.title} className="hero__strip-item">
                <span className="hero__strip-icon" aria-hidden="true">
                  <Icon strokeWidth={1.9} />
                </span>
                <span className="hero__strip-text">
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </span>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
