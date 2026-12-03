import Hero from '../components/home/Hero.jsx';
import CollectionGrid from '../components/home/CollectionGrid.jsx';
import PromoBanner from '../components/home/PromoBanner.jsx';
import BrandStory from '../components/home/BrandStory.jsx';
import Newsletter from '../components/home/Newsletter.jsx';
import ProductRail from '../components/product/ProductRail.jsx';
import { useCategories, useHomeCatalog, useStoreSettings } from '../hooks/useCatalog.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';

const HOME_DEFAULTS = {
  showHero: true, showCollections: true, collectionsTitle: 'Shop by collection',
  showNewArrivals: true, newArrivalsTitle: 'New Arrivals', showPromo: true,
  showBestSellers: true, bestSellersTitle: 'Best Sellers', showFeatured: true,
  featuredTitle: 'Featured', showBrandStory: true, showNewsletter: true,
};

export default function HomePage() {
  const { settings } = useStoreSettings();
  const { categories } = useCategories();
  const home = useHomeCatalog();
  const symbol = settings.currency.symbol;
  const page = { ...HOME_DEFAULTS, ...(settings.homePage || {}) };

  useDocumentMeta({
    title: '',
    description: 'The Beauty Corner: fashion, beauty and jewellery for men, women and kids. Elegance in Every Detail.',
  });

  const rail = {
    isLoading: home.isLoading,
    isError: home.isError,
    onRetry: () => home.refetch(),
    symbol,
  };

  return (
    <>
      {page.showHero && <Hero hero={settings.hero} />}
      <section className="trust-strip" aria-label="Shopping benefits">
        <div><strong>Bangladesh-wide delivery</strong><span>Across the country</span></div>
        <div><strong>Cash on Delivery</strong><span>Pay when it arrives</span></div>
        <div><strong>Easy ordering</strong><span>Shop with confidence</span></div>
        <div><strong>Customer support</strong><span>We are here to help</span></div>
      </section>
      {page.showCollections && <CollectionGrid categories={categories} title={page.collectionsTitle} />}
      {page.showNewArrivals && <ProductRail title={page.newArrivalsTitle || 'New Arrivals'} products={home.data?.newArrivals} viewAllTo="/new-arrivals" {...rail} />}
      {page.showPromo && <PromoBanner promo={settings.promo} />}
      {page.showBestSellers && <ProductRail title={page.bestSellersTitle || 'Best Sellers'} products={home.data?.bestSellers} viewAllTo="/best-sellers" {...rail} />}
      {page.showFeatured && <ProductRail title={page.featuredTitle || 'Featured'} products={home.data?.featured} viewAllTo="/shop" viewAllLabel="Shop all" tone="beige" {...rail} />}
      {page.showBrandStory && <BrandStory story={settings.brandStory} />}
      {page.showNewsletter && <Newsletter />}
    </>
  );
}
