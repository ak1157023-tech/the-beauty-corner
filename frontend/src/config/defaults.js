// Fallbacks used until the store settings load. The live values come from the
// database ("store_settings") and are editable from the admin dashboard in Phase 5.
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
  announcement: { active: false, text: '' },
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
  promo: { active: false, title: '', text: '', ctaLabel: '', ctaLink: '/' },
  brandStory: { title: '', body: '', ctaLabel: '', ctaLink: '/about', imageUrl: '' },
  homePage: {
    showHero: true, showCollections: true, collectionsTitle: 'Shop by collection',
    showNewArrivals: true, newArrivalsTitle: 'New Arrivals', showPromo: true,
    showBestSellers: true, bestSellersTitle: 'Best Sellers', showFeatured: true,
    featuredTitle: 'Featured', showBrandStory: true, showNewsletter: true,
  },
  logo: { imageUrl: '', imageAlt: 'The Beauty Corner' },
  theme: { primary: '#111111', accent: '#e8dfd2', background: '#faf9f6' },
};

// The five departments. Names and images are overridden by the database when available.
export const DEPARTMENTS = [
  { slug: 'men', name: 'Men' },
  { slug: 'women', name: 'Women' },
  { slug: 'kids', name: 'Kids' },
  { slug: 'beauty', name: 'Beauty & Cosmetics' },
  { slug: 'jewellery', name: 'Jewellery' },
];

export const MAIN_NAV = [
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Men', to: '/men', slug: 'men' },
  { label: 'Women', to: '/women', slug: 'women' },
  { label: 'Kids', to: '/kids', slug: 'kids' },
  { label: 'Beauty', to: '/beauty', slug: 'beauty' },
  { label: 'Jewellery', to: '/jewellery', slug: 'jewellery' },
  { label: 'Best Sellers', to: '/best-sellers' },
];
