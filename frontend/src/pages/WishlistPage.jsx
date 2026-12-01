import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard.jsx';
import StateMessage from '../components/ui/StateMessage.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useStoreSettings } from '../hooks/useCatalog.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';

export default function WishlistPage() {
  const { wishlist } = useCart();
  const { settings } = useStoreSettings();
  useDocumentMeta({ title: 'Wishlist' });
  return <section className="section"><div className="container">
    <header className="store-page-heading"><p className="store-eyebrow">YOUR SAVED PIECES</p><h1>Wishlist</h1><p>Keep the pieces you love in one place.</p></header>
    {!wishlist.length ? <StateMessage title="Your wishlist is empty" message="Save products with the heart icon while browsing." actionLabel="Explore the collection" actionTo="/shop" /> :
      <div className="shop-grid">{wishlist.map((product) => <ProductCard key={product.id} product={product} symbol={settings.currency.symbol} />)}</div>}
  </div></section>;
}
