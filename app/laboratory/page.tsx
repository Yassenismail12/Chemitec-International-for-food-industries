import type { Metadata } from 'next';
import AgencyCatalog from '@/components/AgencyCatalog';
import CertMarquee from '@/components/CertMarquee';
import CtaBanner from '@/components/CtaBanner';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Laboratory & CHOPIN / PERTEN Agency',
  description:
    'Official CHOPIN & PERTEN agency for Egypt and North Africa: lab instruments, certified calibration, QA testing and technician training.',
};

export default function LaboratoryPage() {
  return (
    <main className="laboratory-page">
      <section id="hero" className="hero-section laboratory-hero">
        <div className="hero-bg-wrapper">
          <img src="/images/photos/lab.webp" alt="PERTEN & CHOPIN laboratory instruments — official agency" className="hero-bg-img" fetchPriority="high" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-title-wrapper">
            <h1 className="hero-title">
              <div className="mask-line">
                <span className="mask-target">Precision & Quality.</span>
              </div>
            </h1>
          </div>
          <div className="hero-footer-bar">
            <p className="hero-description">
              Combining 30+ years of food testing expertise, rigorous quality control protocols, and official distribution agency representation for world-leading CHOPIN & PERTEN laboratory testing instruments.
            </p>
            <a href="#agency-catalog" className="scroll-indicator" aria-label="Scroll to laboratory devices and services">
              <span>SCROLL TO EXPLORE</span>
              <div className="scroll-line" />
            </a>
          </div>
          <div className="about-hero-stats">
            <div className="hero-stat-pill">
              <strong>30+ Years</strong>
              {" "}
              <span>Testing Expertise</span>
            </div>
            <div className="hero-stat-pill">
              <strong>CHOPIN & PERTEN</strong>
              {" "}
              <span>Official Agency</span>
            </div>
          </div>
        </div>
      </section>
      <section className="qa-workflow-section">
        <div className="qa-container">
          <div className="section-header-block">
            <span className="section-tag">QUALITY CONTROL & TESTING</span>
            <h2 className="section-heading">Disciplined Science Behind Every Batch</h2>
            <p className="section-subtext">
              Our state-of-the-art laboratories execute rigorous analytical verification from raw grain reception to final formulation dispatch, protecting product consistency, safety, and operational performance.
            </p>
          </div>
          <div className="qa-workflow-grid">
            <div className="qa-step-card">
              <span className="step-num">01</span>
              <h3>Raw Material Sampling</h3>
              <p>Immediate NIR spectral analysis and moisture/ash screening upon wheat and ingredient receipt.</p>
            </div>
            <div className="qa-step-card">
              <span className="step-num">02</span>
              <h3>Rheological Verification</h3>
              <p>
                Alveographic and Consistographic testing to measure dough tenacity (P), extensibility (L), and baking strength (W).
              </p>
            </div>
            <div className="qa-step-card">
              <span className="step-num">03</span>
              <h3>Enzyme & Sprout Analysis</h3>
              <p>Falling Number determination measuring alpha-amylase activity to calibrate exact enzyme improver dosages.</p>
            </div>
            <div className="qa-step-card">
              <span className="step-num">04</span>
              <h3>Batch Traceability</h3>
              <p>Full Certificate of Analysis (CoA) generation and digital batch archiving for ISO and HACCP compliance.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="agency-catalog" className="agency-showcase-section products-catalog-section">
        <div className="agency-container">
          <div className="agency-header catalog-header">
            <span className="section-tag">LAB DEVICES & SERVICES</span>
            <h2 className="section-heading">Official Distribution Partner for CHOPIN & PERTEN</h2>
            <p className="section-subtext">
              Chemitec International is the official authorized agency providing sales, calibration, technical maintenance, and certified reference standards for premier global laboratory equipment manufacturers.
            </p>
            <div className="catalog-inquiry-highlights">
              <div className="inquiry-highlight-item">
                <span className="highlight-check">✓</span>
                {" "}
                <span>Official Authorized Agency (Egypt & MENA)</span>
              </div>
              <div className="inquiry-highlight-item">
                <span className="highlight-check">✓</span>
                {" "}
                <span>Installation, Certified Calibration & Annual Maintenance</span>
              </div>
              <div className="inquiry-highlight-item">
                <span className="highlight-check">✓</span>
                {" "}
                <span>Certified Reference Standards, Reagents & Genuine Parts</span>
              </div>
              <div className="inquiry-highlight-item">
                <span className="highlight-check">✓</span>
                {" "}
                <span>On-Site Demonstrations & Technician Training</span>
              </div>
            </div>
          </div>
          <div className="agency-brands-banner">
            <div className="agency-brand-item">
              <div>
                <img src="/images/brands/chopin-logo.webp" alt="CHOPIN Technologies Logo" className="agency-logo-img" style={{ maxHeight: "40px", marginBottom: "8px" }} loading="lazy" decoding="async" />
                <h3>CHOPIN Technologies</h3>
                <p>Official Agency for Dough Rheology & Flour Quality Instruments — Egypt & North Africa</p>
              </div>
            </div>
            <div className="agency-brand-item">
              <div>
                <img src="/images/brands/perten-logo.webp" alt="PERTEN Instruments Logo" className="agency-logo-img" style={{ maxHeight: "40px", marginBottom: "8px" }} loading="lazy" decoding="async" />
                <h3>PERTEN Instruments</h3>
                <p>Official Agency for NIR Grain Analyzers & Falling Number Systems — Egypt & North Africa</p>
              </div>
            </div>
          </div>
          <AgencyCatalog />
        </div>
      </section>

      <CertMarquee />
      <CtaBanner alt="Chemitec team and laboratory quality testing" />
      <Footer />
    </main>
  );
}
