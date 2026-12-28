import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import HomePage from '../pages/HomePage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';

// Home stays eager (first paint). Every other page is lazy-loaded as a
// separate chunk so the initial bundle only ships what the landing page needs.
const AboutPage = lazy(() => import('../pages/AboutPage.jsx'));
const ProductsPage = lazy(() => import('../pages/ProductsPage.jsx'));
const ServicesPage = lazy(() => import('../pages/ServicesPage.jsx'));
const PricingPage = lazy(() => import('../pages/PricingPage.jsx'));
const RefundPolicyPage = lazy(() => import('../pages/RefundPolicyPage.jsx'));
const ContactPage = lazy(() => import('../pages/ContactPage.jsx'));
const PrivacyPolicyPage = lazy(() => import('../pages/LegalNoticePage.jsx'));
const TermsPage = lazy(() => import('../pages/LegalNoticePage.jsx'));
const SupportPage = lazy(() => import('../pages/SupportPage.jsx'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="refund-policy" element={<RefundPolicyPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage kind="privacy" />} />
        <Route path="terms-and-conditions" element={<TermsPage kind="terms" />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
