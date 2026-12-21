'use client';

import { useEffect, useState } from 'react';
import devices from '@/data/lab-devices.json';
import { ScrollTrigger } from '@/lib/gsap';
import InquireButton from './InquireButton';
import { MailIcon } from './Icons';

const FILTERS = [
  { id: 'all', label: 'All Instruments & Services' },
  { id: 'chopin', label: 'CHOPIN Technologies' },
  { id: 'perten', label: 'PERTEN Instruments' },
  { id: 'services', label: 'QA Testing & Calibration' },
];

export default function AgencyCatalog() {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  return (
    <>
      <div className="category-filter-bar" role="tablist" aria-label="Instrument brand">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            className={`filter-btn${filter === f.id ? ' is-active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="products-grid agency-grid">
        {devices.map((d) => (
          <article
            key={d.code}
            className={`product-card agency-card${filter !== 'all' && d.category !== filter ? ' is-hidden' : ''}`}
            data-category={d.category}
          >
            <div className="product-card-media">
              <img src={d.image} alt={d.alt} loading="lazy" decoding="async" width={720} height={486} />{' '}
              <span className="product-type-badge lab-badge">{d.badge}</span>
              <div className="product-inquiry-status">
                <span className="status-indicator" /> <span className="status-text">Available for Inquiry &amp; Demo</span>
              </div>
            </div>
            <div className="product-card-content">
              <span className="product-code">{d.code}</span>
              <h3>{d.name}</h3>
              <p className="product-desc">{d.desc}</p>
              <div className="product-card-actions">
                <InquireButton product={d.inquiryProduct} category={d.inquiryCategory} code={d.code} variant="lab" label="Inquire / Request Quote & Demo" />
                <a href={d.emailHref} className="product-direct-email" aria-label={d.emailLabel} title="Direct Email">
                  <MailIcon size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
