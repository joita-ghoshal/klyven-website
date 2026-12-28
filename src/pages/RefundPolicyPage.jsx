import { ArrowRight, FileText, Info, LifeBuoy } from 'lucide-react';
import PageHero from '../components/common/PageHero.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Button from '../components/common/Button.jsx';
import CtaBand from '../components/common/CtaBand.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import './RefundPolicyPage.css';

const SUMMARY_LINE = 'KLYVEN values customer trust and aims to maintain transparency in all transactions.';

export default function RefundPolicyPage() {
  usePageMeta(
    'Refund & Cancellation Policy — KLYVEN',
    'KLYVEN values customer trust and aims to maintain transparency in all transactions.',
  );

  return (
    <>
      <PageHero
        eyebrow="Refund Policy"
        title="Refund & Cancellation Policy"
        description={SUMMARY_LINE}
      >
        <Button to="/contact" icon={ArrowRight}>
          Contact Us
        </Button>
        <Button to="/support" variant="secondary" icon={LifeBuoy} iconPosition="left">
          Visit Support
        </Button>
      </PageHero>

      <section className="refund section" aria-labelledby="refund-summary-title">
        <div className="container refund__inner">
          <Reveal className="refund__summary">
            <span className="refund__icon" aria-hidden="true">
              <FileText strokeWidth={1.8} />
            </span>
            <div className="refund__summary-text">
              <p className="mini-label">Policy Summary</p>
              <h2 id="refund-summary-title" className="refund__title">
                Customer trust and transparency
              </h2>
              <p className="refund__lead">{SUMMARY_LINE}</p>
            </div>
          </Reveal>

          <Reveal className="refund__notice" delay={110}>
            <div className="refund-notice">
              <span className="refund-notice__icon" aria-hidden="true">
                <Info strokeWidth={2} />
              </span>
              <div className="refund-notice__body">
                <h2 className="refund-notice__title">Detailed official policy coming soon</h2>
                <p className="refund-notice__text">
                  The detailed official Refund &amp; Cancellation Policy is pending from KLYVEN and
                  will be published on this page once it is supplied. To avoid making promises on
                  KLYVEN&apos;s behalf, no eligibility rules, deadlines, charges or processing
                  timelines have been added here.
                </p>
              </div>
            </div>

            <div className="refund__help">
              <h3 className="refund__help-title">Have a question in the meantime?</h3>
              <p className="refund__help-text">
                Use the contact page to prepare a refund or cancellation question, or visit Support
                for other help topics.
              </p>
              <div className="refund__actions">
                <Button to="/contact" icon={ArrowRight}>
                  Contact Us
                </Button>
                <Button to="/support" variant="secondary" icon={LifeBuoy} iconPosition="left">
                  Visit Support
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Need Help?"
        title="Have a question about a payment or policy?"
        text="Send your question through the contact page and choose the purpose that fits best."
      >
        <Button to="/contact" icon={ArrowRight}>
          Contact Us
        </Button>
        <Button to="/support" variant="secondary">
          Visit Support
        </Button>
      </CtaBand>
    </>
  );
}
