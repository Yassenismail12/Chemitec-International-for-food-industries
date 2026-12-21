import Link from 'next/link';
import { CERTIFICATIONS, FOOTER_CERT_ORDER, SITE } from '@/lib/site';

const footerCerts = FOOTER_CERT_ORDER.map((n) => CERTIFICATIONS.find((c) => c.name === n)!);

export default function Footer({ id = 'footer' }: { id?: string }) {
  return (
    <footer id={id || undefined} className="footer-bottom">
      <div className="footer-container">
        <div className="footer-col brand-col">
          <Link href="/" className="brand-logo footer-logo" aria-label="Chemitec International Home">
            <img src="/images/logo.webp" alt="Chemitec International Logo" className="brand-logo-img footer-logo-img" width={640} height={203} loading="lazy" decoding="async" />
          </Link>
          <p className="footer-desc">Pioneering premier raw materials and industrial flour solutions for the global food sector.</p>
        </div>

        <div className="footer-col certs-col">
          <h4>CERTIFICATIONS</h4>
          <div className="footer-cert-logos">
            {footerCerts.map((c) => (
              <img key={c.name} src={c.src} alt={c.name} className="footer-partner-logo" loading="lazy" decoding="async" />
            ))}
          </div>
        </div>

        <div className="footer-col contact-col">
          <h4>CONTACT &amp; HEADQUARTERS</h4>
          <p>
            {SITE.offices.map((o, i) => (
              <span key={o.city}>
                <strong>{o.city}:</strong> {o.address}
                {i < SITE.offices.length - 1 && <br />}
              </span>
            ))}
          </p>
          <a href={`tel:${SITE.phone}`} className="footer-phone">{SITE.phone}</a>
          <br />
          <a href={`mailto:${SITE.salesEmail}`} className="footer-phone">{SITE.salesEmail}</a>
          <br />
          <a href={`mailto:${SITE.email}`} className="footer-phone">{SITE.email}</a>
        </div>
      </div>

      <div className="footer-legal-bar">
        <p>&copy; {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
