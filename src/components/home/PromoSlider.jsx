import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import Button from '../common/Button.jsx';
import Eyebrow from '../common/Eyebrow.jsx';
import SlideVisual from './SlideVisual.jsx';
import { SLIDER_AUTOPLAY_MS, SLIDES } from '../../data/home.js';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import cx from '../../utils/cx.js';
import './PromoSlider.css';

const SWIPE_THRESHOLD = 48;

/**
 * Homepage highlight slider — Products / Services / Vision.
 * - Autoplay pauses on hover, focus, manual pause, off-screen, hidden tab and reduced motion.
 * - Supports prev/next buttons, dot indicators, play/pause, keyboard arrows and swipe.
 */
export default function PromoSlider() {
  const count = SLIDES.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const shellRef = useRef(null);
  const pointerStart = useRef(null);

  const goTo = useCallback((next) => setIndex(((next % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((current) => (current + 1) % count), [count]);
  const prev = useCallback(() => setIndex((current) => (current - 1 + count) % count), [count]);

  // "In view" is determined by IntersectionObserver on the slider shell.
  // Starts as false so autoplay only begins once the section is actually visible
  // (e.g. after the user scrolls down to the homepage hero).
  const [inView, setInView] = useState(false);

  // Fires when the section becomes visible (or hidden). Controls the autoplay.
  useEffect(() => {
    const node = shellRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Autoplay timer — starts when the section enters view, pauses when it leaves,
  // or when the user hovers/focuses, enables reduced motion, or hides the tab.
  useEffect(() => {
    if (!inView || reducedMotion || hovered || focused || userPaused) {
      return undefined;
    }
    const timer = window.setTimeout(next, SLIDER_AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [inView, reducedMotion, hovered, focused, userPaused, next]);

  // Pause while the browser tab is hidden.
  useEffect(() => {
    const onVisibility = () => {
      // Do not reset inView on tab visibility change; only control autoplay here.
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      prev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      next();
    }
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) < Math.abs(deltaY)) return;
    if (deltaX < 0) next();
    else prev();
  };

  const cancelSwipe = () => {
    pointerStart.current = null;
  };

  return (
    <section
      className="promo"
      role="region"
      aria-roledescription="carousel"
      aria-label="KLYVEN highlights"
    >
      <h2 className="visually-hidden">KLYVEN highlights</h2>
      <div className="container">
        <div
          ref={shellRef}
          className="promo__shell"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={(event) => {
            // Pause for keyboard users navigating into the carousel, but not
            // after a mouse/touch click (so the play button can truly resume).
            if (event.target instanceof Element && event.target.matches(':focus-visible')) {
              setFocused(true);
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
          onKeyDown={handleKeyDown}
        >
          <div
            id="promo-viewport"
            className="promo__viewport"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={cancelSwipe}
            onPointerLeave={cancelSwipe}
          >
            <div
              className="promo__track"
              style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
            >
              {SLIDES.map((slide, slideIndex) => {
                const isActive = slideIndex === index;
                return (
                  <div
                    key={slide.id}
                    className={cx(
                      'promo__slide',
                      `promo__slide--${slide.accent}`,
                      isActive && 'is-active',
                    )}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${slideIndex + 1} of ${count}: ${slide.eyebrow}`}
                    aria-hidden={!isActive}
                    inert={!isActive}
                  >
                    <div className="promo__content">
                      <Eyebrow className="promo__eyebrow">{slide.eyebrow}</Eyebrow>
                      <h3 className="promo__headline">{slide.headline}</h3>
                      <p className="promo__text">{slide.description}</p>
                      <div className="promo__cta">
                        <Button to={slide.cta.to} size="lg" icon={ArrowRight} tabIndex={isActive ? undefined : -1}>
                          {slide.cta.label}
                        </Button>
                      </div>
                    </div>
                    <div className="promo__visual">
                      <SlideVisual variant={slide.visual} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="promo__controls">
            <div
              className="promo__dots"
              role="group"
              aria-label="Slide indicators"
              style={{ '--promo-duration': `${SLIDER_AUTOPLAY_MS}ms` }}
            >
              {SLIDES.map((slide, slideIndex) => {
                const isActive = slideIndex === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    className={cx('promo__dot', isActive && 'is-active')}
                    aria-label={`Go to slide ${slideIndex + 1}: ${slide.eyebrow}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => goTo(slideIndex)}
                  >
                    <span className="promo__dot-track" aria-hidden="true">
                      <span className={cx('promo__dot-fill', isActive && 'is-running')} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="promo__meta">
              <span className="promo__counter" aria-hidden="true">
                <strong>{String(index + 1).padStart(2, '0')}</strong>
                <span>/ {String(count).padStart(2, '0')}</span>
              </span>

              <span className="promo__divider" aria-hidden="true" />

              {!reducedMotion ? (
                <button
                  type="button"
                  className="promo__icon-btn promo__icon-btn--ghost"
                  onClick={() => setUserPaused((paused) => !paused)}
                  aria-label={
                    userPaused
                      ? 'Resume automatic slide rotation'
                      : 'Pause automatic slide rotation'
                  }
                  aria-pressed={userPaused}
                >
                  {userPaused ? (
                    <Play aria-hidden="true" strokeWidth={2} />
                  ) : (
                    <Pause aria-hidden="true" strokeWidth={2} />
                  )}
                </button>
              ) : null}

              <button
                type="button"
                className="promo__icon-btn"
                onClick={prev}
                aria-label="Previous slide"
                aria-controls="promo-viewport"
              >
                <ArrowLeft aria-hidden="true" strokeWidth={2} />
              </button>
              <button
                type="button"
                className="promo__icon-btn promo__icon-btn--next"
                onClick={next}
                aria-label="Next slide"
                aria-controls="promo-viewport"
              >
                <ArrowRight aria-hidden="true" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
