'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { NAV_LINKS, SITE } from '@/lib/site';
import { ChevronRight, CloseIcon, MailIcon, MoonIcon, PhoneIcon, SunIcon } from './Icons';
import { ScrollTrigger } from '@/lib/gsap';

type Theme = 'light' | 'dark';

function applyTheme(theme: Theme) {
  if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
  else document.documentElement.removeAttribute('data-theme');
  ScrollTrigger.refresh();
}

export default function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>('light');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sync with the theme applied by the inline boot script in <head>
  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  // Close the drawer whenever the route changes
  useEffect(() => setDrawerOpen(false), [pathname]);

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('chemitec-theme', next);
    } catch {}
    setTheme(next);
    applyTheme(next);
  };

  const isActive = (match: string) => match !== '' && pathname.startsWith(match);
  const isHome = pathname === '/';
  // On the home page, section links stay in-page so smooth scrolling handles them
  const hrefFor = (href: string) => (isHome && href.startsWith('/#') ? href.slice(1) : href);

  return (
    <>
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <div className="header-container">
          <Link href="/" className="brand-logo" aria-label="Chemitec International Home">
            <img src="/images/logo.webp" alt="Chemitec International Logo" className="brand-logo-img" width={640} height={203} />
          </Link>
          <nav className="nav-menu" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <Link key={l.label} href={hrefFor(l.href)} className={`nav-link${isActive(l.match) ? ' is-active' : ''}`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button
              type="button"
              id="themeToggle"
              className="theme-toggle-btn"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              onClick={toggleTheme}
            >
              {theme === 'light' ? <MoonIcon className="moon-icon" /> : <SunIcon className="sun-icon" />}
              <span className="theme-text">{theme === 'light' ? 'DARK' : 'LIGHT'}</span>
            </button>
            <Link href="/contact" className={`btn-primary header-contact-btn${isActive('/contact') ? ' is-active' : ''}`}>
              Contact Us
            </Link>
            <button
              type="button"
              className={`mobile-menu-toggle${drawerOpen ? ' is-active' : ''}`}
              aria-label="Toggle navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobileDrawer"
              onClick={(e) => {
                e.stopPropagation();
                setDrawerOpen((o) => !o);
              }}
            >
              <span className="hamburger-box">
                <span className="hamburger-inner" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <aside
        id="mobileDrawer"
        className={`mobile-nav-drawer${drawerOpen ? ' is-open' : ''}`}
        data-lenis-prevent=""
        aria-hidden={!drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        inert={!drawerOpen}
      >
        <div className="mobile-drawer-backdrop" onClick={closeDrawer} />
        <div className="mobile-drawer-panel" data-lenis-prevent="">
          <div className="mobile-drawer-header">
            <Link href="/" className="brand-logo" aria-label="Chemitec International Home" onClick={closeDrawer}>
              <img src="/images/logo.webp" alt="Chemitec International Logo" className="brand-logo-img" width={640} height={203} />
            </Link>
            <button type="button" className="mobile-drawer-close" aria-label="Close navigation menu" onClick={closeDrawer}>
              <CloseIcon />
            </button>
          </div>

          <nav className="mobile-drawer-nav" aria-label="Mobile">
            {[...NAV_LINKS, { href: '/contact', label: 'Contact Us', match: '/contact' }].map((l) => (
              <Link
                key={l.label}
                href={hrefFor(l.href)}
                className={`mobile-nav-link${isActive(l.match) || (isHome && l.label === 'Origin') ? ' is-active' : ''}`}
                onClick={closeDrawer}
              >
                <span className="link-label">{l.label}</span>
                <ChevronRight className="link-arrow" />
              </Link>
            ))}
          </nav>

          <div className="mobile-drawer-footer">
            <div className="drawer-contact-card">
              <a href={`tel:${SITE.phone}`} className="drawer-contact-item">
                <PhoneIcon />
                <span>{SITE.phone}</span>
              </a>
              <a href={`mailto:${SITE.email}`} className="drawer-contact-item">
                <MailIcon />
                <span>{SITE.email}</span>
              </a>
            </div>
            <Link href="/contact" className="btn-primary drawer-cta-btn" onClick={closeDrawer}>
              Contact Us
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
