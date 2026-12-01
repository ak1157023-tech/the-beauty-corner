import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import InProgressPage from './pages/InProgressPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import AdminAuthGate from './pages/AdminAuthGate.jsx';
import ShopPage from './pages/ShopPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderTrackingPage from './pages/OrderTrackingPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AccountPage from './pages/AccountPage.jsx';
import FAQPage from './pages/FAQPage.jsx';
import WishlistPage from './pages/WishlistPage.jsx';

// Pages scheduled for the next build step. Each one is a real route today, so links never
// break, and each is replaced by its finished page as we build it.
const UPCOMING_PAGES = [
  ['/men/:sub', 'Men'],
  ['/women/:sub', 'Women'],
  ['/kids/:sub', 'Kids'],
  ['/beauty/:sub', 'Beauty & Cosmetics'],
  ['/jewellery/:sub', 'Jewellery'],




  ['/privacy-policy', 'Privacy policy'],
  ['/terms', 'Terms and conditions'],
  ['/shipping-policy', 'Shipping policy'],
  ['/return-policy', 'Returns and refunds'],
];

export default function App() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminAuthGate />} />
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/men" element={<ShopPage title="Men" categorySlug="men" />} />
        <Route path="/women" element={<ShopPage title="Women" categorySlug="women" />} />
        <Route path="/kids" element={<ShopPage title="Kids" categorySlug="kids" />} />
        <Route path="/beauty" element={<ShopPage title="Beauty & Cosmetics" categorySlug="beauty" />} />
        <Route path="/jewellery" element={<ShopPage title="Jewellery" categorySlug="jewellery" />} />
        <Route path="/new-arrivals" element={<ShopPage title="New Arrivals" collection="new-arrivals" />} />
        <Route path="/best-sellers" element={<ShopPage title="Best Sellers" collection="best-sellers" />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/search" element={<ShopPage title="Search products" />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-tracking" element={<OrderTrackingPage />} />
        {UPCOMING_PAGES.map(([path, title]) => (
          <Route key={path} path={path} element={<InProgressPage title={title} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
