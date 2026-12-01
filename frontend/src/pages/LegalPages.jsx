import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import './StoreFlow.css';
import './PolicyPage.css';

function PolicyLayout({ title, intro, children }) {
  useDocumentMeta({ title });
  return (
    <section className="store-flow section">
      <div className="container policy-wrap">
        <header className="store-page-heading">
          <p className="store-eyebrow">THE BEAUTY CORNER</p>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>
        <article className="policy-content">{children}</article>
      </div>
    </section>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PolicyLayout title="Privacy policy" intro="How we use the information needed to serve your orders.">
      <h2>Information we collect</h2>
      <p>When you place an order or create an account, we may collect your name, phone number, email address, delivery address, account details, order items and order history. We use this information to process orders, contact you about delivery, provide customer support and maintain your account.</p>
      <h2>How we protect information</h2>
      <p>Account passwords are stored using a one-way password hashing method. Access to store administration is restricted to authenticated administrators. No website can guarantee absolute security, so please use a unique password and contact us if you suspect unauthorised account activity.</p>
      <h2>Service providers</h2>
      <p>Our website uses hosting, database and image-storage providers to operate the store. Information is shared only as needed to provide the website, process orders, protect the service or meet legal obligations.</p>
      <h2>Payments</h2>
      <p>Cash on Delivery is available. bKash and Nagad may appear as payment options while manual verification is pending; the website does not collect or store your mobile financial service PIN or password. Do not send a payment until our team confirms the official instructions.</p>
      <h2>Your choices</h2>
      <p>You may contact us to request help with your account information or order details. We may retain transaction records where needed for store operations, dispute handling or legal requirements.</p>
      <h2>Contact</h2>
      <p>For privacy questions, call <a href="tel:+8801324581626">01324-581626</a> or contact us through <a href="https://www.facebook.com/thebeautycornerbd/" target="_blank" rel="noreferrer">The Beauty Corner Facebook page</a>.</p>
    </PolicyLayout>
  );
}

export function TermsPage() {
  return (
    <PolicyLayout title="Terms and conditions" intro="Please review these terms before placing an order.">
      <h2>Products and availability</h2>
      <p>Product availability, options, images and prices are shown on the website and may change as stock is updated. An order is subject to product availability and confirmation by The Beauty Corner.</p>
      <h2>Prices and delivery</h2>
      <p>Prices are shown in Bangladeshi Taka (BDT). Delivery is available across Bangladesh. The delivery charge is currently subject to store confirmation; our team will confirm the applicable charge and delivery details before dispatch.</p>
      <h2>Orders and contact details</h2>
      <p>Please provide an accurate name, phone number and delivery address. We may contact you to verify your order. Orders may be delayed or cancelled if the details cannot be confirmed or the product is unavailable.</p>
      <h2>Payment</h2>
      <p>Cash on Delivery is available. bKash and Nagad selections are recorded as payment pending until the store verifies payment. Selecting one of these options does not mean that payment has been collected or confirmed. Never share your PIN or password with anyone.</p>
      <h2>Order tracking</h2>
      <p>You can check the latest status using your order number and the phone number supplied at checkout on the <Link to="/order-tracking">order tracking page</Link>.</p>
      <h2>Changes</h2>
      <p>We may update these terms when store services or legal requirements change. The terms displayed on this page apply when you place your order.</p>
      <h2>Contact</h2>
      <p>For help with an order, call <a href="tel:+8801324581626">01324-581626</a> or message us on <a href="https://wa.me/8801324581626" target="_blank" rel="noreferrer">WhatsApp</a>.</p>
    </PolicyLayout>
  );
}

export function ReturnPolicyPage() {
  return (
    <PolicyLayout title="Returns and refunds" intro="Contact our team before sending an item back.">
      <h2>Requesting help</h2>
      <p>If you receive an incorrect, damaged or otherwise concerning item, contact The Beauty Corner with your order number, phone number and clear photos where relevant. Please contact us before returning or handing an item to a delivery service.</p>
      <h2>Review and instructions</h2>
      <p>Our team will review the request and confirm whether a return, replacement or refund can be offered for that order. Return eligibility, any applicable conditions, the return method and the refund arrangement will be confirmed by our team before you send anything back.</p>
      <h2>Contact us</h2>
      <p>Call <a href="tel:+8801324581626">01324-581626</a> or message us through <a href="https://m.me/thebeautycornerbd" target="_blank" rel="noreferrer">Facebook Messenger</a> or <a href="https://wa.me/8801324581626" target="_blank" rel="noreferrer">WhatsApp</a>.</p>
    </PolicyLayout>
  );
}
