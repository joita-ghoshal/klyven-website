import Eyebrow from './Eyebrow.jsx';
import Reveal from './Reveal.jsx';
import cx from '../../utils/cx.js';
import './CtaBand.css';

/** Closing call-to-action band reused at the bottom of inner pages. */
export default function CtaBand({ eyebrow, title, text, children, className }) {
  return (
    <section className={cx('cta-band', className)} aria-labelledby="cta-band-title">
      <div className="container">
        <Reveal className="cta-band__panel">
          <span className="cta-band__glow" aria-hidden="true" />
          <div className="cta-band__copy">
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <h2 id="cta-band-title" className="cta-band__title">
              {title}
            </h2>
            {text ? <p className="cta-band__text">{text}</p> : null}
          </div>
          {children ? <div className="cta-band__actions">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}
