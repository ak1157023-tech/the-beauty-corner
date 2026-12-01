import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiPost } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';
import { useStoreSettings } from '../hooks/useCatalog.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { formatPrice } from '../utils/format.js';
import './StoreFlow.css';

const initial = { customerName: '', phone: '', email: '', address: '', city: '', area: '', note: '', couponCode: '', paymentMethod: 'cod' };

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { settings } = useStoreSettings();
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);
  const cityIsDhaka = /dhaka|ঢাকা/i.test(form.city.trim());
  const deliveryFee = form.city.trim() ? (cityIsDhaka ? 70 : 130) : 0;
  useDocumentMeta({ title: 'Checkout' });

  async function submit(event) {
    event.preventDefault();
    if (!items.length || busy) return;
    setBusy(true); setError('');
    try {
      const result = await apiPost('/store/orders', {
        ...form,
        items: items.map((item) => ({ productId: item.productId, variantId: Number(item.variantId), quantity: item.quantity })),
      });
      setOrder(result.order);
      clearCart();
    } catch (err) {
      setError(err.message || 'We could not place your order. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (order) return <section className="store-flow section"><div className="container store-confirmation">
    <p className="store-eyebrow">THE BEAUTY CORNER</p><h1>Thank you for your order</h1>
    <p>Your order number is <strong>{order.orderNumber}</strong>.</p>
    <p>Status: <strong>{order.status}</strong> · Payment: <strong>{order.paymentStatus}</strong></p>
    <p>Subtotal: <strong>{formatPrice(Math.round(order.subtotal * 100), settings.currency.symbol)}</strong></p><p>Delivery: <strong>{formatPrice(Math.round(order.deliveryFee * 100), settings.currency.symbol)}</strong></p>{order.discount>0&&<p>Discount{order.couponCode?' ('+order.couponCode+')':''}: <strong>−{formatPrice(Math.round(order.discount * 100), settings.currency.symbol)}</strong></p>}<p>Total: <strong>{formatPrice(Math.round(order.total * 100), settings.currency.symbol)}</strong></p>
    {form.paymentMethod !== 'cod' && <p className="store-payment-note">Your {form.paymentMethod} payment is still pending verification. No payment has been collected automatically. Our team will contact you to confirm payment details.</p>}
    <Link className="store-primary-button" to={'/order-tracking'}>Track your order</Link>
  </div></section>;

  if (!items.length) return <section className="store-flow section"><div className="container store-empty"><h1>Your bag is empty</h1><Link className="store-primary-button" to="/shop">Shop now</Link></div></section>;

  return <section className="store-flow section"><div className="container">
    <header className="store-page-heading"><p className="store-eyebrow">THE BEAUTY CORNER</p><h1>Checkout</h1></header>
    <div className="checkout-layout"><form className="checkout-form" onSubmit={submit}>
      <h2>Delivery details</h2>
      <label className="store-field">Full name<input required autoComplete="name" value={form.customerName} onChange={(e) => setForm({...form,customerName:e.target.value})}/></label>
      <label className="store-field">Phone number<input required type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({...form,phone:e.target.value})}/></label>
      <label className="store-field">Email (optional)<input type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({...form,email:e.target.value})}/></label>
      <label className="store-field">Full address<textarea required rows="3" autoComplete="street-address" value={form.address} onChange={(e) => setForm({...form,address:e.target.value})}/></label>
      <div className="checkout-two"><label className="store-field">City / District<input required value={form.city} onChange={(e) => setForm({...form,city:e.target.value})} placeholder="Enter Dhaka or your district"/><small>{form.city.trim() ? (cityIsDhaka ? 'Dhaka delivery charge: ৳70' : 'Outside Dhaka delivery charge: ৳130') : 'Enter your city or district to calculate delivery.'}</small></label><label className="store-field">Area (optional)<input value={form.area} onChange={(e) => setForm({...form,area:e.target.value})}/></label></div>
      <label className="store-field">Order note (optional)<textarea rows="2" value={form.note} onChange={(e) => setForm({...form,note:e.target.value})}/></label>
      <h2>Discount coupon</h2>
      <label className="store-field">Coupon code (optional)<input autoComplete="off" value={form.couponCode} onChange={(e)=>setForm({...form,couponCode:e.target.value.toUpperCase()})} placeholder="Enter coupon code"/></label>
      <p className="account-muted">Your coupon will be validated when you place the order.</p>
      <h2>Payment method</h2>
      <label className="store-radio"><input type="radio" name="paymentMethod" value="cod" checked={form.paymentMethod==='cod'} onChange={(e)=>setForm({...form,paymentMethod:e.target.value})}/> Cash on Delivery</label>
      <label className="store-radio"><input type="radio" name="paymentMethod" value="bkash" checked={form.paymentMethod==='bkash'} onChange={(e)=>setForm({...form,paymentMethod:e.target.value})}/> bKash (payment verification pending)</label>
      <label className="store-radio"><input type="radio" name="paymentMethod" value="nagad" checked={form.paymentMethod==='nagad'} onChange={(e)=>setForm({...form,paymentMethod:e.target.value})}/> Nagad (payment verification pending)</label>
      {form.paymentMethod!=='cod' && <p className="store-payment-note">Online payment gateway is not connected yet. Your order will be recorded as payment pending; do not send money until the store confirms the payment instructions.</p>}
      {error && <p className="store-error" role="alert">{error}</p>}
      <button className="store-primary-button" disabled={busy}>{busy?'Placing order…':'Place order'}</button>
    </form>
    <aside className="cart-summary"><h2>Order summary</h2>{items.map((item)=><div className="summary-line" key={item.variantId}><span>{item.name} × {item.quantity}</span><strong>{formatPrice(item.unitPrice*item.quantity,settings.currency.symbol)}</strong></div>)}<div className="summary-line"><span>Delivery charge</span><strong>{form.city.trim() ? formatPrice(deliveryFee*100,settings.currency.symbol) : 'Select city'}</strong></div><div className="summary-total"><span>Estimated total</span><strong>{formatPrice(subtotal+deliveryFee*100,settings.currency.symbol)}</strong></div><p>Final delivery fee is confirmed by your selected city: Dhaka ৳70, outside Dhaka ৳130. Any coupon discount is applied when you place the order.</p></aside></div>
  </div></section>;
}
