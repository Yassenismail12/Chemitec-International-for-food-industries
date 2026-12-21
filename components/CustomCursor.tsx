'use client';

import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, .btn-primary, .btn-large-cta, .grid-item, input, select, textarea, label';

/** Gold dot + trailing ring cursor, only on fine pointers (mouse / trackpad). */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const d = dot.current!;
    const r = ring.current!;
    let mx = 0, my = 0, rx = 0, ry = 0, raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      d.style.left = `${mx}px`;
      d.style.top = `${my}px`;
    };
    const loop = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      r.style.left = `${rx}px`;
      r.style.top = `${ry}px`;
      raf = requestAnimationFrame(loop);
    };
    // Event delegation so elements rendered later (filters, modals) also get the hover state
    const onOver = (e: MouseEvent) => {
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      r.style.width = hit ? '65px' : '40px';
      r.style.height = hit ? '65px' : '40px';
      r.style.borderColor = hit ? 'rgba(212, 175, 55, 0.9)' : 'rgba(212, 175, 55, 0.5)';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dot} data-cursor-dot="" aria-hidden="true" />
      <div className="cursor-outline" ref={ring} data-cursor-outline="" aria-hidden="true" />
    </>
  );
}
