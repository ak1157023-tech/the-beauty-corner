import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './AdminDashboardPage.module.css';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: '▦' },
  { id: 'products', label: 'Products', icon: '◇' },
  { id: 'categories', label: 'Categories', icon: '▤' },
  { id: 'orders', label: 'Orders', icon: '▧' },
  { id: 'customers', label: 'Customers', icon: '♙' },
  { id: 'inventory', label: 'Inventory', icon: '▥' },
  { id: 'storefront', label: 'Storefront', icon: '⌂' },
  { id: 'settings', label: 'Settings', icon: '⚙' },
];

const METRICS = [
  { label: 'Total revenue', value: '—', note: 'Available after backend connection' },
  { label: 'Orders', value: '—', note: 'Order data is not connected yet' },
  { label: 'Products', value: '—', note: 'Product data is not connected yet' },
  { label: 'Customers', value: '—', note: 'Customer data is not connected yet' },
];

function Overview() {
  return (
    <>
      <div className={styles.welcome}>
        <div>
          <p className={styles.eyebrow}>STORE OVERVIEW</p>
          <h2>Good morning.</h2>
          <p className={styles.muted}>Here is what is happening with your store.</p>
        </div>
        <span className={styles.dateLabel}>THE BEAUTY CORNER</span>
      </div>

      <div className={styles.metrics}>
        {METRICS.map((metric) => (
          <article className={styles.metric} key={metric.label}>
            <p>{metric.label}</p>
            <strong>{metric.value}</strong>
            <span>{metric.note}</span>
          </article>
        ))}
      </div>

      <div className={styles.contentGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <p className={styles.eyebrow}>LATEST ACTIVITY</p>
              <h3>Recent orders</h3>
            </div>
            <span className={styles.softTag}>Live data pending</span>
          </div>
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>▧</span>
            <h4>No orders to show yet</h4>
            <p>Orders will appear here after the backend and checkout are connected.</p>
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <p className={styles.eyebrow}>STORE HEALTH</p>
              <h3>Setup checklist</h3>
            </div>
          </div>
          <ul className={styles.checklist}>
            <li><span className={styles.checkDone}>✓</span><span><b>Public storefront</b><small>Your existing website is published</small></span></li>
            <li><span className={styles.checkPending}>2</span><span><b>Backend & database</b><small>Deployment and database setup pending</small></span></li>
            <li><span className={styles.checkPending}>3</span><span><b>Secure admin access</b><small>Login and permissions pending</small></span></li>
            <li><span className={styles.checkPending}>4</span><span><b>Products & orders</b><small>Management tools will be connected next</small></span></li>
          </ul>
        </section>
      </div>
    </>
  );
}

function ComingSoon({ section }) {
  const item = NAV_ITEMS.find((entry) => entry.id === section);
  return (
    <section className={styles.panel + ' ' + styles.comingSoon}>
      <p className={styles.eyebrow}>NEXT DEVELOPMENT PHASE</p>
      <span className={styles.comingIcon}>{item?.icon ?? '◇'}</span>
      <h2>{item?.label ?? 'Management'}</h2>
      <p>This section is included in the admin plan. Its forms and data actions will be connected after secure backend APIs are ready.</p>
      <span className={styles.softTag}>Not connected yet</span>
    </section>
  );
}

export default function AdminDashboardPage() {
  const [active, setActive] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const activeItem = NAV_ITEMS.find((item) => item.id === active);

  return (
    <div className={styles.admin}>
      <aside className={menuOpen ? styles.sidebarOpen : styles.sidebar}>
        <Link to="/admin" className={styles.brand}>
          <span className={styles.brandMark}>B</span>
          <span><b>THE BEAUTY CORNER</b><small>ADMINISTRATION</small></span>
        </Link>
        <div className={styles.navLabel}>WORKSPACE</div>
        <nav className={styles.nav} aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => (
            <button
              type="button"
              key={item.id}
              className={active === item.id ? styles.navActive : styles.navButton}
              onClick={() => { setActive(item.id); setMenuOpen(false); }}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span>{item.label}</span>
              {active === item.id && <span className={styles.navDot} />}
            </button>
          ))}
        </nav>
        <div className={styles.sidebarBottom}>
          <span className={styles.avatar}>BC</span>
          <span><b>Store administrator</b><small>Preview workspace</small></span>
        </div>
      </aside>

      {menuOpen && <button className={styles.scrim} aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      <div className={styles.main}>
        <header className={styles.topbar}>
          <button className={styles.mobileMenu} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
          <div className={styles.breadcrumb}>Admin <span>/</span> {activeItem?.label ?? 'Overview'}</div>
          <div className={styles.topActions}>
            <span className={styles.previewPill}><i /> PREVIEW MODE</span>
            <Link to="/" className={styles.storeLink}>View store ↗</Link>
          </div>
        </header>

        <div className={styles.notice}>
          <b>Preview only</b>
          <span>Secure login, live store data and save actions are not connected yet. This dashboard is not a protected admin system at this stage.</span>
        </div>

        <main className={styles.page}>
          {active === 'overview' ? <Overview /> : <ComingSoon section={active} />}
          <footer className={styles.footer}>© {new Date().getFullYear()} The Beauty Corner · Admin workspace</footer>
        </main>
      </div>
    </div>
  );
}
