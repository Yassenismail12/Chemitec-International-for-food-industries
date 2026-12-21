'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { setLenis, smoothScrollTo } from '@/lib/scroll';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smooth scrolling (Lenis) + same-page anchor handling. Mounted once in the root layout. */
function useSmoothScroll() {
  useEffect(() => {
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!prefersReducedMotion()) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.8,
        prevent: (node) =>
          !!node.closest?.('[data-lenis-prevent], .inquiry-modal, .mobile-nav-drawer, .contact-form') ||
          ['INPUT', 'TEXTAREA', 'SELECT', 'OPTION', 'BUTTON', 'LABEL'].includes(node.tagName),
      });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
    }

    // Same-page hash links (e.g. "#catalog", "/#processing" while on "/") scroll smoothly
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || !a.getAttribute('href')?.includes('#')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      // Wait for the mobile drawer to close before scrolling
      const delay = a.closest('.mobile-nav-drawer') ? 300 : 0;
      setTimeout(() => smoothScrollTo(target, -70), delay);
    };
    window.addEventListener('click', onClick, true);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    const onOrientation = () => setTimeout(refresh, 250);
    window.addEventListener('orientationchange', onOrientation);

    return () => {
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('load', refresh);
      window.removeEventListener('orientationchange', onOrientation);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);
}

/** Page-level scroll animations, rebuilt on every route change and fully reverted on leave. */
function useRouteAnimations(pathname: string) {
  useEffect(() => {
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // Hero intro
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      if (document.querySelector('.hero-bg-img')) heroTl.to('.hero-bg-img', { scale: 1, duration: 2.4, ease: 'power3.out' });
      if (document.querySelector('#hero .mask-target'))
        heroTl.to('#hero .mask-target', { y: '0%', duration: 1.4, stagger: 0.15 }, '-=2.0');
      if (document.querySelector('.hero-badge, .hero-footer-bar'))
        heroTl.from('.hero-badge, .hero-footer-bar', { opacity: 0, y: 30, duration: 1.2, stagger: 0.2 }, '-=1.0');

      // Pinned horizontal scroll (home "Processing" section), desktop only
      const track = document.querySelector<HTMLElement>('.horizontal-track');
      if (track) {
        const mm = gsap.matchMedia();
        mm.add('(min-width: 861px)', () => {
          const amount = () => track.scrollWidth - window.innerWidth;
          gsap.to(track, {
            x: () => -amount(),
            ease: 'none',
            scrollTrigger: {
              trigger: '.horizontal-scroll-container',
              start: 'top top',
              end: () => `+=${amount()}`,
              pin: true,
              scrub: 1.2,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        });
      }

      // Masked heading reveals
      gsap.utils.toArray<HTMLElement>('.mask-title-container').forEach((container) => {
        if (container.closest('#hero')) return;
        gsap.to(container.querySelectorAll('.mask-target'), {
          y: '0%',
          duration: 1.3,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: container, start: 'top 85%', toggleActions: 'play none none reverse' },
        });
      });

      // Image scale reveals
      gsap.utils.toArray<HTMLElement>('.reveal-img-wrapper').forEach((wrapper) => {
        if (wrapper.closest('.hero-bg-wrapper')) return;
        const img = wrapper.querySelector('.reveal-img');
        if (!img) return;
        gsap.to(img, {
          scale: 1,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: wrapper, start: 'top 88%', end: 'bottom 20%', toggleActions: 'play none none reverse' },
        });
      });

      // Parallax images
      if (!reduced) {
        gsap.utils.toArray<HTMLElement>('.parallax-img').forEach((img) => {
          const speed = parseFloat(img.dataset.parallaxSpeed || '') || 0.15;
          gsap.to(img, {
            y: `${speed * 140}px`,
            ease: 'none',
            scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });
      }

      // Number counters: <span class="js-counter" data-target="150" data-prefix="+">
      gsap.utils.toArray<HTMLElement>('.js-counter').forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        el.textContent = `${prefix}0${suffix}`;
        const proxy = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () =>
            gsap.to(proxy, {
              val: target,
              duration: 2.5,
              ease: 'power3.out',
              onUpdate: () => (el.textContent = `${prefix}${Math.floor(proxy.val)}${suffix}`),
            }),
        });
      });

      // About page: identity split reveal
      const identity = document.querySelector('.about-identity');
      if (identity) {
        const intro = identity.querySelectorAll('.identity-intro .section-tag, .identity-intro .section-heading');
        const copy = identity.querySelectorAll('.identity-copy p');
        const cards = identity.querySelectorAll('.mission-card, .vision-card');
        const video = identity.querySelector('.identity-video');
        const quote = identity.querySelector('.identity-quote');
        gsap.set(intro, { y: 30, opacity: 0 });
        gsap.set(copy, { y: 20, opacity: 0 });
        gsap.set(cards, { y: 30, opacity: 0 });
        if (video) gsap.set(video, { x: 30, opacity: 0, scale: 0.95 });
        if (quote) gsap.set(quote, { x: 30, opacity: 0 });
        ScrollTrigger.create({
          trigger: identity,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            tl.to(intro, { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 });
            tl.to(copy, { y: 0, opacity: 1, duration: 1.0, stagger: 0.15 }, '-=0.8');
            if (video) tl.to(video, { x: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power4.out' }, '-=1.0');
            tl.to(cards, { y: 0, opacity: 1, duration: 1.2, stagger: 0.2 }, '-=0.6');
            if (quote) tl.to(quote, { x: 0, opacity: 1, duration: 1.5, ease: 'power4.out' }, '-=1.0');
          },
        });
      }

      // About page: standards reveal
      const standards = document.querySelector('.about-standards');
      if (standards) {
        const copy = standards.querySelectorAll('.standards-copy > *');
        const video = standards.querySelector('.standards-video-wrapper');
        gsap.set(copy, { y: 30, opacity: 0 });
        if (video) gsap.set(video, { x: 30, opacity: 0, scale: 0.95 });
        ScrollTrigger.create({
          trigger: standards,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            tl.to(copy, { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 });
            if (video) tl.to(video, { x: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power4.out' }, '-=1.0');
          },
        });
      }
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize, { passive: true });
    // Re-measure once images/fonts on the new page have settled
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      // Arriving from another page with a hash (e.g. "/#processing")
      const target = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      if (target) smoothScrollTo(target, -70, 0.8);
    }, 400);

    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, [pathname]);
}

export default function MotionProvider() {
  const pathname = usePathname();
  useSmoothScroll();
  useRouteAnimations(pathname);
  return null;
}
