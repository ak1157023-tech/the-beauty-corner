import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useStoreSettings } from '../hooks/useCatalog.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { formatPrice } from '../utils/format.js';
import './StoreFlow.css';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const { settings } = useStoreSettings();
  useDocumentMeta({ title: 'Shopping bag' });
  return (
    <section className="store-flow section"><div className="container">
      <header className="store-page-heading"><p className="store-eyebrow">THE BEAUTY CORNER</p><h1>Your shopping bag</h1></header>
      {!items.length ? <div className="store-empty"><h2>Your bag is empty</h2><p>Discover something you love.</p><Link className="store-primary-button" to="/shop">Continue shopping</Link></div> : <>
        <div className="cart-layout"><div className="cart-items">{items.map((item) => <article className="cart-item" key={item.variantId}>
          {item.image ? <img src={item.image} alt={item.name}/> : <div className="cart-image-empty"/>}
          <div className="cart-item-info"><Link to={'/product/' + item.slug}>{item.name}</Link><small>{item.variantLabel || 'Standard option'}</small><strong>{formatPrice(item.unitPrice, settings.currency.symbol)}</strong>
            <div className="cart-controls"><label>Qty <input type="number" min="1" max="20" value={item.quantity} onChange={(event) => updateQuantity(item.variantId, event.target.value)}/></label><button type="button" onClick={() => removeItem(item.variantId)}>Remove</button></div>
          </div>
        </article>)}</div>
        <aside className="cart-summary"><h2>Order summary</h2><div><span>Subtotal</span><strong>{formatPrice(subtotal, settings.currency.symbol)}</strong></div><p>Delivery fee is calculated when you place your order.</p><Link className="store-primary-button" to="/checkout">Continue to checkout</Link><Link className="store-secondary-link" to="/shop">Continue shopping</Link></aside></div>
      </>}
    </div></section>
  );
}
