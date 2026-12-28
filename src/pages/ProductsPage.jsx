import { useCallback, useState } from 'react';
import { ArrowRight, BadgeIndianRupee, Info, MessageSquareText } from 'lucide-react';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Button from '../components/common/Button.jsx';
import CtaBand from '../components/common/CtaBand.jsx';
import ProductCard from '../components/products/ProductCard.jsx';
import ProductDetailsModal from '../components/products/ProductDetailsModal.jsx';
import AdditionalOfferings from '../components/products/AdditionalOfferings.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { PRODUCTS, getProductBySlug } from '../data/products.js';
import './ProductsPage.css';

export default function ProductsPage() {
  usePageMeta(
    'Products — KLYVEN',
    'Explore KLYVEN software products: Salon CRM, Retail POS, Gym Manager, EduManage, Inventory, Pay and AI Assistant, with confirmed pricing and renewal charges.',
  );

  const [activeSlug, setActiveSlug] = useState(null);
  const activeProduct = activeSlug ? getProductBySlug(activeSlug) : null;

  const openDetails = useCallback((product) => setActiveSlug(product.slug), []);
  const closeDetails = useCallback(() => setActiveSlug(null), []);

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Explore Our Products"
        description="Discover software products developed by KLYVEN to simplify operations, improve efficiency and support business growth."
      >
        <Button to="/pricing" icon={BadgeIndianRupee} iconPosition="left">
          Compare Plans &amp; Pricing
        </Button>
        <Button
          to="/contact?purpose=product"
          variant="secondary"
          icon={MessageSquareText}
          iconPosition="left"
        >
          Enquire About a Product
        </Button>
      </PageHero>

      <section className="products-catalogue section" aria-labelledby="products-catalogue-title">
        <div className="container">
          <SectionHeading
            id="products-catalogue-title"
            eyebrow="Primary Products"
            title="Software built around real business operations"
            description="Every product below lists its key features, available plans with validity, the purchase price and the renewal charge shown separately."
            actions={
              <Button to="/products#additional-offerings" variant="secondary" icon={ArrowRight}>
                Additional Offerings
              </Button>
            }
          />

          <div className="products-catalogue__grid">
            {PRODUCTS.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                featured={index === 0}
                delay={index === 0 ? 0 : ((index - 1) % 2) * 80}
                onView={openDetails}
              />
            ))}
          </div>

          <Reveal className="products-catalogue__footnote" delay={80}>
            <Info aria-hidden="true" />
            <p>
              Plan prices are shown in Indian Rupees (INR). Renewal charges are always listed
              separately from the purchase price.
            </p>
          </Reveal>
        </div>
      </section>

      <AdditionalOfferings />

      <CtaBand
        eyebrow="Pricing & Enquiries"
        title="Have a question about a product or plan?"
        text="Review the complete pricing details or send an enquiry with the product already selected for you."
      >
        <Button to="/contact?purpose=pricing" icon={ArrowRight}>
          Request Pricing
        </Button>
        <Button to="/contact" variant="secondary">
          Contact Us
        </Button>
      </CtaBand>

      <ProductDetailsModal
        product={activeProduct}
        open={Boolean(activeProduct)}
        onClose={closeDetails}
      />
    </>
  );
}
