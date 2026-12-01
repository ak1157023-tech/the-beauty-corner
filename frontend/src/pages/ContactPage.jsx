import { useState } from 'react';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import './StoreFlow.css';
import './AboutContact.css';

const WHATSAPP = '8801324581626';

export default function ContactPage() {
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [message,setMessage]=useState('');
  useDocumentMeta({ title: 'Contact us', description: 'Contact The Beauty Corner for product and order support.' });

  function sendMessage(event) {
    event.preventDefault();
    const text = [
      'Hello The Beauty Corner,',
      'Name: ' + name,
      phone ? 'Phone: ' + phone : '',
      'Message: ' + message,
    ].filter(Boolean).join('\n');
    window.location.assign('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text));
  }

  return <section className="store-flow section"><div className="container">
    <header className="store-page-heading"><p className="store-eyebrow">WE ARE HERE TO HELP</p><h1>Contact us</h1><p>Questions about a product or order? Send us a message.</p></header>
    <div className="contact-layout">
      <div className="contact-details">
        <h2>Get in touch</h2>
        <p>Call our store: <a href="tel:+8801324581626">01324-581626</a></p>
        <p>WhatsApp: <a href="https://wa.me/8801324581626" target="_blank" rel="noreferrer">+880 1324-581626</a></p>
        <p>Facebook: <a href="https://www.facebook.com/thebeautycornerbd/" target="_blank" rel="noreferrer">The Beauty Corner</a></p>
        <p className="contact-note">For order tracking, keep your order number and checkout phone number ready.</p>
      </div>
      <form className="tracking-form" onSubmit={sendMessage}>
        <h2>Send a WhatsApp message</h2>
        <label className="store-field">Your name<input required value={name} onChange={(e)=>setName(e.target.value)}/></label>
        <label className="store-field">Phone number (optional)<input type="tel" value={phone} onChange={(e)=>setPhone(e.target.value)}/></label>
        <label className="store-field">How can we help?<textarea required rows="5" value={message} onChange={(e)=>setMessage(e.target.value)}/></label>
        <button className="store-primary-button">Continue to WhatsApp</button>
      </form>
    </div>
  </div></section>;
}
