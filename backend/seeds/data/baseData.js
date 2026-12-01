// Shared by the database seed and the frontend preview file.
export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const CATEGORY_TREE = [
  {
    name: 'Men',
    slug: 'men',
    description: 'Shirts, tees, denim, outerwear and accessories.',
    children: ['T-Shirts', 'Shirts', 'Polo Shirts', 'Pants', 'Jeans', 'Hoodies', 'Jackets', 'Accessories'],
  },
  {
    name: 'Women',
    slug: 'women',
    description: 'Dresses, tops, sarees, kurtis, bags and more.',
    children: ['Dresses', 'Tops', 'Shirts', 'T-Shirts', 'Sarees', 'Kurtis', 'Pants', 'Jeans', 'Bags', 'Accessories'],
  },
  {
    name: 'Kids',
    slug: 'kids',
    description: 'Everyday clothing and accessories for children.',
    children: ['Boys Clothing', 'Girls Clothing', 'Baby Clothing', 'Kids Accessories'],
  },
  {
    name: 'Beauty & Cosmetics',
    slug: 'beauty',
    description: 'Skincare, makeup and beauty accessories.',
    children: ['Skincare', 'Makeup', 'Face Products', 'Lip Products', 'Eye Makeup', 'Beauty Accessories'],
  },
  {
    name: 'Jewellery',
    slug: 'jewellery',
    description: 'Earrings, necklaces, bracelets, rings and traditional pieces.',
    children: [
      'Earrings',
      'Necklaces',
      'Bracelets',
      'Rings',
      'Kashmiri Churi',
      'Traditional Jewellery',
      'Fashion Jewellery',
    ],
  },
];

// Everything here can be edited later from the admin dashboard (Phase 5).
// Placeholder copy is marked in the README; replace it with your own wording.
export const DEFAULT_SETTINGS = {
  store: {
    name: 'The Beauty Corner',
    tagline: 'Elegance in Every Detail.',
    phone: '01324581626',
    whatsapp: '8801324581626',
    email: '',
    address: '',
    messengerUrl: '',
    facebookUrl: '',
    instagramUrl: '',
  },
  currency: { code: 'BDT', symbol: '৳' },
  announcement: { active: true, text: 'Fashion, beauty and jewellery for every occasion.' },
  hero: {
    title: 'Elegance in Every Detail.',
    subtitle: 'Fashion, beauty and jewellery, chosen with care.',
    ctaLabel: 'Shop new arrivals',
    ctaLink: '/new-arrivals',
    secondaryLabel: 'Explore women',
    secondaryLink: '/women',
    imageUrl: '',
    imageAlt: '',
  },
  promo: {
    active: true,
    title: 'Beauty, considered.',
    text: 'Skincare, makeup and accessories selected for your everyday ritual.',
    ctaLabel: 'Shop beauty',
    ctaLink: '/beauty',
  },
  brandStory: {
    title: 'Elegance in every detail',
    body: 'The Beauty Corner brings clothing, beauty and jewellery together in one considered edit. Each piece is chosen for its quality, its finish and the way it feels to wear.',
    ctaLabel: 'Read our story',
    ctaLink: '/about',
    imageUrl: '',
  },
};
