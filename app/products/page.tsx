import type { Metadata } from 'next';
import CtaBanner from '@/components/CtaBanner';
import Footer from '@/components/Footer';
import ProductCatalog from '@/components/ProductCatalog';

export const metadata: Metadata = {
  title: 'Solutions & Products',
  description:
    'CILA® industrial flour improvers, enzymes, emulsifiers and premixes, plus MONTANA® retail baking products. Request specs, samples or pricing.',
};

export default function ProductsPage() {
  return (
    <main className="products-page">
      <section id="hero" className="hero-section products-hero">
        <div className="hero-bg-wrapper">
          <img src="/images/photos/product.webp" alt="CILA® professional food ingredient solutions" className="hero-bg-img" fetchPriority="high" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-title-wrapper">
            <h1 className="hero-title">
              <div className="mask-line">
                <span className="mask-target">Solutions &</span>
              </div>
              <div className="mask-line">
                <span className="mask-target highlight-text">Products.</span>
              </div>
            </h1>
          </div>
          <div className="hero-footer-bar">
            <p className="hero-description">
              Explore our specialized industrial flour improvers, custom enzyme formulations, fortification premixes, and consumer baking systems.
            </p>
            <a href="#catalog" className="scroll-indicator" aria-label="Scroll to product catalog">
              <span>SCROLL TO EXPLORE</span>
              <div className="scroll-line" />
            </a>
          </div>
          <div className="about-hero-stats">
            <div className="hero-stat-pill">
              <strong>+150</strong>
              {" "}
              <span>Commercial Formulations</span>
            </div>
            <div className="hero-stat-pill">
              <strong>B2B & B2C</strong>
              {" "}
              <span>Industrial & Retail</span>
            </div>
            <div className="hero-stat-pill">
              <strong>100%</strong>
              {" "}
              <span>Quality & Traceability</span>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" className="products-catalog-section">
        <div className="catalog-header">
          <span className="section-tag">OUR CATALOG</span>
          <h2 className="section-heading">Solutions That Perform.</h2>
          <p className="section-subtext">
            Precision-engineered flour improvers, enzyme systems, and retail baking solutions. Every formulation is backed by ISO/BRCGS certified quality assurance and available for immediate commercial inquiry, bulk supply, or trial samples.
          </p>
        </div>
        <ProductCatalog />
      </section>

      <CtaBanner />
      <Footer />
    </main>
  );
}
