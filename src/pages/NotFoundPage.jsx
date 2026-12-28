import { ArrowRight, Home } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import './NotFoundPage.css';

export default function NotFoundPage() {
  usePageMeta('Page Not Found — KLYVEN', 'The page you are looking for could not be found.');

  return (
    <section className="notfound" aria-labelledby="notfound-title">
      <div className="notfound__backdrop" aria-hidden="true" />
      <div className="container notfound__inner">
        <p className="notfound__code gradient-text" aria-hidden="true">
          404
        </p>
        <h1 id="notfound-title" className="notfound__title">
          This page could not be found.
        </h1>
        <p className="notfound__text">
          The page you are looking for doesn&apos;t exist or may have moved. Let&apos;s get you back to
          something useful.
        </p>
        <div className="notfound__actions">
          <Button to="/" icon={Home} iconPosition="left">
            Back to Home
          </Button>
          <Button to="/products" variant="secondary" icon={ArrowRight}>
            Explore Products
          </Button>
        </div>
      </div>
    </section>
  );
}
