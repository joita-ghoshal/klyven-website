import { ArrowRight } from 'lucide-react';
import Eyebrow from '../common/Eyebrow.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import IconBubble from '../common/IconBubble.jsx';
import { HOME_SECTIONS } from '../../data/home.js';
import { ABOUT_PAGE } from '../../data/about.js';
import getIcon from '../../utils/icons.js';
import './VisionPreview.css';

const TONES = ['cyan', 'blue', 'violet', 'blue', 'cyan'];

export default function VisionPreview() {
  const { vision } = HOME_SECTIONS;
  const { focus } = ABOUT_PAGE.vision;

  return (
    <section className="vision-preview section section--soft" aria-labelledby="vision-preview-title">
      <div className="container vision-preview__inner">
        <Reveal className="vision-preview__copy">
          <Eyebrow>{vision.eyebrow}</Eyebrow>
          <h2 id="vision-preview-title" className="vision-preview__title">
            {vision.title}
          </h2>
          <p className="vision-preview__text">{vision.text}</p>
          <Button to={vision.cta.to} icon={ArrowRight}>
            {vision.cta.label}
          </Button>
        </Reveal>

        <Reveal className="vision-preview__panel" delay={140}>
          <p className="mini-label vision-preview__panel-label">Our Long-Term Focus</p>
          <ul className="vision-preview__list">
            {focus.map((item, index) => (
              <li key={item.id} className="vision-preview__item">
                <IconBubble icon={getIcon(item.icon)} tone={TONES[index % TONES.length]} size="sm" />
                <div className="vision-preview__item-text">
                  <h3 className="vision-preview__item-title">{item.title}</h3>
                  <p className="vision-preview__item-desc">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
