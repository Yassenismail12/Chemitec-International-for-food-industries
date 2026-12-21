'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { getLenis, smoothScrollTo } from '@/lib/scroll';

type Era = 'all' | '1990s' | '2000s' | '2010s' | 'today';

const NAV: { era: Era; year?: string; label: string }[] = [
  { era: 'all', label: 'All Eras' },
  { era: '1990s', year: '1990s', label: 'Inception' },
  { era: '2000s', year: '2000s', label: 'Agencies' },
  { era: '2010s', year: '2010s', label: 'Certifications' },
  { era: 'today', year: 'TODAY', label: 'Global Reach' },
];

const STATS = [
  { value: 30, suffix: '+', label: 'Years in Food Industry', icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></> },
  { value: 150, suffix: '+', label: 'Commercial Formulations', icon: <path d="M10 2v7.31M14 2v7.31M8.5 2h7M14 9.3a6.5 6.5 0 1 1-4 0" /> },
  {
    value: 100, suffix: '+', label: 'Customers Worldwide',
    icon: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  },
  { value: 7, suffix: '', label: 'Global Certifications', icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></> },
];

const MILESTONES: {
  era: Exclude<Era, 'all'>;
  side: 'left' | 'right';
  pill?: string;
  title: string;
  desc: string;
  img: string;
  alt: string;
  nodeLabel: string;
}[] = [
  {
    era: '1990s', side: 'left', pill: '1990s • INCEPTION', title: 'Foundations & Industrial Heritage',
    desc: 'Established in Egypt as a specialized food science and enzyme solutions pioneer, establishing deep technical expertise in industrial wheat milling and commercial bakery systems.',
    img: '/images/photos/wheat-heritage.webp', alt: 'Chemitec wheat flour milling science and industrial heritage', nodeLabel: 'Jump to 1990s milestone',
  },
  {
    era: '2000s', side: 'right', pill: '2000s • EXPANSION', title: 'Scale & Exclusive Agency Representation',
    desc: 'Expanded our proprietary formulation catalog to over 100+ commercial products and secured the official authorized agency for world leaders PERTEN Instruments and CHOPIN Technologies across Egypt and North Africa.',
    img: '/images/photos/iris.webp', alt: 'Precision cereal laboratory analysis instruments by PERTEN and CHOPIN', nodeLabel: 'Jump to 2000s milestone',
  },
  {
    era: '2010s', side: 'left', pill: '2010s • ACCREDITATIONS', title: 'Global Standards & Regional Growth',
    desc: 'Attained top-tier international certifications including ISO 22000, FSSC 22000, BRCGS, ISO 9001, and HALAL. Opened our corporate branch in Cairo to accelerate technical services across the Middle East & North Africa.',
    img: '/images/photos/quality.webp', alt: 'Certified food quality assurance and safety auditing facility', nodeLabel: 'Jump to 2010s milestone',
  },
  {
    era: 'today', side: 'right', title: 'Modern Solutions & Brand Leadership',
    desc: 'Serving 100+ industry-leading clients worldwide with 150+ specialized formulations across CILA® (B2B Industrial Solutions) and MONTANA® (B2C Premium Consumer Products), backed by accredited analytical laboratory support.',
    img: '/images/photos/has.webp', alt: 'Modern commercial formulations for CILA B2B and MONTANA B2C', nodeLabel: 'Jump to present milestone',
  },
];

export default function Timeline() {
  const [active, setActive] = useState<Era>('all');
  const [pulse, setPulse] = useState<Era | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  // Spine progress + active-era tracking
  useEffect(() => {
    const track = trackRef.current!;
    const section = sectionRef.current!;
    const milestones = Array.from(section.querySelectorAll<HTMLElement>('.timeline-milestone'));
    const update = () => {
      const r = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const pct = Math.min(100, Math.max(0, ((vh * 0.75 - r.top) / (r.height + vh * 0.4)) * 100));
      if (fillRef.current) fillRef.current.style.height = `${pct}%`;
      let era: Era = 'all';
      for (const m of milestones) {
        const mr = m.getBoundingClientRect();
        if (mr.top <= vh * 0.55 && mr.bottom >= vh * 0.15) era = m.dataset.year as Era;
      }
      if (r.top > vh * 0.6) era = 'all';
      setActive(era);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    const lenis = getLenis();
    lenis?.on('scroll', update);
    return () => {
      window.removeEventListener('scroll', update);
      lenis?.off('scroll', update);
    };
  }, []);

  // Entrance reveals
  useEffect(() => {
    const section = sectionRef.current!;
    const mobile = window.innerWidth <= 860;
    const ctx = gsap.context(() => {
      const header = section.querySelector('.timeline-header');
      const stats = section.querySelector('.timeline-stats-row');
      gsap.set(header, { opacity: 0, y: 25 });
      gsap.set(stats, { opacity: 0, y: 30 });
      section.querySelectorAll<HTMLElement>('.timeline-milestone').forEach((m) => {
        const left = m.dataset.side === 'left';
        gsap.set(m.querySelector('.milestone-content--text'), { opacity: 0, x: mobile ? 0 : left ? -40 : 40, y: mobile ? 25 : 0 });
        gsap.set(m.querySelector('.milestone-content--media'), { opacity: 0, x: mobile ? 0 : left ? 40 : -40, y: mobile ? 25 : 0 });
        gsap.set(m.querySelector('.milestone-node'), { opacity: 0, scale: 0.35 });
      });
    }, section);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const t = entry.target as HTMLElement;
          io.unobserve(t);
          ctx.add(() => {
            if (t.classList.contains('timeline-header')) {
              gsap.to(t, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });
            } else if (t.classList.contains('timeline-stats-row')) {
              gsap.to(t, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' });
              t.querySelectorAll<HTMLElement>('[data-count-target]').forEach((el) => {
                const obj = { val: 0 };
                gsap.to(obj, {
                  val: Number(el.dataset.countTarget),
                  duration: 1.8,
                  ease: 'power2.out',
                  onUpdate: () => (el.textContent = String(Math.round(obj.val))),
                });
              });
            } else {
              gsap.to(t.querySelector('.milestone-node'), { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.8)' });
              gsap.to(t.querySelector('.milestone-content--text'), { opacity: 1, x: 0, y: 0, duration: 0.75, ease: 'power3.out', delay: 0.08 });
              gsap.to(t.querySelector('.milestone-content--media'), {
                opacity: 1, x: 0, y: 0, duration: 0.85, ease: 'power3.out', delay: 0.15,
                onComplete: () => t.classList.add('is-revealed'),
              });
            }
          });
        }
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.15 },
    );
    section.querySelectorAll('.timeline-header, .timeline-stats-row, .timeline-milestone').forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  const jumpTo = (era: Era) => {
    const target = era === 'all' ? sectionRef.current : document.getElementById(`milestone-${era}`);
    if (!target) return;
    smoothScrollTo(target, era === 'all' ? -80 : -130);
    setPulse(era);
    setTimeout(() => setPulse(null), 1200);
  };

  return (
    <section className="about-timeline" id="journey" ref={sectionRef}>
      <div className="timeline-header">
        <span className="section-tag">OUR JOURNEY</span>
        <h2 className="section-heading">Three Decades of Growth, Innovation &amp; Operational Excellence.</h2>
        <p className="timeline-subheading">
          Tracing our evolution from a specialized Egyptian ingredient pioneer to a globally certified food science and laboratory technology leader.
        </p>
      </div>

      <div className="timeline-stats-row">
        {STATS.map((s) => (
          <div className="timeline-stat-item" key={s.label}>
            <div className="stat-icon-wrap" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {s.icon}
              </svg>
            </div>
            <div className="stat-number-wrap">
              <span className="timeline-stat-num" data-count-target={s.value}>{s.value}</span>
              <span className="timeline-stat-suffix">{s.suffix}</span>
            </div>
            <span className="timeline-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="timeline-nav-wrapper">
        <div className="timeline-nav" role="tablist" aria-label="Timeline Eras">
          {NAV.map((n) => (
            <button
              key={n.era}
              type="button"
              role="tab"
              aria-selected={active === n.era}
              className={`timeline-nav-btn${n.era === 'today' ? ' timeline-nav-btn--now' : ''}${active === n.era ? ' active' : ''}`}
              onClick={() => {
                setActive(n.era);
                jumpTo(n.era);
              }}
            >
              <span className={`timeline-nav-dot${n.era === 'today' ? ' live-dot' : ''}`} />{' '}
              {n.year ? (
                <>
                  <span className="nav-btn-year">{n.year}</span> <span className="nav-btn-label">{n.label}</span>
                </>
              ) : (
                <span>{n.label}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="timeline-track" ref={trackRef}>
        <div className="timeline-spine">
          <div className="timeline-spine-fill" ref={fillRef} />
        </div>

        {MILESTONES.map((m, i) => {
          const pulsing = pulse === m.era;
          const text = (
            <div className="milestone-content milestone-content--text">
              {m.pill && (
                <span
                  className="milestone-pill"
                  style={pulsing ? { borderColor: 'var(--brand-green)', transform: 'scale(1.08)' } : undefined}
                >
                  {m.pill}
                </span>
              )}
              <h3 className="milestone-title">{m.title}</h3>
              <p className="milestone-desc">{m.desc}</p>
            </div>
          );
          const media = (
            <div className="milestone-content milestone-content--media">
              <div className="milestone-img-wrapper">
                <img src={m.img} alt={m.alt} className="milestone-img" loading="lazy" decoding="async" />
              </div>
            </div>
          );
          const node = (
            <div
              className="milestone-node"
              role="button"
              tabIndex={0}
              aria-label={m.nodeLabel}
              onClick={() => jumpTo(m.era)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  jumpTo(m.era);
                }
              }}
            >
              <span
                className={`milestone-dot${m.era === 'today' ? ' milestone-dot--active' : ''}`}
                style={pulsing ? { transform: 'scale(1.4)', backgroundColor: 'var(--brand-green)' } : undefined}
              />
            </div>
          );
          return (
            <Fragment key={m.era}>
              <article className="timeline-milestone" id={`milestone-${m.era}`} data-side={m.side} data-year={m.era}>
                {m.side === 'left' ? <>{text}{node}{media}</> : <>{media}{node}{text}</>}
              </article>
              {i === 0 && (
                <div className="timeline-loop-divider" aria-hidden="true">
                  <svg className="timeline-loop-svg" width="48" height="96" viewBox="0 0 48 96" fill="none">
                    <path d="M24 0 V24 C24 38 6 34 6 52 C6 70 42 70 42 52 C42 34 24 38 24 72 V96" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
