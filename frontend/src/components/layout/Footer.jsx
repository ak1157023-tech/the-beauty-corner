import { Link } from 'react-router-dom';
import Logo from '../brand/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import { DEPARTMENTS } from '../../config/defaults.js';
import { telLink, whatsappLink } from '../../utils/format.js';
import styles from './Footer.module.css';

const CARE_LINKS = [
  { label: 'Contact us', to: '/contact' },
  { label: 'Track your order', to: '/order-tracking' },
  { label: 'Shipping policy', to: '/shipping-policy' },
  { label: 'Returns and refunds', to: '/return-policy' },
  { label: 'FAQ', to: '/faq' },
];

export default function Footer({ settings }) {
  const { store } = settings;
  const whatsapp = whatsappLink(store.whatsapp);
  const tel = telLink(store.phone);
  // Social links appear only when they have been set in the store settings.
  const social = [
    store.facebookUrl && { name: 'Facebook', url: store.facebookUrl, icon: 'facebook' },
    store.instagramUrl && { name: 'Instagram', url: store.instagramUrl, icon: 'instagram' },
  ].filter(Boolean);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo variant="light" className={styles.logo} imageUrl={settings.logo?.imageUrl} imageAlt={settings.logo?.imageAlt || 'The Beauty Corner'} />
          <p className={styles.tagline}>{store.tagline}</p>
          {social.length > 0 && (
            <ul className={styles.social}>
              {social.map((item) => (
                <li key={item.name}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.name}>
                    <Icon name={item.icon} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Shop">
          <h2 className={styles.heading}>Shop</h2>
          <ul className={styles.links}>
            {DEPARTMENTS.map((d) => (
              <li key={d.slug}>
                <Link to={`/${d.slug}`}>{d.name}</Link>
              </li>
            ))}
            <li>
              <Link to="/new-arrivals">New Arrivals</Link>
            </li>
            <li>
              <Link to="/best-sellers">Best Sellers</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Customer care">
          <h2 className={styles.heading}>Customer care</h2>
          <ul className={styles.links}>
            {CARE_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>Contact</h2>
          <ul className={`${styles.links} ${styles.contact}`}>
            {tel && (
              <li>
                <a href={tel}>
                  <Icon name="phone" size={18} />
                  {store.phone}
                </a>
              </li>
            )}
            {whatsapp && (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} />
                  Chat on WhatsApp
                </a>
              </li>
            )}
            {store.messengerUrl && (
              <li>
                <a href={store.messengerUrl} target="_blank" rel="noopener noreferrer">
                  <Icon name="messenger" size={18} />
                  Message us on Messenger
                </a>
              </li>
            )}
            {store.email && (
              <li>
                <a href={`mailto:${store.email}`}>
                  <Icon name="mail" size={18} />
                  {store.email}
                </a>
              </li>
            )}
          </ul>
          {store.address && <p className={styles.address}>{store.address}</p>}
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {new Date().getFullYear()} {store.name}. All rights reserved.
        </p>
        <ul className={styles.legal}>
          <li>
            <Link to="/about">About us</Link>
          </li>
          <li>
            <Link to="/privacy-policy">Privacy policy</Link>
          </li>
          <li>
            <Link to="/terms">Terms and conditions</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
