import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import './StoreFlow.css';
import './FAQPage.css';

const questions = [
  ['What can I shop at The Beauty Corner?', 'Browse men’s, women’s and kids’ clothing, cosmetics, makeup and jewellery, including Kashmiri churi.'],
  ['Where do you deliver?', 'We accept orders across Bangladesh. The store will confirm the delivery charge and any delivery details for your address.'],
  ['How do I place an order?', 'Choose a product, select an available option and quantity, add it to your shopping bag, then complete the checkout form with your delivery details.'],
  ['Which payment methods can I use?', 'Cash on Delivery is available. bKash and Nagad are listed as payment-pending options while the online payment gateway is being configured. Do not send money until the store confirms the payment instructions.'],
  ['How can I track my order?', 'Open Track your order and enter the order number and the phone number used at checkout.'],
  ['How can I contact the store?', 'Call 01324-581626, message us on WhatsApp, or contact The Beauty Corner through our Facebook page.'],
];

export default function FAQPage() {
  useDocumentMeta({ title: 'Frequently asked questions' });
  return <section className="store-flow section"><div className="container faq-wrap">
    <header className="store-page-heading"><p className="store-eyebrow">HELP CENTRE</p><h1>Frequently asked questions</h1><p>Quick answers about shopping and orders.</p></header>
    <div className="faq-list">{questions.map(([question,answer])=><details className="faq-item" key={question}><summary>{question}<span>＋</span></summary><p>{answer}</p></details>)}</div>
  </div></section>;
}
