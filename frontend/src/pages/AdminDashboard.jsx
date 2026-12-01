import { useState } from 'react';
import './AdminDashboard.css';

const menu = [
  { group: 'STORE', items: [['Overview', '▦'], ['Products', '◇'], ['Categories', '▤'], ['Orders', '▣'], ['Customers', '♙']] },
  { group: 'MANAGEMENT', items: [['Homepage editor', '▧'], ['Coupons', '％'], ['Reviews', '☆'], ['Newsletter', '✉']] },
  { group: 'SETTINGS', items: [['Store settings', '⚙'], ['Admin profile', '♙']] },
];

const stats = [
  { label: 'Total sales', value: '৳ 0.00', change: 'Connect backend to view sales', icon: '↗' },
  { label: 'Orders', value: '—', change: 'Order data not connected', icon: '▣' },
  { label: 'Products', value: '—', change: 'Product data not connected', icon: '◇' },
  { label: 'Customers', value: '—', change: 'Customer data not connected', icon: '♙' },
];

export default function AdminDashboard({ onLogout }) {
  const [active, setActive] = useState('Overview');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${menuOpen ? 'is-open' : ''}`}>
        <a className="admin-brand" href="#/">
          <span className="admin-brand-mark">B</span>
          <span><strong>THE BEAUTY CORNER</strong><small>STORE ADMINISTRATION</small></span>
        </a>
        <div className="admin-store-chip"><span className="admin-status-dot" /> Store workspace <span className="admin-chevron">⌄</span></div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {menu.map((section) => (
            <div className="admin-nav-section" key={section.group}>
              <p>{section.group}</p>
              {section.items.map(([label, icon]) => (
                <button key={label} className={active === label ? 'active' : ''} onClick={() => { setActive(label); setMenuOpen(false); }}>
                  <span className="admin-nav-icon">{icon}</span>{label}
                  {label === 'Orders' && <span className="admin-nav-count">0</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <div className="admin-help-card"><span>Need a hand?</span><p>Help and support for your store.</p><a href="https://wa.me/8801324581626" target="_blank" rel="noreferrer">Contact support ↗</a></div>
          <div className="admin-user"><span className="admin-avatar">A</span><span><strong>Store Admin</strong><small>Administrator</small></span><span className="admin-more">···</span></div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <button className="admin-mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
          <div className="admin-breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          <div className="admin-top-actions"><a href="https://ak1157023-tech.github.io/the-beauty-corner/" target="_blank" rel="noreferrer">View storefront ↗</a><button className="admin-logout-btn" onClick={onLogout}>Sign out</button><span className="admin-top-avatar">A</span></div>
        </header>

        <div className="admin-content">
          <div className="admin-welcome">
            <div><p className="admin-eyebrow">TUESDAY, DECEMBER 1, 2026</p><h1>{active === 'Overview' ? 'Good morning' : active}</h1><p className="admin-subtitle">{active === 'Overview' ? 'Here’s what’s happening with your store today.' : `Manage your store’s ${active.toLowerCase()} from here.`}</p></div>
            <button className="admin-primary-btn" onClick={() => setActive('Products')}>＋ Add product</button>
          </div>

          <div className="admin-preview-notice"><span>i</span><div><strong>Dashboard preview — backend not connected</strong><p>This is the first UI stage. Live orders, sales, products and secure admin login will be enabled after the backend and database are connected.</p></div></div>

          <section className="admin-stat-grid" aria-label="Store statistics">
            {stats.map((stat) => <article className="admin-stat-card" key={stat.label}><div className="admin-stat-top"><span>{stat.label}</span><i>{stat.icon}</i></div><strong>{stat.value}</strong><small>{stat.change}</small></article>)}
          </section>

          <div className="admin-dashboard-grid">
            <section className="admin-panel admin-sales-panel"><div className="admin-panel-heading"><div><h2>Sales overview</h2><p>Your store performance at a glance</p></div><span className="admin-period">Last 7 days⌄</span></div><div className="admin-chart-empty"><div className="admin-chart-icon">⌁</div><strong>Sales data will appear here</strong><p>Connect your store database to see sales trends and revenue.</p></div></section>
            <section className="admin-panel"><div className="admin-panel-heading"><div><h2>Quick actions</h2><p>Common store tasks</p></div></div><div className="admin-quick-actions">{[['＋','Add a product','Products'],['▣','Manage orders','Orders'],['▧','Edit homepage','Homepage editor'],['⚙','Store settings','Store settings']].map(([icon,label,target])=><button key={label} onClick={()=>setActive(target)}><span>{icon}</span>{label}<b>→</b></button>)}</div></section>
          </div>

          <section className="admin-panel admin-recent-panel"><div className="admin-panel-heading"><div><h2>Recent orders</h2><p>Keep track of your latest customer orders</p></div><button className="admin-text-btn" onClick={()=>setActive('Orders')}>View all orders →</button></div><div className="admin-empty-orders"><span>▣</span><strong>No orders to show yet</strong><p>New customer orders will appear here when your backend is connected.</p></div></section>
          <footer className="admin-footer">THE BEAUTY CORNER <span>Admin workspace · Preview build</span></footer>
        </div>
      </main>
    </div>
  );
}
