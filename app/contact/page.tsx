import type { Metadata } from 'next';
import CertMarquee from '@/components/CertMarquee';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Chemitec International in Alexandria and Cairo for food ingredients, flour improvers, CHOPIN & PERTEN lab devices, and export inquiries.',
};

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section id="hero" className="hero-section contact-hero">
        <div className="hero-bg-wrapper">
          <img src="/images/photos/contact.webp" alt="Chemitec International global support" className="hero-bg-img" fetchPriority="high" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-title-wrapper">
            <h1 className="hero-title">
              <div className="mask-line">
                <span className="mask-target">Let's Connect.</span>
              </div>
              <div className="mask-line">
                <span className="mask-target highlight-text">Reach Chemitec.</span>
              </div>
            </h1>
          </div>
          <div className="hero-footer-bar">
            <p className="hero-description">
              Whether you need customized B2B flour improver formulations, B2C product systems, laboratory agency instrument specs, or global export logistics, our team is ready to support your success.
            </p>
            <div className="scroll-indicator">
              <span>SCROLL TO EXPLORE</span>
              <div className="scroll-line" />
            </div>
          </div>
          <div className="about-hero-stats">
            <div className="hero-stat-pill">
              <strong>24 Hours</strong>
              {" "}
              <span>Technical Response</span>
            </div>
            <div className="hero-stat-pill">
              <strong>Borj El Arab HQ</strong>
              {" "}
              <span>Alexandria, Egypt</span>
            </div>
            <div className="hero-stat-pill">
              <strong>Global Reach</strong>
              {" "}
              <span>Export & Distribution</span>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-main-section">
        <div className="contact-container">
          <div className="contact-grid">
            <div className="contact-info-col">
              <span className="section-tag">GET IN TOUCH</span>
              <h2 className="section-heading">Global Headquarters & Direct Channels</h2>
              <p className="contact-intro-p">
                Reach out directly to our dedicated technical, commercial, or laboratory departments for immediate assistance.
              </p>
              <div className="contact-cards-stack">
                <div className="contact-detail-card">
                  <div className="contact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h4>Headquarters & Offices</h4>
                    <p>
                      <strong>Alexandria:</strong>
                      {" "}1st Industrial area 38B, Borj alarab
                      <br />
                      <strong>Cairo:</strong>
                      {" "}B6 Office 236, City stars, 6 October
                    </p>
                    <p>
                      <strong>Phone:</strong>
                      {" "}
                      <a href="tel:01003553003">01003553003</a>
                    </p>
                  </div>
                </div>
                <div className="contact-detail-card">
                  <div className="contact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <h4>Direct Department Emails</h4>
                    <p>
                      <strong>General:</strong>
                      {" "}
                      <a href="mailto:info@chemitecgroup.net">info@chemitecgroup.net</a>
                    </p>
                    <p>
                      <strong>Management:</strong>
                      {" "}
                      <a href="mailto:m.labana@chemitecgroup.net">m.labana@chemitecgroup.net</a>
                    </p>
                  </div>
                </div>
                <div className="contact-detail-card">
                  <div className="contact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <h4>Operating Hours</h4>
                    <p>Sunday – Thursday: 8:30 AM – 5:00 PM (EET)</p>
                    <p>24/7 Technical Email Monitoring</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-form-col">
              <div className="contact-form-card">
                <h3>Send an Inquiry</h3>
                <p>Select your inquiry type to route your request directly to the appropriate Chemitec specialist team.</p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="export-footprint-section">
        <div className="export-container">
          <div className="section-header-block text-center">
            <span className="section-tag">GLOBAL FOOTPRINT</span>
            <h2 className="section-heading">Serving Food Industries Worldwide</h2>
            <p className="section-subtext">
              Chemitec International exports raw material solutions, custom improvers, and lab testing instruments across key international markets.
            </p>
          </div>
          <div className="region-cards-grid">
            <div className="region-card">
              <h3>Middle East & North Africa</h3>
              <p>Primary industrial mill supply, technical baking support, and direct equipment distribution.</p>
            </div>
            <div className="region-card">
              <h3>Europe</h3>
              <p>Specialty enzyme ingredient trade, ISO-compliant quality premixes, and partnership labs.</p>
            </div>
            <div className="region-card">
              <h3>Asia & Subcontinent</h3>
              <p>Grain fortification premix supply and industrial flour improver export.</p>
            </div>
            <div className="region-card">
              <h3>Americas</h3>
              <p>Raw material sourcing and collaborative research partnerships.</p>
            </div>
          </div>
        </div>
      </section>

      <CertMarquee />
      <Footer />
    </main>
  );
}
