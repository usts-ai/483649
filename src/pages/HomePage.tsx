import Header from '../components/Header';
import Hero from '../components/Hero';
import CategoriesSection from '../components/CategoriesSection';
import ProductGrid from '../components/ProductGrid';
import ComplianceSection from '../components/ComplianceSection';
import CheckoutBanner from '../components/CheckoutBanner';
import NewsletterSection from '../components/NewsletterSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden antialiased">
      <Header />
      <main>
        <Hero />
        <CategoriesSection />
        <ProductGrid />
        <ComplianceSection />
        <CheckoutBanner />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
