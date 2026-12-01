import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../brand/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import styles from './MobileMenu.module.css';

const EXTRA_LINKS = [
  { label: 'My account', to: '/account' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'Track your order', to: '/order-tracking' },
  { label: 'Contact us', to: '/contact' },
];

export default function MobileMenu({ open, onClose, nav, subcategoriesFor }) {
  const closeButton = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // stop the page scrolling behind the menu
    closeButton.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.root}>
      <div className={styles.overlay} onClick={onClose} aria-hidden="true" />
      <div id="mobile-menu" className={styles.drawer} role="dialog" aria-modal="true" aria-label="Menu">
        <div className={styles.top}>
          <Link to="/" className={styles.logo} onClick={onClose}>
            <Logo />
          </Link>
          <button ref={closeButton} type="button" className={styles.close} aria-label="Close menu" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>

        <ul className={styles.list}>
          {nav.map((item) => {
            const subs = item.slug ? subcategoriesFor(item.slug) : [];
            if (subs.length === 0) {
              return (
                <li key={item.to}>
                  <Link to={item.to} className={styles.primary}>
                    {item.label}
                  </Link>
                </li>
              );
            }
            return (
              <li key={item.to}>
                <details className={styles.group}>
                  <summary className={styles.primary}>
                    {item.label}
                    <Icon name="chevron" size={20} className={styles.chevron} />
                  </summary>
                  <ul className={styles.subList}>
                    <li>
                      <Link to={item.to}>View all</Link>
                    </li>
                    {subs.map((sub) => (
                      <li key={sub.id}>
                        <Link to={`${item.to}/${sub.slug}`}>{sub.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            );
          })}
        </ul>

        <ul className={styles.extra}>
          {EXTRA_LINKS.map((link) => (
            <li key={link.to}>
              <Link to={link.to}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
