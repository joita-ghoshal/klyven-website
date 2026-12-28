import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import cx from '../../utils/cx.js';
import './BackToTop.css';

const SHOW_AFTER_PX = 640;

/** Appears after the visitor scrolls down; returns smoothly to the top. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleClick = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    const main = document.getElementById('main-content');
    if (main) main.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className={cx('back-to-top', visible && 'is-visible')}
      onClick={handleClick}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp aria-hidden="true" strokeWidth={2.1} />
    </button>
  );
}
