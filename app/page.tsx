import CertMarquee from '@/components/CertMarquee';
import { HomeCtaBanner } from '@/components/CtaBanner';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main>
      <section id="hero" className="hero-section">
        <div className="hero-bg-wrapper">
          <video autoPlay loop muted playsInline preload="auto" poster="/videos/hero-poster.webp" className="hero-bg-video hero-bg-img" aria-hidden="true">
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-title-wrapper">
            <h1 className="hero-title">
              <div className="mask-line">
                <span className="mask-target">Driven by</span>
              </div>
              <div className="mask-line">
                <span className="mask-target highlight-text">Innovation.</span>
              </div>
            </h1>
          </div>
          <div className="hero-footer-bar">
            <p className="hero-description">
              Food ingredients, lab technologies, and technical services, backed by 30+ years of industry expertise.
            </p>
            <div className="scroll-indicator">
              <span>SCROLL TO EXPLORE</span>
              <div className="scroll-line" />
            </div>
          </div>
        </div>
      </section>
      <section id="processing" className="horizontal-scroll-container">
        <div className="horizontal-scroll-sticky">
          <div className="horizontal-track">
            <div className="h-slide slide-intro">
              <div className="slide-content-wrapper">
                <span className="section-tag">ABOUT</span>
                <div className="mask-title-container">
                  <h2 className="section-heading">
                    <div className="mask-line">
                      <span className="mask-target">Your</span>
                    </div>
                    <div className="mask-line">
                      <span className="mask-target">Partner</span>
                    </div>
                    <div className="mask-line">
                      <span className="mask-target">in Production.</span>
                    </div>
                  </h2>
                </div>
                <p className="slide-body">
                  For over three decades, Chemitec has built a reputation for innovation, reliability, and technical excellence, becoming one of the region’s trusted partners in the food industry.
                </p>
                <div className="specs-grid">
                  <div className="spec-item">
                    <span className="spec-num js-counter" data-target="150" data-prefix="+" data-suffix="">+150</span>
                    {" "}
                    <span className="spec-label">Commercial Products</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-num js-counter" data-target="40" data-prefix="+" data-suffix="">+40</span>
                    {" "}
                    <span className="spec-label">Under Development Products</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-num js-counter" data-target="100" data-prefix="" data-suffix="+">100+</span>
                    {" "}
                    <span className="spec-label">Customers Worldwide</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-slide slide-media">
              <div className="reveal-img-wrapper h-img-box">
                <img src="/images/brands/cila.webp" alt="Pure Milled Industrial Flour" className="reveal-img" loading="lazy" decoding="async" />
                <div className="img-caption">
                  <span>CILA® - Professional Solutions</span>
                  <p>
                    Advanced ingredient solutions developed to meet the evolving needs of flour mills, industrial bakeries, pasta manufacturers, and food processors.
                  </p>
                </div>
              </div>
            </div>
            <div className="h-slide slide-media-detail">
              <div className="reveal-img-wrapper h-img-box">
                <img src="/images/brands/montana.webp" alt="Golden Wheat Grains & Refined Flour" className="reveal-img" loading="lazy" decoding="async" />
                <div className="img-caption">
                  <span>MONTANA® - Quality for Every Home</span>
                  <p>
                    High-quality baking and cooking products that bring professional food expertise and consistent results into every home.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="clients" className="clients-diamond-section">
        <div className="clients-header">
          <h2 className="section-heading dark-text">Our Clients</h2>
          <p className="section-subtext">Partnering with industry leaders to deliver excellence</p>
        </div>
        <div className="diamond-grid-container">
          <div className="diamond-row">
            <div className="diamond-card">
              <img src="/images/clients/eurogerm.svg" alt="Eurogerm" className="diamond-logo diamond-logo--dark" loading="lazy" decoding="async" />
              {" "}
              <img src="/images/clients/eurogerm.webp" alt="Eurogerm" className="diamond-logo diamond-logo--light" loading="lazy" decoding="async" />
            </div>
            <div className="diamond-card">
              <img src="/images/clients/hexagon.svg" alt="Hexagon Nutrition" className="diamond-logo diamond-logo--dark" loading="lazy" decoding="async" />
              {" "}
              <img src="/images/clients/hexagon.webp" alt="Hexagon Nutrition" className="diamond-logo diamond-logo--light" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="diamond-row">
            <div className="diamond-card">
              <img src="/images/clients/aybakar.svg" alt="Aybakar" className="diamond-logo diamond-logo--dark" loading="lazy" decoding="async" />
              {" "}
              <img src="/images/clients/aybakar.webp" alt="Aybakar" className="diamond-logo diamond-logo--light" loading="lazy" decoding="async" />
            </div>
            <div className="diamond-card">
              <img src="/images/clients/abmauri.svg" alt="AB Mauri" className="diamond-logo diamond-logo--dark" loading="lazy" decoding="async" />
              {" "}
              <img src="/images/clients/abmauri.webp" alt="AB Mauri" className="diamond-logo diamond-logo--light" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>
      <section id="science" className="science-section">
        <div className="section-header-block">
          <span className="section-tag">SERVICES & MORE</span>
          <div className="section-heading-wrapper">
            <div className="mask-title-container">
              <h2 className="section-heading dark-text">
                <div className="mask-line">
                  <span className="mask-target">Engineered</span>
                </div>
                <div className="mask-line">
                  <span className="mask-target">for Safety.</span>
                </div>
              </h2>
            </div>
            <div className="agency-header-logos">
              <div className="agency-logo-placeholder">
                <img src="/images/brands/perten-logo.webp" alt="PERTEN Instruments Authorized Agency" className="agency-logo-img" loading="lazy" decoding="async" />
              </div>
              <div className="agency-logo-placeholder">
                <img src="/images/brands/chopin-logo.webp" alt="CHOPIN Technologies Authorized Agency" className="agency-logo-img" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
          <p className="section-subtext">
            Distributing world-class analytical laboratory equipment and enforcing strict international safety standards to ensure precise operational compliance, complete product traceability, and consistent manufacturing performance.
          </p>
        </div>
        <div className="asymmetrical-grid">
          <div className="grid-item grid-item-1">
            <div className="reveal-img-wrapper grid-img-container">
              <img src="/images/brands/perten.webp" alt="Chemistry Laboratory Equipment" className="reveal-img parallax-img" data-parallax-speed="0.15" loading="lazy" decoding="async" />
            </div>
            <div className="grid-card-meta">
              <span className="meta-no">01</span>
              <h3>PERTEN</h3>
              <p>
                Perten, a PerkinElmer company, turns complex testing into fast, actionable insights. Their fit-for-purpose analyzers drive efficiency, consistency, and profitability from farm to finished product.
              </p>
            </div>
          </div>
          <div className="grid-item grid-item-2">
            <div className="reveal-img-wrapper grid-img-container">
              <img src="/images/brands/chopin.webp" alt="Precision Bio-Research Testing" className="reveal-img parallax-img" data-parallax-speed="-0.1" loading="lazy" decoding="async" />
            </div>
            <div className="grid-card-meta">
              <span className="meta-no">02</span>
              <h3>CHOPIN</h3>
              <p>
                With over a century of excellence, CHOPIN products have helped pioneer new methods for analyzing cereals, flours and their derivatives, ensuring operational specifications and quality standards are met.
              </p>
            </div>
          </div>
          <div className="grid-item grid-item-3">
            <div className="reveal-img-wrapper grid-img-container">
              <img src="/images/photos/quality.webp" alt="Biotech Sample Inspection" className="reveal-img parallax-img" data-parallax-speed="0.2" loading="lazy" decoding="async" />
            </div>
            <div className="grid-card-meta">
              <span className="meta-no">OUR COMMITMENT</span>
              <h3>Committed to Excellence at Every Stage</h3>
              <p>
                Enforcing strict international certifications and rigorous quality control to guarantee complete product safety, traceability, and manufacturing excellence at every stage
              </p>
            </div>
          </div>
        </div>
      </section>

      <CertMarquee />
      <section id="footer" className="cta-footer-section">
        <HomeCtaBanner />
        <Footer id="" />
      </section>
    </main>
  );
}
