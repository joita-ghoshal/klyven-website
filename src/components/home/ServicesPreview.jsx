import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Eyebrow from '../common/Eyebrow.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import IconBubble from '../common/IconBubble.jsx';
import { HOME_SECTIONS } from '../../data/home.js';
import { SERVICES, SERVICES_NOTE } from '../../data/services.js';
import getIcon from '../../utils/icons.js';
import './ServicesPreview.css';

export default function ServicesPreview() {
  const { services } = HOME_SECTIONS;

  return (
    <section className="services-preview section section--soft" aria-labelledby="services-preview-title">
      <div className="container services-preview__inner">
        <Reveal className="services-preview__intro">
          <Eyebrow>{services.eyebrow}</Eyebrow>
          <h2 id="services-preview-title" className="services-preview__title">
            {services.title}
          </h2>
          <p className="services-preview__text">{services.text}</p>
          <Button to="/services" icon={ArrowRight}>
            Explore All Services
          </Button>
          <p className="services-preview__note">{SERVICES_NOTE}</p>
        </Reveal>

        <Reveal className="services-preview__panel" delay={140}>
          <ul className="services-preview__list">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/contact?purpose=service&service=${service.slug}`}
                  className="svc-row"
                >
                  <IconBubble icon={getIcon(service.icon)} tone={service.accent} size="sm" />
                  <span className="svc-row__body">
                    <span className="svc-row__name">{service.name}</span>
                    <span className="svc-row__desc">
                      {service.description ?? service.pendingText}
                    </span>
                    <span className="visually-hidden"> — start an enquiry</span>
                  </span>
                  <span className="svc-row__go" aria-hidden="true">
                    <ArrowUpRight strokeWidth={2.1} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
