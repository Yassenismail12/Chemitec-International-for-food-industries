export const SITE = {
  name: 'Chemitec International',
  legalName: 'Chemitec International for Food Industries',
  url: 'https://chemitecgroup.net',
  phone: '01003553003',
  email: 'info@chemitecgroup.net',
  salesEmail: 'm.labana@chemitecgroup.net',
  offices: [
    { city: 'Alexandria', address: '1st Industrial area 38B, Borj alarab' },
    { city: 'Cairo', address: 'B6 Office 236, City stars, 6 October' },
  ],
};

export const NAV_LINKS = [
  { href: '/#hero', label: 'Origin', match: '' },
  { href: '/#processing', label: 'Processing', match: '' },
  { href: '/about', label: 'About', match: '/about' },
  { href: '/products', label: 'Products', match: '/products' },
  { href: '/laboratory', label: 'Laboratory', match: '/laboratory' },
];

export const CERTIFICATIONS = [
  { src: '/images/certs/brcgs.webp', name: 'BRCGS' },
  { src: '/images/certs/halal.webp', name: 'HALAL' },
  { src: '/images/certs/iso22000.webp', name: 'ISO 22000' },
  { src: '/images/certs/iso45001.webp', name: 'ISO 45001' },
  { src: '/images/certs/iso9001.webp', name: 'ISO 9001' },
  { src: '/images/certs/fssc22000.webp', name: 'FSSC 22000' },
  { src: '/images/certs/sedex.webp', name: 'Sedex' },
  { src: '/images/certs/kosher.webp', name: 'Kosher' },
];

/** Footer shows the same logos in a different order. */
export const FOOTER_CERT_ORDER = ['BRCGS', 'FSSC 22000', 'HALAL', 'ISO 22000', 'ISO 45001', 'ISO 9001', 'Sedex', 'Kosher'];

/** Builds a mailto: link with an encoded subject and optional body. */
export function mailto(subject: string, body?: string, to: string = SITE.email) {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${to}?${params.join('&')}`;
}
