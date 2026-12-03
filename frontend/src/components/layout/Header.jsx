import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from '../brand/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import MobileMenu from './MobileMenu.jsx';
import { MAIN_NAV } from '../../config/defaults.js';
import styles from './Header.module.css';

// itemCount is wired to the real shopping bag in the next step (cart and wishlist).
export default function Header({ categories = [], itemCount = 0, logo = {} }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const subcategoriesFor = (slug) => categories.find((c) => c.slug === slug)?.children ?? [];

  const closeMenu = () => {
    setMenuOpen(false);
    menuButton.current?.focus();
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <button
          ref={menuButton}
          type="button"
          className={styles.menuButton}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(true)}
        >
          <Icon name="menu" />
        </button>

        <Link to="/" className={styles.logoLink} aria-label="The Beauty Corner, home">
          <Logo imageUrl={logo.imageUrl} imageAlt={logo.imageAlt || 'The Beauty Corner'} />
        </Link>

        <nav className={styles.nav} aria-label="Main">
          <ul className={styles.list}>
            {MAIN_NAV.map((item) => {
              const subs = item.slug ? subcategoriesFor(item.slug) : [];
              return (
                <li key={item.to} className={styles.item}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
                  >
                    {item.label}
                  </NavLink>
                  {subs.length > 0 && (
                    <div className={styles.panel}>
                      <ul className={styles.panelList}>
                        <li>
                          <Link to={item.to} className={styles.panelAll}>
                            View all
                          </Link>
                        </li>
                        {subs.map((sub) => (
                          <li key={sub.id}>
                            <Link to={`${item.to}/${sub.slug}`}>{sub.name}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link to="/search" className={styles.iconLink} aria-label="Search">
            <Icon name="search" />
          </Link>
          <Link to="/account" className={`${styles.iconLink} ${styles.secondary}`} aria-label="My account">
            <Icon name="user" />
          </Link>
          <Link to="/wishlist" className={`${styles.iconLink} ${styles.secondary}`} aria-label="Wishlist">
            <Icon name="heart" />
          </Link>
          <Link to="/cart" className={styles.iconLink} aria-label={`Shopping bag, ${itemCount} items`}>
            <Icon name="bag" />
            {itemCount > 0 && <span className={styles.count}>{itemCount}</span>}
          </Link>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} nav={MAIN_NAV} subcategoriesFor={subcategoriesFor} />
    </header>
  );
}
