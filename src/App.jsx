import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/ui/WhatsAppButton';
import Hero from './components/sections/Hero';
import Clients from './components/sections/Clients';
import Certifications from './components/sections/Certifications';
import UspShowcase from './components/sections/UspShowcase';
import PurificationProcess from './components/sections/PurificationProcess';
import DomesticUnits from './components/sections/DomesticUnits';
import CommercialUnits from './components/sections/CommercialUnits';
import CallToAction from './components/sections/CallToAction';
import MarketplaceCta from './components/sections/MarketplaceCta';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ServicePage from './pages/ServicePage';
import LegalPage from './pages/LegalPage';
import { PRIVACY, TERMS } from './data/legal';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { useScrollManager } from './hooks/useScrollManager';

function HomePage() {
  return (
    <main id="top">
      <Hero />
      <Clients />
      <UspShowcase />
      <PurificationProcess />
      <DomesticUnits />
      <CommercialUnits />
      <Certifications />
      <MarketplaceCta />
      <CallToAction />
    </main>
  );
}

export default function App() {
  useScrollManager();
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/service" element={<ServicePage />} />
        <Route path="/privacy" element={<LegalPage page={PRIVACY} />} />
        <Route path="/terms" element={<LegalPage page={TERMS} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
