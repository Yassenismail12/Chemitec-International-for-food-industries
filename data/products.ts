import raw from './products.json';

export type Product = {
  category: 'b2b' | 'b2c';
  subcategory: string;
  image: string;
  typeBadge: string;
  subcatBadge: string;
  code: string;
  name: string;
  desc: string;
  inquiryCategory: string;
};

export const PRODUCTS = raw as Product[];

export const MAIN_FILTERS = [
  { id: 'b2b', label: 'B2B Industrial (CILA®', brand: 'CILA®' },
  { id: 'b2c', label: 'B2C Retail (MONTANA®', brand: 'MONTANA®' },
] as const;

export const SUB_FILTERS: Record<'b2b' | 'b2c', { id: string; label: string }[]> = {
  b2b: [
    { id: 'b2b-emulsifiers', label: 'Emulsifiers & Conditioners' },
    { id: 'b2b-proteins', label: 'Malts, Soy & Gluten' },
    { id: 'b2b-enzymes', label: 'Industrial Enzymes' },
    { id: 'b2b-vitamins', label: 'Vitamins & Minerals' },
    { id: 'b2b-improvers', label: 'Bread & Pasta Systems' },
  ],
  b2c: [
    { id: 'b2c-essentials', label: 'Baking Essentials & Flours' },
    { id: 'b2c-mixes', label: 'Cake & Pastry Mixes' },
    { id: 'b2c-desserts', label: 'Custards, Puddings & Jellies' },
    { id: 'b2c-concentrates', label: 'Bakery Concentrates' },
  ],
};
