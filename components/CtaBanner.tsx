import { SITE } from '@/lib/site';
import { ArrowRight, ArrowUpRight } from './Icons';

/** Big "Inquiry? CONTACT US." banner. `home` is the animated full-bleed variant used on the landing page. */
export function HomeCtaBanner() {
  return (
    <div className="cta-hero-banner">
      <div className="reveal-img-wrapper banner-img-container">
        <img
          src="/images/photos/cta-cupcakes.webp"
          alt="MONTANA® cupcakes"
          className="reveal-img cta-bg-img"
          loading="lazy"
          decoding="async"
        />
        <div className="cta-banner-overlay" />
      </div>
      <div className="cta-banner-content">
        <span className="section-tag light-tag">CONTACT</span>
        <div className="mask-title-container">
          <h2 className="massive-cta-title">
            <div className="mask-line"><span className="mask-target">Inquiry?</span></div>
            <div className="mask-line"><span className="mask-target highlight-cta">CONTACT US.</span></div>
          </h2>
        </div>
        <a href={`mailto:${SITE.email}`} className="btn-large-cta">
          <span>Reach Us</span>
          <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}

export default function CtaBanner({ alt = 'Chemitec team and product development' }: { alt?: string }) {
  return (
    <section className="cta-footer-section about-cta">
      <div className="cta-hero-banner">
        <div className="banner-img-container">
          <img className="cta-bg-img" src="/images/photos/quality.webp" alt={alt} loading="lazy" decoding="async" />
        </div>
        <div className="cta-banner-overlay" />
        <div className="cta-banner-content">
          <span className="section-tag light-tag">CONTACT</span>
          <h2 className="massive-cta-title">
            <span>Inquiry?</span>
            <span className="highlight-cta">CONTACT US.</span>
          </h2>
          <a href={`mailto:${SITE.email}`} className="btn-large-cta">
            <span>Reach Us</span>
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
