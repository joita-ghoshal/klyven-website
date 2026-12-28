import { ArrowRight, Sparkles } from 'lucide-react';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import Eyebrow from '../components/common/Eyebrow.jsx';
import Reveal from '../components/common/Reveal.jsx';
import IconBubble from '../components/common/IconBubble.jsx';
import Button from '../components/common/Button.jsx';
import CtaBand from '../components/common/CtaBand.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { ABOUT_PAGE } from '../data/about.js';
import { VALUE_STRIP } from '../data/home.js';
import getIcon from '../utils/icons.js';
import './AboutPage.css';

const { hero, whoWeAre, values, vision } = ABOUT_PAGE;
const PILLAR_TONES = ['cyan', 'blue', 'violet', 'cyan'];
const FOCUS_TONES = ['cyan', 'blue', 'violet', 'blue', 'cyan'];

export default function AboutPage() {
  usePageMeta('About KLYVEN — Who We Are, Values & Vision', hero.description);

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description}>
        <Button to="/products" icon={ArrowRight}>
          Explore Products
        </Button>
        <Button to="/services" variant="secondary">
          Discover Services
        </Button>
      </PageHero>

      {/* Who We Are ---------------------------------------------------------- */}
      <section className="about-who section" aria-labelledby="about-who-title">
        <div className="container about-who__inner">
          <Reveal className="about-who__copy">
            <Eyebrow>{whoWeAre.eyebrow}</Eyebrow>
            <h2 id="about-who-title" className="about-who__title">
              {whoWeAre.title}
            </h2>
            <div className="about-who__paragraphs">
              {whoWeAre.paragraphs.map((paragraph) => (
                <p key={paragraph} className="about-who__p">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="about-who__signoff">
              <Sparkles aria-hidden="true" strokeWidth={2} />
              <span>{whoWeAre.signoff}</span>
            </p>
          </Reveal>

          <Reveal className="about-who__side" delay={140}>
            <div className="about-pillars">
              <p className="mini-label">KLYVEN at a Glance</p>
              <ul className="about-pillars__grid">
                {VALUE_STRIP.map((item, index) => (
                  <li key={item.title} className="about-pillar">
                    <IconBubble
                      icon={getIcon(item.icon)}
                      tone={PILLAR_TONES[index % PILLAR_TONES.length]}
                      size="md"
                    />
                    <h3 className="about-pillar__title">{item.title}</h3>
                    <p className="about-pillar__text">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What Makes Us Different? -------------------------------------------- */}
      <section
        id="what-makes-us-different"
        className="about-values section section--soft"
        aria-labelledby="about-values-title"
      >
        <div className="container">
          <SectionHeading
            id="about-values-title"
            align="center"
            eyebrow="Our Values"
            title={values.title}
            description={values.description}
          />

          <div className="about-values__grid">
            {values.items.map((value, index) => (
              <Reveal
                as="article"
                key={value.id}
                delay={(index % 3) * 80}
                className="about-values__item"
              >
                <div className="value-card">
                  <span className="value-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <IconBubble icon={getIcon(value.icon)} tone={value.accent} size="lg" />
                  <h3 className="value-card__title">{value.title}</h3>
                  <p className="value-card__text">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision ---------------------------------------------------------- */}
      <section id="vision" className="about-vision section" aria-labelledby="about-vision-title">
        <span className="ambient ambient--violet about-vision__glow" aria-hidden="true" />
        <div className="container about-vision__inner">
          <Reveal className="about-vision__copy">
            <Eyebrow>{vision.eyebrow}</Eyebrow>
            <h2 id="about-vision-title" className="about-vision__title">
              {vision.title}
            </h2>
            <div className="about-vision__paragraphs">
              {vision.paragraphs.map((paragraph) => (
                <p key={paragraph} className="about-vision__p">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="about-vision__actions">
              <Button to="/products" icon={ArrowRight}>
                Explore Products
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </Reveal>

          <Reveal className="about-vision__focus" delay={140}>
            <div className="focus-card">
              <h3 className="focus-card__title">{vision.focusTitle}</h3>
              <ul className="focus-card__list">
                {vision.focus.map((item, index) => (
                  <li key={item.id} className="focus-card__item">
                    <IconBubble
                      icon={getIcon(item.icon)}
                      tone={FOCUS_TONES[index % FOCUS_TONES.length]}
                      size="sm"
                    />
                    <div className="focus-card__item-text">
                      <h4 className="focus-card__item-title">{item.title}</h4>
                      <p className="focus-card__item-desc">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Build With KLYVEN"
        title="Ready to turn your idea into a digital solution?"
        text="Explore our products, discover our technology services, or start a conversation with KLYVEN."
      >
        <Button to="/products" icon={ArrowRight}>
          Explore Products
        </Button>
        <Button to="/services" variant="secondary">
          Discover Services
        </Button>
        <Button to="/contact" variant="ghost">
          Contact Us
        </Button>
      </CtaBand>
    </>
  );
}
