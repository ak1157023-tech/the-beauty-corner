import { slugify } from './baseData.js';

// Demo products let you review the design. They are tagged "demo" and are removed
// and re-created every time you run `npm run seed:demo`. Do NOT run this on a live store.
export const DEMO_PRODUCTS = [
  { sku: 'TBC-M-SHT-001', name: 'Linen Blend Shirt', dept: 'men', sub: 'shirts', type: 'clothing', price: 249000, sale: null, isNew: true, isBest: false, isFeatured: false, sales: 40, colors: [['White', '#F5F2EB'], ['Sand', '#CDBFA6']], sizes: ['S', 'M', 'L', 'XL'], description: 'A relaxed shirt in a breathable linen blend, cut for easy layering.' },
  { sku: 'TBC-M-HOD-002', name: 'Relaxed Fit Hoodie', dept: 'men', sub: 'hoodies', type: 'clothing', price: 299000, sale: 249000, isNew: false, isBest: true, isFeatured: false, sales: 95, colors: [['Black', '#111111'], ['Stone', '#B9B2A6']], sizes: ['M', 'L', 'XL'], zeroSizes: ['XL'], description: 'A heavyweight cotton hoodie with a soft brushed interior.' },
  { sku: 'TBC-M-JNS-003', name: 'Straight Leg Jeans', dept: 'men', sub: 'jeans', type: 'clothing', price: 349000, sale: null, isNew: false, isBest: false, isFeatured: true, sales: 22, colors: [['Indigo', '#2B3A55']], sizes: ['30', '32', '34', '36'], description: 'Classic straight-leg denim in a mid-weight rigid cotton.' },
  { sku: 'TBC-W-DRS-004', name: 'Pleated Midi Dress', dept: 'women', sub: 'dresses', type: 'clothing', price: 459000, sale: null, isNew: true, isBest: false, isFeatured: true, sales: 31, colors: [['Ivory', '#EFE8DA'], ['Black', '#111111']], sizes: ['XS', 'S', 'M', 'L'], description: 'A fluid pleated midi dress with a softly gathered waist.' },
  { sku: 'TBC-W-TOP-005', name: 'Silk-Touch Blouse', dept: 'women', sub: 'tops', type: 'clothing', price: 289000, sale: 239000, isNew: false, isBest: true, isFeatured: false, sales: 120, colors: [['Cream', '#F1E9D8'], ['Rose', '#D9B8B0']], sizes: ['S', 'M', 'L', 'XL'], description: 'A smooth, lightweight blouse with a gently draped neckline.' },
  { sku: 'TBC-W-KRT-006', name: 'Embroidered Cotton Kurti', dept: 'women', sub: 'kurtis', type: 'clothing', price: 269000, sale: null, isNew: false, isBest: true, isFeatured: false, sales: 88, colors: [['Sage', '#B7BFA8'], ['Sand', '#CDBFA6']], sizes: ['S', 'M', 'L', 'XL', 'XXL'], description: 'Soft cotton kurti finished with fine tonal embroidery.' },
  { sku: 'TBC-W-BAG-007', name: 'Structured Tote Bag', dept: 'women', sub: 'bags', type: 'accessory', price: 399000, sale: null, isNew: true, isBest: false, isFeatured: true, sales: 18, colors: [['Black', '#111111'], ['Tan', '#B08A5E']], sizes: [], description: 'A roomy structured tote with an internal zip pocket.' },
  { sku: 'TBC-K-BBY-008', name: 'Cotton Baby Romper', dept: 'kids', sub: 'baby-clothing', type: 'clothing', price: 129000, sale: null, isNew: true, isBest: false, isFeatured: false, sales: 12, colors: [['Oat', '#E6DCC8']], sizes: ['0-3M', '3-6M', '6-12M'], description: 'A gentle organic-feel cotton romper with soft snap fastenings.' },
  { sku: 'TBC-B-SKN-009', name: 'Hydrating Face Serum', dept: 'beauty', sub: 'skincare', type: 'cosmetics', price: 189000, sale: null, isNew: false, isBest: true, isFeatured: true, sales: 140, colors: [], sizes: ['30 ml', '50 ml'], description: 'A lightweight serum that leaves skin feeling soft and comfortable.' },
  { sku: 'TBC-B-LIP-010', name: 'Matte Lipstick', dept: 'beauty', sub: 'lip-products', type: 'cosmetics', price: 99000, sale: null, isNew: false, isBest: true, isFeatured: false, sales: 160, shades: [['Rose', '#B5656B'], ['Nude', '#C99A86'], ['Berry', '#7A2E43']], description: 'A comfortable matte lipstick in three wearable shades.' },
  { sku: 'TBC-J-EAR-011', name: 'Pearl Drop Earrings', dept: 'jewellery', sub: 'earrings', type: 'jewellery', price: 159000, sale: null, isNew: true, isBest: false, isFeatured: true, sales: 26, colors: [['Gold', '#C9A961'], ['Silver', '#C0C0C0']], sizes: [], description: 'Freshwater-style pearl drops on polished hooks.' },
  { sku: 'TBC-J-CHR-012', name: 'Kashmiri Churi Set', dept: 'jewellery', sub: 'kashmiri-churi', type: 'jewellery', price: 219000, sale: null, isNew: false, isBest: true, isFeatured: false, sales: 70, colors: [['Gold', '#C9A961']], sizes: [], outOfStock: true, description: 'A set of traditional churi bangles with detailed finishing.' },
];

/** Turns one demo product into its list of variants (with stock). */
export function buildVariants(p) {
  const stockFor = (size) => (p.outOfStock || p.zeroSizes?.includes(size) ? 0 : 12);
  const make = (parts, attributes, stock) => ({
    sku: `${p.sku}-${parts.map((x) => slugify(x).toUpperCase()).join('-')}`,
    attributes,
    stock,
  });

  if (p.shades) {
    return p.shades.map(([name, hex]) => make([name], { shade: name, color: name, colorHex: hex }, stockFor()));
  }
  const colors = p.colors?.length ? p.colors : [[null, null]];
  const sizes = p.sizes?.length ? p.sizes : [null];
  const variants = [];
  for (const [color, hex] of colors) {
    for (const size of sizes) {
      const attributes = {};
      if (color) Object.assign(attributes, { color, colorHex: hex });
      if (size) attributes.size = size;
      variants.push(make([color, size].filter(Boolean).length ? [color, size].filter(Boolean) : ['default'], attributes, stockFor(size)));
    }
  }
  return variants;
}
