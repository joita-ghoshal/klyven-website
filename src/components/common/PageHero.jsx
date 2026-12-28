import Eyebrow from './Eyebrow.jsx';
import cx from '../../utils/cx.js';
import './PageHero.css';

/**
 * Shared inner-page hero band: eyebrow, single H1, lead description and
 * optional actions. Keeps every page heading consistent with the homepage.
 */
export default function PageHero({ eyebrow, title, description, children, align = 'left', className }) {
  return (
    <section
      className={cx('page-hero', `page-hero--${align}`, className)}
      aria-labelledby="page-hero-title"
    >
      <div className="page-hero__backdrop" aria-hidden="true">
        <span className="page-hero__grid" />
        <span className="ambient ambient--cyan page-hero__glow page-hero__glow--a" />
        <span className="ambient ambient--violet page-hero__glow page-hero__glow--b" />
      </div>

      <div className="container page-hero__inner">
        <div className="page-hero__copy">
          {eyebrow ? (
            <div className="page-hero__anim" style={{ '--d': '0ms' }}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          ) : null}
          <h1 id="page-hero-title" className="page-hero__title page-hero__anim" style={{ '--d': '70ms' }}>
            {title}
          </h1>
          {description ? (
            <p className="page-hero__description page-hero__anim" style={{ '--d': '140ms' }}>
              {description}
            </p>
          ) : null}
          {children ? (
            <div className="page-hero__actions page-hero__anim" style={{ '--d': '210ms' }}>
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
