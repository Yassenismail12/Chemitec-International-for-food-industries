import { CERTIFICATIONS } from '@/lib/site';

export default function CertMarquee({ tag = 'GLOBAL CERTIFICATIONS' }: { tag?: string }) {
  return (
    <section id="certifications" className="certifications-marquee-section">
      <div className="certifications-header">
        <span className="section-tag">{tag}</span>
      </div>
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            // The second group is a visual duplicate for the seamless loop
            <div className="marquee-group" key={group} aria-hidden={group === 1 || undefined}>
              {CERTIFICATIONS.map((c) => (
                <div className="cert-logo-item" key={c.name}>
                  <img src={c.src} alt={group === 0 ? `${c.name} Logo` : ''} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
