import type { Metadata } from 'next';
import CertMarquee from '@/components/CertMarquee';
import CtaBanner from '@/components/CtaBanner';
import Footer from '@/components/Footer';
import LazyVideo from '@/components/LazyVideo';
import Timeline from '@/components/Timeline';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    '30+ years of food science excellence serving flour mills, industrial bakeries, and food manufacturers across Egypt and the MENA region.',
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <section id="hero" className="hero-section about-hero">
        <div className="hero-bg-wrapper">
          <img src="/images/photos/about.webp" alt="Chemitec International — food ingredients expertise" className="hero-bg-img" fetchPriority="high" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-title-wrapper">
            <h1 className="hero-title">
              <div className="mask-line">
                <span className="mask-target">About</span>
              </div>
              <div className="mask-line">
                <span className="mask-target highlight-text">Chemitec.</span>
              </div>
            </h1>
          </div>
          <div className="hero-footer-bar">
            <p className="hero-description">
              30+ years of food science excellence — serving flour mills, industrial bakeries, and food manufacturers across Egypt and the MENA region with trusted ingredients, functional systems, and world-class laboratory solutions.
            </p>
            <div className="scroll-indicator">
              <span>SCROLL TO EXPLORE</span>
              <div className="scroll-line" />
            </div>
          </div>
          <div className="about-hero-stats">
            <div className="hero-stat-pill">
              <strong className="js-counter" data-target="30" data-prefix="" data-suffix="+">30+</strong>
              {" "}
              <span>Years Excellence</span>
            </div>
            <div className="hero-stat-pill">
              <strong className="js-counter" data-target="150" data-prefix="+" data-suffix="">+150</strong>
              {" "}
              <span>Products Supplied</span>
            </div>
            <div className="hero-stat-pill">
              <strong className="js-counter" data-target="100" data-prefix="" data-suffix="%">100%</strong>
              {" "}
              <span>Quality Certified</span>
            </div>
          </div>
        </div>
      </section>
      <section className="about-identity">
        <div className="identity-top-split">
          <div className="identity-intro">
            <span className="section-tag">WHO WE ARE</span>
            <h2 className="section-heading">BEST PRODUCTION PARTNER</h2>
          </div>
          <div className="identity-video">
            <LazyVideo className="identity-bg-video" src="/videos/identity.mp4" poster="/videos/identity-poster.webp" />
          </div>
        </div>
        <div className="identity-grid">
          <div className="identity-copy">
            <p>
              Chemitec International has built its reputation on delivering dependable ingredients and technical solutions for the food industry, combining scientific knowledge with real-world manufacturing expertise.
            </p>
            <div className="mission-vision-grid">
              <div className="mission-card">
                <div className="card-icon-header">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m16 12-4-4-4 4" />
                    <path d="M12 16V8" />
                  </svg>
                  <h3>Our Mission</h3>
                </div>
                <p>
                  Empowering food manufacturers worldwide through advanced science, rigorous safety standards, and customized ingredient systems.
                </p>
              </div>
              <div className="vision-card">
                <div className="card-icon-header">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <h3>Our Vision</h3>
                </div>
                <p>
                  Setting global benchmarks in food industry innovation, sustainability, and quality assurance for generations to come.
                </p>
              </div>
            </div>
          </div>
          <div className="identity-quote">
            <span className="quote-kicker">Our approach</span>
            <blockquote>
              "We turn complex production needs into practical, high-performing solutions that help people and businesses grow with confidence."
            </blockquote>
          </div>
        </div>
      </section>
      <section className="about-pillars">
        <div className="pillar-header">
          <span className="section-tag">WHAT DRIVES US</span>
          <h2 className="section-heading">Powered by Innovation.</h2>
        </div>
        <div className="pillar-grid">
          <article className="pillar-card">
            <div className="pillar-card-top">
              <span className="pillar-number">01</span>
              <div className="pillar-card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v8" />
                  <path d="m4.93 10.93 4.24 4.24" />
                  <path d="M2 18h8" />
                  <path d="M20 18h2" />
                  <path d="m19.07 10.93-4.24 4.24" />
                  <path d="M22 6h-4" />
                  <path d="M6 6H2" />
                  <path d="M16 18a4 4 0 0 1-8 0" />
                </svg>
              </div>
            </div>
            <h3>Innovation</h3>
            <p>
              We constantly refine products and processes to meet evolving market demands with smarter, safer, and more efficient results.
            </p>
          </article>
          <article className="pillar-card">
            <div className="pillar-card-top">
              <span className="pillar-number">02</span>
              <div className="pillar-card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
            </div>
            <h3>Quality</h3>
            <p>
              From raw materials to final application, we uphold strict standards to protect performance, consistency, and trust.
            </p>
          </article>
          <article className="pillar-card">
            <div className="pillar-card-top">
              <span className="pillar-number">03</span>
              <div className="pillar-card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
            </div>
            <h3>Partnership</h3>
            <p>
              We collaborate closely with our clients to understand operational challenges and deliver solutions that support sustainable growth.
            </p>
          </article>
          <article className="pillar-card">
            <div className="pillar-card-top">
              <span className="pillar-number">04</span>
              <div className="pillar-card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </div>
            </div>
            <h3>Responsibility</h3>
            <p>Our work is rooted in practical accountability, transparent processes, and a commitment to long-term value.</p>
          </article>
        </div>
      </section>
      <Timeline />
      <CertMarquee />
      <section className="about-standards">
        <div className="standards-copy">
          <span className="section-tag">OUR STANDARDS</span>
          <h2 className="section-heading">Quality Without Compromise.</h2>
          <p>
            Every solution we deliver is grounded in disciplined processes, thorough validation, and a clear understanding of what manufacturers need to stay competitive and compliant.
          </p>
          <ul className="standard-list">
            <li>Stringent documentation and quality assurance controls</li>
            <li>Technical support tailored to production realities</li>
            <li>Focused partnership from product concept to delivery</li>
            <li>Reliable supply and operational continuity for growing brands</li>
          </ul>
        </div>
        <div className="standards-video-wrapper">
          <LazyVideo className="standards-bg-video" src="/videos/hero.mp4" poster="/videos/hero-poster.webp" />
        </div>
      </section>

      <CtaBanner />
      <Footer />
    </main>
  );
}
