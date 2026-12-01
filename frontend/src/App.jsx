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

// Pages scheduled for the next build step. Each one is a real route today, so links never
// break, and each is replaced by its finished page as we build it.
const UPCOMING_PAGES = [
  ['/men', 'Men'],
  ['/men/:sub', 'Men'],
  ['/women', 'Women'],
  ['/women/:sub', 'Women'],
  ['/kids', 'Kids'],
  ['/kids/:sub', 'Kids'],
  ['/beauty', 'Beauty & Cosmetics'],
  ['/beauty/:sub', 'Beauty & Cosmetics'],
  ['/jewellery', 'Jewellery'],
  ['/jewellery/:sub', 'Jewellery'],
  ['/new-arrivals', 'New Arrivals'],
  ['/best-sellers', 'Best Sellers'],

  ['/search', 'Search'],
  ['/wishlist', 'Wishlist'],


  ['/account', 'My account'],

  ['/about', 'About us'],
  ['/contact', 'Contact us'],
  ['/faq', 'FAQ'],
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
