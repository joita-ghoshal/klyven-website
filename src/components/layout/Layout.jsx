import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import FloatingActions from '../contact/FloatingActions.jsx';
import './Layout.css';

function RouteLoader() {
  return (
    <div className="route-loader" role="status" aria-label="Loading page">
      <span className="route-loader__ring" aria-hidden="true" />
    </div>
  );
}

function prefersReducedMotion() {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Persistent shell: header + main content + footer.
 * Scroll resets to the top on navigation and jumps to hash targets. Lazy
 * pages may not have rendered their target element yet, so a hash jump
 * retries across frames (up to ~1.5s) before giving up and resetting to top.
 */
export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      // `instant` overrides `html { scroll-behavior: smooth }`: a route change
      // should start at the top immediately, however far the previous page was scrolled.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return undefined;
    }

    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // Keep the raw fragment if it is not valid percent-encoding.
    }

    let frame = 0;
    let attempts = 0;
    let cancelled = false;

    const tryScroll = () => {
      if (cancelled) return;
      const target = document.getElementById(id);
      if (target) {
        // Compute the offset here rather than via scrollIntoView so the sticky
        // header offset is not doubled with `scroll-padding-top` on <html>.
        const header = document.querySelector('.site-header');
        const offset = (header ? header.getBoundingClientRect().height : 68) + 18;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: Math.max(0, Math.round(top)),
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
        return;
      }
      attempts += 1;
      if (attempts < 90) {
        frame = window.requestAnimationFrame(tryScroll);
      } else {
        window.scrollTo(0, 0);
      }
    };

    frame = window.requestAnimationFrame(tryScroll);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [pathname, hash]);

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} key={pathname} className="site-main">
        <Suspense fallback={<RouteLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
