import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AppProvider } from './context/AppContext';
import { AccountPage } from './pages/AccountPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { AuthPage } from './pages/AuthPage';
import { BrandPage } from './pages/BrandPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CommunityPage } from './pages/CommunityPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { HomePage } from './pages/HomePage';
import { AboutPage, ContactPage, LegalPage } from './pages/InfoPages';
import { NutritionPage } from './pages/NutritionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { RestaurantDetailPage } from './pages/RestaurantDetailPage';
import { ShopPage } from './pages/ShopPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'PLANTERA — Live better. Choose kinder.',
  '/discover': 'Discover Vegan Places | PLANTERA',
  '/shop': 'Shop Plant-Based Essentials | PLANTERA',
  '/nutrition': 'Evidence-Based Vegan Nutrition | PLANTERA',
  '/community': 'Community | PLANTERA',
  '/brand': 'Brand Identity Case Study | PLANTERA',
  '/about': 'About ARSK Essentials | All Rights for Sentient Kin',
  '/contact': 'Contact | PLANTERA',
  '/login': 'Sign In | PLANTERA',
  '/signup': 'Create Account | PLANTERA',
  '/account': 'My Profile | PLANTERA',
  '/checkout': 'Demo Checkout | PLANTERA',
  '/privacy': 'Privacy Policy | PLANTERA',
  '/terms': 'Terms & Conditions | PLANTERA',
};

const ROUTE_DESCRIPTIONS: Record<string, string> = {
  '/about':
    'Meet ARSK Essentials, a vegan and sustainable platform built on transparency, evidence and compassion for people, animals and the planet.',
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = ROUTE_TITLES[pathname] ?? 'PLANTERA — Live better. Choose kinder.';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && ROUTE_DESCRIPTIONS[pathname]) {
      metaDesc.setAttribute('content', ROUTE_DESCRIPTIONS[pathname]);
    }
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <RouteEffects />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/discover/:slug" element={<RestaurantDetailPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/shop/:slug" element={<ProductDetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/nutrition" element={<NutritionPage />} />
            <Route path="/nutrition/:slug" element={<ArticleDetailPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/brand" element={<BrandPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/signup" element={<AuthPage mode="signup" />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
