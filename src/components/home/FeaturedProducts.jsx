import { useState } from 'react';
import { ArrowRight, BadgeIndianRupee } from 'lucide-react';
import SectionHeading from '../common/SectionHeading.jsx';
import Button from '../common/Button.jsx';
import ProductCard from '../products/ProductCard.jsx';
import ProductDetailsModal from '../products/ProductDetailsModal.jsx';
import { FEATURED_PRODUCT_SLUGS, HOME_SECTIONS } from '../../data/home.js';
import { getProductBySlug } from '../../data/products.js';
import './FeaturedProducts.css';

const FEATURED_PRODUCTS = FEATURED_PRODUCT_SLUGS.map((slug) => getProductBySlug(slug)).filter(Boolean);

export default function FeaturedProducts() {
  const { products } = HOME_SECTIONS;
  const [activeSlug, setActiveSlug] = useState(null);
  const activeProduct = activeSlug ? getProductBySlug(activeSlug) : null;

  return (
    <section className="featured-products section" aria-labelledby="featured-products-title">
      <div className="container">
        <SectionHeading
          id="featured-products-title"
          eyebrow={products.eyebrow}
          title={products.title}
          description={products.text}
          actions={
            <>
              <Button
                to="/pricing"
                variant="secondary"
                icon={BadgeIndianRupee}
                iconPosition="left"
              >
                View Pricing
              </Button>
              <Button to="/products" icon={ArrowRight}>
                View All Products
              </Button>
            </>
          }
        />

        <div className="featured-products__grid">
          {FEATURED_PRODUCTS.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              variant="compact"
              featured={index === 0}
              delay={index === 0 ? 0 : 90}
              onView={(item) => setActiveSlug(item.slug)}
            />
          ))}
        </div>
      </div>

      <ProductDetailsModal
        product={activeProduct}
        open={Boolean(activeProduct)}
        onClose={() => setActiveSlug(null)}
      />
    </section>
  );
}
