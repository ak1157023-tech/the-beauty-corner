import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnnouncementBar, PreviewBanner } from '../components/layout/TopBars.jsx';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import { useCategories, useStoreSettings } from '../hooks/useCatalog.js';
import { useCart } from '../context/CartContext.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// The frame around every public page: announcement, header, content, footer.
export default function MainLayout() {
  const { settings } = useStoreSettings();
  const { categories } = useCategories();
  const { itemCount } = useCart();

  const validHex = (value, fallback) => /^#[0-9a-f]{6}$/i.test(value || '') ? value : fallback;
  const themeStyle = {
    '--color-black': validHex(settings.theme?.primary, '#111111'),
    '--color-beige': validHex(settings.theme?.accent, '#e8dfd2'),
    '--color-bg': validHex(settings.theme?.background, '#faf9f6'),
  };

  return (
    <div className="storefront-theme" style={themeStyle}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <PreviewBanner />
      <AnnouncementBar announcement={settings.announcement} />
      <Header categories={categories} itemCount={itemCount} logo={settings.logo} />
      <main id="main">
        <Outlet />
      </main>
      <Footer settings={settings} />
    </div>
  );
}
