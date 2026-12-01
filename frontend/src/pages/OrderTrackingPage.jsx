import { useState } from 'react';
import { apiGet } from '../services/api.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { useStoreSettings } from '../hooks/useCatalog.js';
import { formatPrice } from '../utils/format.js';
import './StoreFlow.css';

export default function OrderTrackingPage() {
  const [orderNumber,setOrderNumber]=useState('');
  const [phone,setPhone]=useState('');
  const [order,setOrder]=useState(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const {settings}=useStoreSettings();
  useDocumentMeta({title:'Track your order'});
  async function lookup(event){
    event.preventDefault();setBusy(true);setError('');setOrder(null);
    try{
      const params=new URLSearchParams({order:orderNumber.trim(),phone:phone.trim()});
      const result=await apiGet('/store/orders/track?'+params.toString());
      setOrder(result.order);
    }catch(err){setError(err.message||'Order not found.');}
    finally{setBusy(false);}
  }
  return <section className="store-flow section"><div className="container tracking-wrap">
    <header className="store-page-heading"><p className="store-eyebrow">THE BEAUTY CORNER</p><h1>Track your order</h1><p>Enter your order number and the phone number used at checkout.</p></header>
    <form className="tracking-form" onSubmit={lookup}>
      <label className="store-field">Order number<input required placeholder="TBC-…" value={orderNumber} onChange={(e)=>setOrderNumber(e.target.value)}/></label>
      <label className="store-field">Phone number<input required type="tel" value={phone} onChange={(e)=>setPhone(e.target.value)}/></label>
      {error&&<p className="store-error" role="alert">{error}</p>}
      <button className="store-primary-button" disabled={busy}>{busy?'Checking…':'Track order'}</button>
    </form>
    {order&&<div className="tracking-result"><h2>{order.orderNumber}</h2><p>Order status: <strong>{order.status}</strong></p><p>Payment status: <strong>{order.paymentStatus}</strong></p><p>Total: <strong>{formatPrice(Math.round(order.total*100),settings.currency.symbol)}</strong></p><p>Placed: {new Date(order.createdAt).toLocaleString('en-BD')}</p></div>}
  </div></section>;
}
