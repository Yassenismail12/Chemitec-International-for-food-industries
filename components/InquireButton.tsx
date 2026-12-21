'use client';

import { useInquiry, type InquiryItem } from './InquiryModal';
import { ArrowRight } from './Icons';

export default function InquireButton({ product, category, code, variant, label = 'Inquire / Request Specs' }: InquiryItem & { label?: string }) {
  const openInquiry = useInquiry();
  return (
    <button type="button" className="btn-product-inquire" onClick={() => openInquiry({ product, category, code, variant })}>
      <span>{label}</span>
      <ArrowRight />
    </button>
  );
}
