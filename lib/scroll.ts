import type Lenis from 'lenis';

let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const getLenis = () => lenis;

/** Smoothly scrolls to an element or Y position, falling back to native smooth scroll. */
export function smoothScrollTo(target: HTMLElement | number, offset = 0, duration = 1.2) {
  if (lenis) {
    lenis.scrollTo(target, { offset, duration });
    return;
  }
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: y + offset, behavior: 'smooth' });
}
