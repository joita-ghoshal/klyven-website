import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';
import IconBubble from '../common/IconBubble.jsx';
import { ABOUT_PAGE } from '../../data/about.js';
import { HOME_SECTIONS } from '../../data/home.js';
import getIcon from '../../utils/icons.js';
import './WhyChoose.css';

/** Why Choose KLYVEN — the five supplied values as a bento of cards. */
export default function WhyChoose() {
  const { whyChoose } = HOME_SECTIONS;
  const { items } = ABOUT_PAGE.values;

  return (
    <section className="why section" aria-labelledby="why-title">
      <div className="container">
        <SectionHeading
          id="why-title"
          align="center"
          eyebrow={whyChoose.eyebrow}
          title={whyChoose.title}
          description={whyChoose.text}
        />

        <div className="why__grid">
          {items.map((value, index) => (
            <Reveal
              as="article"
              key={value.id}
              delay={(index % 3) * 80}
              className="why__item"
            >
              <div className="why-card">
                <span className="why-card__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <IconBubble icon={getIcon(value.icon)} tone={value.accent} size="lg" />
                <h3 className="why-card__title">{value.title}</h3>
                <p className="why-card__text">{value.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
