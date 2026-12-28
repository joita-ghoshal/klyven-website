import Hero from '../components/home/Hero.jsx';
import PromoSlider from '../components/home/PromoSlider.jsx';
import AboutPreview from '../components/home/AboutPreview.jsx';
import VisionPreview from '../components/home/VisionPreview.jsx';
import FeaturedProducts from '../components/home/FeaturedProducts.jsx';
import ServicesPreview from '../components/home/ServicesPreview.jsx';
import WhyChoose from '../components/home/WhyChoose.jsx';
import ContactPreview from '../components/home/ContactPreview.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

export default function HomePage() {
  usePageMeta(
    'KLYVEN — Technology. Innovation. Possibilities.',
    'KLYVEN builds technology that moves businesses forward. Explore our software products, technology services and transparent pricing.',
  );

  return (
    <>
      <Hero />
      <PromoSlider />
      <AboutPreview />
      <VisionPreview />
      <FeaturedProducts />
      <ServicesPreview />
      <WhyChoose />
      <ContactPreview />
    </>
  );
}
