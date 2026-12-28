import { ArrowRight, Info, MessageSquareText } from 'lucide-react';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import Reveal from '../components/common/Reveal.jsx';
import IconBubble from '../components/common/IconBubble.jsx';
import Button from '../components/common/Button.jsx';
import CtaBand from '../components/common/CtaBand.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { SERVICES, SERVICES_NOTE } from '../data/services.js';
import getIcon from '../utils/icons.js';
import cx from '../utils/cx.js';
import './ServicesPage.css';

export default function ServicesPage() {
  usePageMeta(
    'Services — KLYVEN',
    'KLYVEN technology services: custom software, web and mobile applications, business automation, API development and integration, desktop applications and technical consultation.',
  );

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Technology Services That Bring Ideas to Life"
        description="We provide technology services to help businesses and individuals build, improve and maintain their digital infrastructure."
      >
        <Button to="/contact?purpose=service" icon={MessageSquareText} iconPosition="left">
          Enquire About a Service
        </Button>
        <Button to="/contact" variant="secondary">
          Contact Us
        </Button>
      </PageHero>

      <section className="services-catalogue section" aria-labelledby="services-catalogue-title">
        <div className="container">
          <Reveal className="services-catalogue__note" role="note">
            <Info aria-hidden="true" />
            <p>{SERVICES_NOTE}</p>
          </Reveal>

          <SectionHeading
            id="services-catalogue-title"
            eyebrow="Our Services"
            title="Technology services built around your requirements"
            description="Each service below includes a direct enquiry link, so your enquiry starts with the right service already selected."
            actions={
              <Button to="/contact?purpose=service" icon={ArrowRight}>
                Start a Service Enquiry
              </Button>
            }
          />

          <div className="services-catalogue__grid">
            {SERVICES.map((service, index) => (
              <Reveal
                as="article"
                key={service.slug}
                id={`service-${service.slug}`}
                delay={index === 0 ? 0 : ((index - 1) % 3) * 70}
                className={cx(
                  'service-card-wrap',
                  index === 0 && 'service-card-wrap--featured',
                )}
              >
                <div className="service-card">
                  <div className="service-card__head">
                    <IconBubble
                      icon={getIcon(service.icon)}
                      tone={service.accent}
                      size={index === 0 ? 'lg' : 'md'}
                    />
                    <span className="service-card__num" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="service-card__body">
                    <h3 className="service-card__name">{service.name}</h3>
                    {service.description ? (
                      <p className="service-card__desc">{service.description}</p>
                    ) : (
                      <p className="service-card__desc service-card__desc--pending">
                        {service.pendingText}
                      </p>
                    )}
                  </div>

                  <Button
                    to={`/contact?purpose=service&service=${service.slug}`}
                    variant={index === 0 ? 'primary' : 'secondary'}
                    size="sm"
                    icon={ArrowRight}
                    className="service-card__cta"
                    aria-label={`Enquire Now about ${service.name}`}
                  >
                    Enquire Now
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Start a Conversation"
        title="Have a project or requirement in mind?"
        text="Tell us what you are looking to build and choose the service that fits best — we will help you identify the right starting point."
      >
        <Button to="/contact?purpose=service" icon={ArrowRight}>
          Enquire About a Service
        </Button>
        <Button to="/products" variant="secondary">
          Explore Products
        </Button>
      </CtaBand>
    </>
  );
}
