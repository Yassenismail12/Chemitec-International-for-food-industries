'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { mailto } from '@/lib/site';
import { SendIcon } from './Icons';

const CATEGORIES = [
  { id: 'general', pill: 'General', label: 'General Inquiry' },
  { id: 'b2b', pill: 'B2B Industrial', label: 'B2B Industrial Flour Improvers' },
  { id: 'b2c', pill: 'B2C Retail', label: 'B2C Retail Products' },
  { id: 'lab', pill: 'Lab Devices & Agency', label: 'Lab Devices & Agency Specs' },
  { id: 'export', pill: 'Export & Logistics', label: 'Export & International Logistics' },
];

/**
 * Contact form. The site is static (no backend), so submitting composes a fully
 * pre-filled email in the visitor's mail app addressed to the Chemitec inbox.
 */
export default function ContactForm() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [feedback, setFeedback] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!feedback) return;
    const t = setTimeout(() => setFeedback(''), 8000);
    return () => clearTimeout(t);
  }, [feedback]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || '').trim();
    const body =
      `Dear Chemitec International Team,\n\n` +
      `INQUIRY TYPE: ${category.label}\n` +
      `FULL NAME: ${get('fullName')}\n` +
      `COMPANY: ${get('company')}\n` +
      `EMAIL: ${get('email')}\n` +
      `PHONE: ${get('phone') || 'Not specified'}\n` +
      `COUNTRY / REGION: ${get('country')}\n\n` +
      `MESSAGE:\n${get('message')}\n`;
    window.location.href = mailto(`[${category.label}] ${get('company')} - ${get('fullName')}`, body);
    setFeedback(
      'Your email app is opening with the inquiry ready to send. If nothing opens, email us directly at info@chemitecgroup.net.',
    );
    formRef.current?.reset();
    setCategory(CATEGORIES[0]);
  };

  return (
    <>
      <div className="inquiry-category-selector" role="radiogroup" aria-label="Inquiry type">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={category.id === c.id}
            className={`category-pill${category.id === c.id ? ' is-active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c.pill}
          </button>
        ))}
      </div>

      <form ref={formRef} id="contactForm" className="contact-form" onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="fullName">Full Name *</label>
            <input type="text" id="fullName" name="fullName" required placeholder="John Doe" autoComplete="name" />
          </div>
          <div className="form-group">
            <label htmlFor="company">Company / Flour Mill *</label>
            <input type="text" id="company" name="company" required placeholder="Chemitec Industries" autoComplete="organization" />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input type="email" id="email" name="email" required placeholder="john@company.com" autoComplete="email" />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" name="phone" placeholder="+20 123 456 7890" autoComplete="tel" />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="country">Country / Region *</label>
          <input type="text" id="country" name="country" required placeholder="Egypt / Saudi Arabia / UAE / France..." autoComplete="country-name" />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message / Specification Details *</label>
          <textarea id="message" name="message" rows={5} required placeholder="Specify your flour improver requirements, dough challenges, or lab device specs..." />
        </div>
        <button type="submit" className="btn-primary btn-submit-form">
          <span>Send Inquiry</span> <SendIcon />
        </button>
        <div
          className={`form-feedback-message${feedback ? ' is-success' : ''}`}
          role="status"
          style={{ display: feedback ? 'block' : 'none' }}
        >
          {feedback}
        </div>
      </form>
    </>
  );
}
