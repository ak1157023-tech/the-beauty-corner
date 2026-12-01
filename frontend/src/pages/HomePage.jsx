import Hero from '../components/home/Hero.jsx';
import CollectionGrid from '../components/home/CollectionGrid.jsx';
import PromoBanner from '../components/home/PromoBanner.jsx';
import BrandStory from '../components/home/BrandStory.jsx';
import Newsletter from '../components/home/Newsletter.jsx';
import ProductRail from '../components/product/ProductRail.jsx';
import { useCategories, useHomeCatalog, useStoreSettings } from '../hooks/useCatalog.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';

export default function HomePage() {
  const { settings } = useStoreSettings();
  const { categories } = useCategories();
  const home = useHomeCatalog();
  const symbol = settings.currency.symbol;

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
      <Hero hero={settings.hero} />
      <CollectionGrid categories={categories} />
      <ProductRail title="New Arrivals" products={home.data?.newArrivals} viewAllTo="/new-arrivals" {...rail} />
      <PromoBanner promo={settings.promo} />
      <ProductRail title="Best Sellers" products={home.data?.bestSellers} viewAllTo="/best-sellers" {...rail} />
      <ProductRail
        title="Featured"
        products={home.data?.featured}
        viewAllTo="/shop"
        viewAllLabel="Shop all"
        tone="beige"
        {...rail}
      />
      <BrandStory story={settings.brandStory} />
      <Newsletter />
    </>
  );
}
