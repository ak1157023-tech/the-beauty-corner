import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import InProgressPage from './pages/InProgressPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import AdminDashboardPage from './admin/AdminDashboardPage.jsx';
import AdminLoginPage from './admin/AdminLoginPage.jsx';

// Admin routes are intentionally separate from the public storefront layout.
// Authentication and data permissions will be connected in the backend phase.
const UPCOMING_PAGES = [
  ['/shop', 'Shop'],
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
  ['/product/:slug', 'Product'],
  ['/search', 'Search'],
  ['/wishlist', 'Wishlist'],
  ['/cart', 'Shopping bag'],
  ['/checkout', 'Checkout'],
  ['/account', 'My account'],
  ['/order-tracking', 'Track your order'],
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
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        {UPCOMING_PAGES.map(([path, title]) => (
          <Route key={path} path={path} element={<InProgressPage title={title} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
