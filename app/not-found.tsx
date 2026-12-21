import Link from 'next/link';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <main>
      <section className="hero-section" style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
        <div className="hero-content" style={{ position: 'relative' }}>
          <span className="section-tag">404</span>
          <h1 className="section-heading" style={{ margin: '1rem 0 2rem' }}>This page could not be found.</h1>
          <Link href="/" className="btn-primary">Back to home</Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
