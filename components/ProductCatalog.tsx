'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { MAIN_FILTERS, PRODUCTS, SUB_FILTERS, type Product } from '@/data/products';
import { mailto } from '@/lib/site';
import { ScrollTrigger } from '@/lib/gsap';
import { smoothScrollTo } from '@/lib/scroll';
import InquireButton from './InquireButton';
import { ChevronLeft, ChevronRight, MailIcon } from './Icons';

const PER_PAGE = 6;
type Main = 'b2b' | 'b2c';

function pageList(current: number, total: number): (number | 'dots')[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 3) return [1, 2, 3, 'dots', total];
  if (current >= total - 2) return [1, 'dots', total - 2, total - 1, total];
  return [1, 'dots', current, 'dots', total];
}

function ProductCard({ p, hidden }: { p: Product; hidden: boolean }) {
  return (
    <article className={`product-card${hidden ? ' is-hidden' : ''}`} data-category={p.category} data-subcategory={p.subcategory}>
      <div className="product-card-media">
        <img src={p.image} alt={p.name} loading="lazy" decoding="async" width={720} height={480} />
        <div className="product-badge-group">
          <span className={`product-type-badge ${p.category}-badge`}>{p.typeBadge}</span>
          <span className="product-subcat-badge">{p.subcatBadge}</span>
        </div>
        <div className="product-inquiry-status">
          <span className="status-indicator" />
          <span className="status-text">Available for Inquiry</span>
        </div>
      </div>
      <div className="product-card-content">
        <span className="product-code">{p.code}</span>
        <h3>{p.name}</h3>
        <p className="product-desc">{p.desc}</p>
        <div className="product-card-actions">
          <InquireButton product={p.name} category={p.inquiryCategory} code={p.code} />
          <a href={mailto(`Inquiry ${p.name}`)} className="product-direct-email" aria-label={`Direct email inquiry for ${p.name}`} title="Direct Email">
            <MailIcon size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProductCatalog() {
  const [main, setMain] = useState<Main>('b2b');
  const [sub, setSub] = useState('all');
  const [page, setPage] = useState(1);
  const scrollOnChange = useRef(false);

  // Restore filters from the URL (?cat=b2c&sub=b2c-mixes&page=2) so views can be shared
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const cat = q.get('cat');
    if (cat === 'b2b' || cat === 'b2c') setMain(cat);
    const s = q.get('sub');
    if (s && SUB_FILTERS[(cat as Main) || 'b2b']?.some((f) => f.id === s)) setSub(s);
    const pg = parseInt(q.get('page') || '', 10);
    if (pg > 1) setPage(pg);
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const p of PRODUCTS) {
      c[p.category] = (c[p.category] || 0) + 1;
      c[p.subcategory] = (c[p.subcategory] || 0) + 1;
    }
    return c;
  }, []);

  const matching = useMemo(
    () => PRODUCTS.filter((p) => p.category === main && (sub === 'all' || p.subcategory === sub)),
    [main, sub],
  );
  const totalPages = Math.max(1, Math.ceil(matching.length / PER_PAGE));
  const current = Math.min(Math.max(page, 1), totalPages);
  const visible = useMemo(() => new Set(matching.slice((current - 1) * PER_PAGE, current * PER_PAGE)), [matching, current]);

  useEffect(() => {
    const q = new URLSearchParams();
    if (main !== 'b2b') q.set('cat', main);
    if (sub !== 'all') q.set('sub', sub);
    if (current > 1) q.set('page', String(current));
    const qs = q.toString();
    history.replaceState(history.state, '', `${location.pathname}${qs ? `?${qs}` : ''}${location.hash}`);
    ScrollTrigger.refresh();
    if (scrollOnChange.current) {
      scrollOnChange.current = false;
      const el = document.getElementById('catalog');
      if (el) smoothScrollTo(el, -80, 0.8);
    }
  }, [main, sub, current]);

  const selectMain = (m: Main) => {
    setMain(m);
    setSub('all');
    setPage(1);
  };
  const goTo = (n: number) => {
    scrollOnChange.current = true;
    setPage(n);
  };
  const reset = () => selectMain('b2b');

  return (
    <>
      <div className="catalog-controls-container">
        <div className="category-filter-bar" role="tablist" aria-label="Product range">
          {MAIN_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={main === f.id}
              className={`filter-btn${main === f.id ? ' is-active' : ''}`}
              onClick={() => selectMain(f.id)}
            >
              {`${f.label} • ${counts[f.id]})`}
            </button>
          ))}
        </div>

        <div className={`subcategory-filter-bar ${main}-subfilters`} style={{ display: 'flex' }}>
          <button type="button" className={`subfilter-btn${sub === 'all' ? ' is-active' : ''}`} onClick={() => { setSub('all'); setPage(1); }}>
            {`All ${MAIN_FILTERS.find((f) => f.id === main)!.brand}${main === 'b2b' ? ' B2B' : ''} (${counts[main]})`}
          </button>
          {SUB_FILTERS[main].map((f) => (
            <button
              key={f.id}
              type="button"
              className={`subfilter-btn${sub === f.id ? ' is-active' : ''}`}
              onClick={() => { setSub(f.id); setPage(1); }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="visually-hidden" aria-live="polite">
        {`Showing ${matching.length} of ${PRODUCTS.length} formulations (Page ${current} of ${totalPages})`}
      </p>

      <div className="products-grid">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.name} p={p} hidden={!visible.has(p)} />
        ))}
        {matching.length === 0 && (
          <div className="products-empty-state" style={{ display: 'block' }}>
            <div className="empty-state-icon">🔍</div>
            <h3>No matching products found. Try adjusting your category filter.</h3>
            <button type="button" className="btn-primary" onClick={reset}>Reset All Filters</button>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <nav className="pagination-container" aria-label="Product Catalog Pagination" style={{ display: 'flex' }}>
          <button
            type="button"
            className={`page-btn page-prev${current <= 1 ? ' is-disabled' : ''}`}
            aria-label="Previous Page"
            title="Previous Page"
            disabled={current <= 1}
            onClick={() => goTo(current - 1)}
          >
            <ChevronLeft />
          </button>
          <div className="page-numbers">
            {pageList(current, totalPages).map((n, i) =>
              n === 'dots' ? (
                <span key={`d${i}`} className="page-dots" aria-hidden="true">. . . .</span>
              ) : (
                <button
                  key={n}
                  type="button"
                  className={`page-btn${n === current ? ' active is-active' : ''}`}
                  aria-label={`Page ${n}`}
                  aria-current={n === current ? 'page' : undefined}
                  onClick={() => n !== current && goTo(n)}
                >
                  <span className="page-prefix">Page </span>
                  <span className="page-number">{n}</span>
                </button>
              ),
            )}
          </div>
          <button
            type="button"
            className={`page-btn page-next${current >= totalPages ? ' is-disabled' : ''}`}
            aria-label="Next Page"
            title="Next Page"
            disabled={current >= totalPages}
            onClick={() => goTo(current + 1)}
          >
            <ChevronRight size={20} />
          </button>
        </nav>
      )}
    </>
  );
}
