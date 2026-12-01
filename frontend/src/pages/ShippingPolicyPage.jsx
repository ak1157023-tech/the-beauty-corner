import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import './StoreFlow.css';
import './PolicyPage.css';

export default function ShippingPolicyPage() {
  useDocumentMeta({ title: 'Shipping policy' });
  return <section className="store-flow section"><div className="container policy-wrap">
    <header className="store-page-heading"><p className="store-eyebrow">THE BEAUTY CORNER</p><h1>Shipping policy</h1><p>Delivery information for your order.</p></header>
    <article className="policy-content">
      <h2>Delivery coverage</h2><p>We accept orders for delivery across Bangladesh.</p>
      <h2>Delivery charge</h2><p>The delivery charge is configured by the store and may depend on the delivery area. If a delivery charge is not shown clearly at checkout, our team will confirm it with you before dispatch.</p>
      <h2>Order confirmation</h2><p>After you place an order, our team may contact you using the phone number provided at checkout to confirm the order and delivery details. Please keep your phone available.</p>
      <h2>Order tracking</h2><p>Use your order number and checkout phone number on the <Link to="/order-tracking">Track your order</Link> page to check the latest order status.</p>
      <h2>Need help?</h2><p>Call <a href="tel:+8801324581626">01324-581626</a> or message us on <a href="https://wa.me/8801324581626" target="_blank" rel="noreferrer">WhatsApp</a>.</p>
    </article>
  </div></section>;
}
