import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiGet, apiPost } from '../services/api.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { useStoreSettings } from '../hooks/useCatalog.js';
import { formatPrice } from '../utils/format.js';
import './StoreFlow.css';
import './AccountPage.css';

const emptyForm = { fullName: '', phone: '', email: '', password: '' };

export default function AccountPage() {
  const [mode,setMode]=useState('login');
  const [form,setForm]=useState(emptyForm);
  const [accessToken,setAccessToken]=useState('');
  const [customer,setCustomer]=useState(null);
  const [orders,setOrders]=useState([]);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const {settings}=useStoreSettings();
  useDocumentMeta({title:'My account'});

  async function loadAccount(token) {
    const headers={Authorization:'Bearer '+token};
    const [profile,history]=await Promise.all([
      apiGet('/customer/auth/me',{headers}),
      apiGet('/customer/orders',{headers}),
    ]);
    setCustomer(profile.customer);
    setOrders(history.orders||[]);
  }

  useEffect(()=>{
    let active=true;
    (async()=>{
      try{
        const session=await apiPost('/customer/auth/refresh',{});
        if(!active)return;
        setAccessToken(session.accessToken);
        const headers={Authorization:'Bearer '+session.accessToken};
        const [profile,history]=await Promise.all([
          apiGet('/customer/auth/me',{headers}),
          apiGet('/customer/orders',{headers}),
        ]);
        if(active){setCustomer(profile.customer);setOrders(history.orders||[]);}
      }catch{/* No saved customer session. */}
    })();
    return()=>{active=false;};
  },[]);

  async function submit(event){
    event.preventDefault();setBusy(true);setError('');
    try{
      const path=mode==='register'?'/customer/auth/register':'/customer/auth/login';
      const payload=mode==='register'?form:{phone:form.phone,password:form.password};
      const session=await apiPost(path,payload);
      setAccessToken(session.accessToken);
      await loadAccount(session.accessToken);
      setForm(emptyForm);
    }catch(err){setError(err.message||'We could not sign you in. Please try again.');}
    finally{setBusy(false);}
  }

  async function signOut(){
    setBusy(true);
    try{await apiPost('/customer/auth/logout',{});}catch{/* Clear local session even if the network is unavailable. */}
    setAccessToken('');setCustomer(null);setOrders([]);setBusy(false);
  }

  return <section className="store-flow section"><div className="container account-wrap">
    <header className="store-page-heading"><p className="store-eyebrow">THE BEAUTY CORNER</p><h1>My account</h1><p>Sign in to view your profile and order history.</p></header>
    {customer ? <div className="account-dashboard">
      <div className="account-welcome"><div><p className="store-eyebrow">WELCOME BACK</p><h2>{customer.fullName}</h2><p>{customer.phone}{customer.email?' · '+customer.email:''}</p></div><button className="store-secondary-button" type="button" disabled={busy} onClick={signOut}>Sign out</button></div>
      <section className="account-orders"><h2>Your orders</h2>
        {!orders.length?<p className="account-muted">No orders yet. <Link to="/shop">Start shopping</Link>.</p>:<div className="account-order-list">{orders.map(order=><article key={order.id} className="account-order">
          <div><strong>{order.orderNumber}</strong><small>{new Date(order.createdAt).toLocaleDateString('en-BD')}</small></div>
          <div><span className="account-status">{order.status}</span><small>Payment: {order.paymentStatus}</small></div>
          <strong>{formatPrice(Math.round(order.total*100),settings.currency.symbol)}</strong>
          <Link to={'/order-tracking'}>Track</Link>
        </article>)}</div>}
      </section>
    </div>:<div className="account-auth">
      <div className="account-tabs"><button type="button" className={mode==='login'?'active':''} onClick={()=>{setMode('login');setError('');}}>Sign in</button><button type="button" className={mode==='register'?'active':''} onClick={()=>{setMode('register');setError('');}}>Create account</button></div>
      <form className="tracking-form" onSubmit={submit}>
        {mode==='register'&&<label className="store-field">Full name<input required minLength="2" maxLength="100" autoComplete="name" value={form.fullName} onChange={e=>setForm({...form,fullName:e.target.value})}/></label>}
        <label className="store-field">Phone number<input required type="tel" autoComplete="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label>
        {mode==='register'&&<label className="store-field">Email (optional)<input type="email" autoComplete="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>}
        <label className="store-field">Password<input required type="password" minLength={mode==='register'?8:1} autoComplete={mode==='register'?'new-password':'current-password'} value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>{mode==='register'&&<small>Use at least 8 characters.</small>}</label>
        {error&&<p className="store-error" role="alert">{error}</p>}
        <button className="store-primary-button" disabled={busy}>{busy?'Please wait…':mode==='register'?'Create account':'Sign in'}</button>
      </form>
      {mode==='register'&&<p className="account-muted">If you previously placed a guest order with this phone number, creating an account will link your existing order history.</p>}
    </div>}
  </div></section>;
}
