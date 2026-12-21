'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { SITE, mailto } from '@/lib/site';
import { getLenis } from '@/lib/scroll';
import { CloseIcon, SendIcon } from './Icons';

export type InquiryItem = { product: string; category?: string; code?: string; variant?: 'product' | 'lab' };

const InquiryContext = createContext<(item: InquiryItem) => void>(() => {});

/** Opens the shared product-inquiry dialog from anywhere below <InquiryProvider>. */
export const useInquiry = () => useContext(InquiryContext);

const COPY = {
  product: {
    tag: 'PRODUCT INQUIRY',
    subtitle: 'Submit your specification request, laboratory sample inquiry, or commercial pricing request directly to our technical team.',
    namePh: 'e.g. Eng. Ahmed Mansour',
    companyLabel: 'Company / Organization *',
    companyPh: 'e.g. Delta Flour Mills Ltd.',
    emailPh: 'name@company.com',
    typeLabel: 'Inquiry Requirement *',
    types: [
      ['Commercial Bulk Order', 'Commercial Bulk Order / Supply Contract'],
      ['Technical Data Sheet & COA', 'Technical Data Sheet (TDS) & COA Request'],
      ['Lab & Bakery Trial Samples', 'Laboratory / Bakery Trial Samples'],
      ['Custom Tailored Formulation', 'Custom Tailored Formulation Development'],
      ['General Commercial Inquiry', 'General Commercial Inquiry'],
    ],
    notesLabel: 'Additional Notes / Application Details',
    notesPh: 'Specify flour type, target dosage, packaging preference, or delivery destination...',
    submit: 'Send Product Inquiry',
    hotline: 'Direct Hotline',
  },
  lab: {
    tag: 'LAB & AGENCY INQUIRY',
    subtitle:
      "Request quotation pricing, on-site live demonstrations, annual calibration contracts, or technical maintenance support directly from Chemitec's authorized agency team.",
    namePh: 'e.g. Eng. Tarek Ezzat',
    companyLabel: 'Company / Flour Mill / Laboratory *',
    companyPh: 'e.g. Alexandria Milling Corp.',
    emailPh: 'lab@company.com',
    typeLabel: 'Inquiry Objective *',
    types: [
      ['Commercial Quotation & Specs', 'Commercial Quotation & Specification Request'],
      ['On-Site Equipment Demonstration', 'On-Site Equipment Demonstration at Facility'],
      ['Annual Maintenance & Calibration', 'Annual Maintenance & Calibration Contract'],
      ['Certified Standards & Reagents', 'Certified Reference Standards & Genuine Parts'],
      ['Third-Party Laboratory Testing', 'Third-Party Analytical Laboratory Testing (CoA)'],
      ['General Agency Inquiry', 'General Agency Inquiry'],
    ],
    notesLabel: 'Application Details / Equipment Specifications',
    notesPh: 'Specify test parameters, facility location, quantity of devices, or specific grain/flour type...',
    submit: 'Send Agency Inquiry',
    hotline: 'Agency Direct Hotline',
  },
} as const;

export default function InquiryProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<InquiryItem | null>(null);
  const [feedback, setFeedback] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const open = item !== null;

  const openInquiry = useCallback((next: InquiryItem) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setFeedback('');
    setItem(next);
  }, []);

  const close = useCallback(() => {
    setItem(null);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    getLenis()?.stop();
    const t = setTimeout(() => nameRef.current?.focus(), 350);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
      getLenis()?.start();
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const copy = COPY[item?.variant ?? 'product'];
  const product = item?.product ?? 'Selected Formulation';
  const code = item?.code ?? '';

  const directMailto = mailto(
    `Product Inquiry: ${product}`,
    `Dear Chemitec International Team,\n\nI am writing to inquire about ${product}${code ? ` (${code})` : ''}.\n\n` +
      `Please provide technical data sheets (TDS & COA), commercial pricing, and trial sample availability.\n\nBest regards,\n`,
  );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string, d = '') => String(f.get(k) || d);
    const name = get('name');
    const company = get('company');
    const body =
      `Dear Chemitec International Team,\n\nA new product inquiry has been submitted via the website:\n\n` +
      `==================================================\n` +
      `PRODUCT: ${product}\n` +
      `CATEGORY: ${item?.category || 'Commercial Solutions'}\n` +
      `REQUIREMENT: ${get('inquiryType', 'Commercial Inquiry')}\n` +
      `FULL NAME: ${name}\nCOMPANY: ${company}\nWORK EMAIL: ${get('email')}\n` +
      `PHONE/WHATSAPP: ${get('phone', 'Not specified')}\n` +
      `==================================================\n\n` +
      `ADDITIONAL APPLICATION DETAILS / SPECIFICATIONS:\n${get('message', 'No additional notes provided.')}\n\n` +
      `Please respond at your earliest convenience.\n`;
    setFeedback(`Thank you, ${name}! Your inquiry for ${product} has been prepared. Opening your email client now...`);
    window.location.href = mailto(`[Product Inquiry] ${product} - ${company}`, body);
    setTimeout(() => {
      formRef.current?.reset();
      close();
    }, 3000);
  };

  return (
    <InquiryContext.Provider value={openInquiry}>
      {children}
      <div
        id="productInquiryModal"
        className={`inquiry-modal${open ? ' is-active' : ''}`}
        data-lenis-prevent=""
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiryModalTitle"
        inert={!open}
      >
        <div className="inquiry-modal-backdrop" onClick={close} />
        <div className="inquiry-modal-dialog" data-lenis-prevent="" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="modal-close-btn" aria-label="Close inquiry dialog" onClick={close}>
            <CloseIcon size={20} />
          </button>

          <div className="modal-header">
            <span className="modal-tag">{copy.tag}</span>
            <h3 id="inquiryModalTitle" className="modal-title">
              Inquire About <span className="highlight-title">{product}</span>
            </h3>
            <p className="modal-subtitle">{copy.subtitle}</p>
          </div>

          <form ref={formRef} className="modal-inquiry-form" onSubmit={onSubmit}>
            <div className="modal-selected-badge">
              <span className="badge-icon">✓</span>
              <span className="badge-text">{`${code ? `${code} • ` : ''}${product}`}</span>
            </div>

            <div className="modal-form-grid">
              <div className="form-group">
                <label htmlFor="inqName">Full Name *</label>
                <input ref={nameRef} type="text" id="inqName" name="name" placeholder={copy.namePh} autoComplete="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="inqCompany">{copy.companyLabel}</label>
                <input type="text" id="inqCompany" name="company" placeholder={copy.companyPh} autoComplete="organization" required />
              </div>
              <div className="form-group">
                <label htmlFor="inqEmail">Work Email *</label>
                <input type="email" id="inqEmail" name="email" placeholder={copy.emailPh} autoComplete="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="inqPhone">Phone / WhatsApp</label>
                <input type="tel" id="inqPhone" name="phone" placeholder="+20 100 000 0000" autoComplete="tel" />
              </div>
              <div className="form-group full-width">
                <label htmlFor="inqType">{copy.typeLabel}</label>
                <select id="inqType" name="inquiryType" required key={item?.variant ?? 'product'}>
                  {copy.types.map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group full-width">
                <label htmlFor="inqMessage">{copy.notesLabel}</label>
                <textarea id="inqMessage" name="message" rows={3} placeholder={copy.notesPh} />
              </div>
            </div>

            <div className="modal-actions">
              <button type="submit" className="btn-primary modal-submit-btn">
                <span>{copy.submit}</span>
                <SendIcon />
              </button>
              <a href={directMailto} className="btn-modal-email">Open in Email Client</a>
            </div>

            {feedback && (
              <div className="modal-feedback success" role="status">{feedback}</div>
            )}

            <div className="modal-footer-info">
              <span>{copy.hotline}: <a href={`tel:${SITE.phone}`}>{SITE.phone}</a></span>
              <span>•</span>
              <span>Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></span>
            </div>
          </form>
        </div>
      </div>
    </InquiryContext.Provider>
  );
}
