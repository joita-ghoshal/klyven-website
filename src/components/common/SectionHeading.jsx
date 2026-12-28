import Eyebrow from './Eyebrow.jsx';
import Reveal from './Reveal.jsx';
import cx from '../../utils/cx.js';
import './SectionHeading.css';

/**
 * Section header pattern: eyebrow pill, H2, lead description and optional actions.
 * The title can be a string or JSX (e.g. with a gradient-highlighted phrase).
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
  id,
  actions,
  className,
}) {
  return (
    <div className={cx('section-heading', `section-heading--${align}`, className)}>
      <Reveal className="section-heading__main">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Tag id={id} className="section-heading__title">
          {title}
        </Tag>
        {description ? <p className="section-heading__description">{description}</p> : null}
      </Reveal>
      {actions ? (
        <Reveal className="section-heading__actions" delay={120}>
          {actions}
        </Reveal>
      ) : null}
    </div>
  );
}
