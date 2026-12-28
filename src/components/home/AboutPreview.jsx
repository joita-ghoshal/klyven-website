import { ArrowRight, Compass } from 'lucide-react';
import Eyebrow from '../common/Eyebrow.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import IconBubble from '../common/IconBubble.jsx';
import { HOME_SECTIONS, VALUE_STRIP } from '../../data/home.js';
import { siteConfig } from '../../data/site.js';
import getIcon from '../../utils/icons.js';
import './AboutPreview.css';

const TONES = ['cyan', 'blue', 'violet', 'cyan'];

export default function AboutPreview() {
  const { about } = HOME_SECTIONS;

  return (
    <section className="about-preview section" aria-labelledby="about-preview-title">
      <div className="container about-preview__inner">
        <Reveal className="about-preview__copy">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 id="about-preview-title" className="about-preview__title">
            {about.title.lead}
            <span className="gradient-text">{about.title.highlight}</span>
          </h2>
          <p className="about-preview__text">{about.text}</p>
          <div className="about-preview__actions">
            <Button to="/about" icon={ArrowRight}>
              More About KLYVEN
            </Button>
            <Button
              to={about.secondaryCta.to}
              variant="secondary"
              icon={Compass}
              iconPosition="left"
            >
              {about.secondaryCta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal className="about-preview__visual" delay={140}>
          <div className="about-card">
            <span className="about-card__glow about-card__glow--a" aria-hidden="true" />
            <span className="about-card__glow about-card__glow--b" aria-hidden="true" />
            <div className="about-card__top">
              <p className="mini-label">
                <span className="about-card__dot" aria-hidden="true" />
                {siteConfig.name}
              </p>
              <p className="about-card__tagline">
                Technology. <span className="gradient-text">Innovation.</span> Possibilities.
              </p>
              <p className="about-card__statement">{siteConfig.supportingStatement}</p>
            </div>

            <ul className="about-card__pillars" aria-label="KLYVEN at a glance">
              {VALUE_STRIP.map((item, index) => (
                <li key={item.title} className="about-card__pillar">
                  <IconBubble
                    icon={getIcon(item.icon)}
                    tone={TONES[index % TONES.length]}
                    size="sm"
                  />
                  <span className="about-card__pillar-text">
                    <span className="about-card__pillar-title">{item.title}</span>
                    <span className="about-card__pillar-desc">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="about-card__foot">{siteConfig.footerStatement}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
