import {
  ArrowRight,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CartDrawer } from './CartDrawer';
import { PlanteraLogo } from './PlanteraLogo';
import { SearchModal } from './SearchModal';
import { ToastContainer } from './ToastContainer';

const NAV_LINKS = [
  { to: '/discover', label: 'Discover' },
  { to: '/shop', label: 'Shop' },
  { to: '/nutrition', label: 'Nutrition' },
  { to: '/community', label: 'Community' },
  { to: '/about', label: 'About' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { cartCount, openCart, openSearch, user, notify } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    if (mobileMenuOpen && !dialog.open) dialog.showModal();
    if (!mobileMenuOpen && dialog.open) dialog.close();
  }, [mobileMenuOpen]);

  // Track route changes to close mobile menu cleanly on navigation
  const [prevPath, setPrevPath] = useState(location.pathname);
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname);
    if (mobileMenuOpen) setMobileMenuOpen(false);
  }

  function handleNewsletter(e: FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    notify('Subscribed to PLANTERA notes (demo — no email sent)');
    setNewsletterEmail('');
  }

  const isBrandPage = location.pathname === '/brand';

  return (
    <div className="min-h-dvh flex flex-col bg-[#F7F6F1] text-[#171916]">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Top Subtle Announcement Strip */}
      {!isBrandPage && (
        <div className="bg-[#243C2C] text-[#F7F6F1] text-[11px] tracking-[0.14em] uppercase py-2 px-4 text-center">
          <span>Interactive Client Demo</span>
          <span className="mx-2 opacity-40">•</span>
          <Link to="/brand" className="underline underline-offset-4 hover:text-[#F18B61] transition-colors">
            View Brand Identity Case Study
          </Link>
        </div>
      )}

      {/* Primary Header */}
      <header
        className={`sticky top-0 z-40 transition-colors border-b ${
          scrolled
            ? 'bg-[#F7F6F1]/95 backdrop-blur-md border-[#DDDAD0]'
            : 'bg-[#F7F6F1] border-[#DDDAD0]/70'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
          {/* Left: Mobile menu button + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden w-10 h-10 flex items-center justify-center border border-[#DDDAD0] hover:bg-[#FFFFFF] cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <Link
              to="/"
              aria-label="PLANTERA Home"
              className="inline-flex items-center py-1 shrink-0"
            >
              <PlanteraLogo variant="light-bg" size="xs" />
            </Link>
          </div>

          {/* Center: Desktop Nav */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-[13px] tracking-[0.06em] uppercase font-medium py-1 border-b transition-colors ${
                    isActive
                      ? 'text-[#171916] border-[#243C2C]'
                      : 'text-[#54584F] border-transparent hover:text-[#171916]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search PLANTERA"
              className="w-10 h-10 flex items-center justify-center text-[#171916] hover:bg-[#ECEAE1] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <Link
              to={user ? '/account' : '/login'}
              aria-label={user ? 'My account' : 'Sign in'}
              className="h-10 px-2.5 flex items-center gap-2 text-[#171916] hover:bg-[#ECEAE1] transition-colors"
            >
              <User className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="hidden sm:inline text-xs uppercase tracking-[0.08em] font-medium">
                {user ? user.name.split(' ')[0] : 'Account'}
              </span>
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="h-10 px-3 flex items-center gap-2 bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-medium">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog
        ref={mobileDialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onCancel={(e) => {
          e.preventDefault();
          setMobileMenuOpen(false);
        }}
        onClick={(e) => {
          if (e.target === mobileDialogRef.current) setMobileMenuOpen(false);
        }}
        className="fixed inset-y-0 left-0 right-auto m-0 h-dvh max-h-none w-[min(320px,84dvw)] bg-[#F7F6F1] text-[#171916] border-r border-[#DDDAD0] p-0 shadow-2xl open:flex open:flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#DDDAD0] bg-[#0B0C0B]">
          <PlanteraLogo variant="dark-bg" size="xs" />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            autoFocus
            aria-label="Close navigation menu"
            className="w-9 h-9 flex items-center justify-center border border-[#323530] text-[#F7F6F1] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="space-y-1">
            <li>
              <NavLink
                to="/"
                end
                className="block py-3 font-serif text-2xl border-b border-[#ECEAE1] hover:text-[#243C2C]"
              >
                Home
              </NavLink>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className="block py-3 font-serif text-2xl border-b border-[#ECEAE1] hover:text-[#243C2C]"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/brand"
                className="block py-3 font-serif text-2xl border-b border-[#ECEAE1] text-[#243C2C]"
              >
                Brand Identity
              </NavLink>
            </li>
          </ul>

          <div className="mt-8 space-y-2.5">
            <Link
              to={user ? '/account' : '/login'}
              className="w-full inline-flex items-center justify-center border border-[#171916] py-3 text-xs uppercase tracking-[0.14em] font-medium"
            >
              {user ? 'Open Profile Dashboard' : 'Sign In / Create Account'}
            </Link>
            <Link
              to="/contact"
              className="block text-center text-xs text-[#54584F] py-2 hover:text-[#171916]"
            >
              Contact & Press
            </Link>
          </div>
        </nav>

        <div className="px-5 py-4 border-t border-[#DDDAD0] text-[11px] text-[#54584F]">
          Live better. Choose kinder.
        </div>
      </dialog>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0B0C0B] text-[#F7F6F1] mt-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <PlanteraLogo variant="dark-bg" size="md" showTagline />
              <p className="text-sm text-[#B7BAB2] leading-relaxed max-w-sm">
                The all-in-one editorial ecosystem uniting plant-based dining discovery,
                conscious everyday goods, and science-informed vegan nutrition.
              </p>
              <div className="flex items-center gap-3 pt-1">
                {['Instagram', 'YouTube', 'Pinterest', 'X'].map((social) => (
                  <a
                    key={social}
                    href={`#${social.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      notify(`${social} handle placeholder for client demo`, 'info');
                    }}
                    className="text-xs uppercase tracking-[0.1em] text-[#B7BAB2] hover:text-[#F18B61] border border-[#2C2F2A] px-2.5 py-1.5 transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {/* Explore */}
            <nav aria-label="Footer explore" className="lg:col-span-2 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8E9289] font-semibold">
                Ecosystem
              </p>
              <ul className="space-y-2.5 text-sm text-[#D7DAD3]">
                <li><Link to="/discover" className="hover:text-[#F18B61] transition-colors">Discover</Link></li>
                <li><Link to="/shop" className="hover:text-[#F18B61] transition-colors">Shop</Link></li>
                <li><Link to="/nutrition" className="hover:text-[#F18B61] transition-colors">Nutrition</Link></li>
                <li><Link to="/community" className="hover:text-[#F18B61] transition-colors">Community</Link></li>
              </ul>
            </nav>

            {/* Company */}
            <nav aria-label="Footer company" className="lg:col-span-2 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8E9289] font-semibold">
                Company
              </p>
              <ul className="space-y-2.5 text-sm text-[#D7DAD3]">
                <li><Link to="/about" className="hover:text-[#F18B61] transition-colors">About</Link></li>
                <li><Link to="/brand" className="hover:text-[#F18B61] transition-colors">Brand Guidelines</Link></li>
                <li><Link to="/contact" className="hover:text-[#F18B61] transition-colors">Contact</Link></li>
                <li><Link to="/privacy" className="hover:text-[#F18B61] transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-[#F18B61] transition-colors">Terms & Conditions</Link></li>
              </ul>
            </nav>

            {/* Newsletter */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8E9289] font-semibold">
                The Weekly Letter
              </p>
              <p className="text-sm text-[#B7BAB2] leading-relaxed">
                Seasonal plant-based guides, new café openings, and pantry edits—once a week.
              </p>
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="footer-newsletter" className="visually-hidden">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  autoComplete="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 bg-[#171916] border border-[#32362F] px-4 py-3 text-sm text-[#F7F6F1] placeholder:text-[#777B72] focus:border-[#76966D] outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#F7F6F1] text-[#171916] hover:bg-[#F18B61] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer shrink-0"
                >
                  Join
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
              <p className="text-[11px] text-[#777B72]">
                Demo subscription only — no real mailing list is connected.
              </p>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-[#232621] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8E9289]">
            <p>© 2026 PLANTERA. Concept & interactive presentation demo.</p>
            <p>All restaurants, reviews, prices, and orders shown are fictional sample data.</p>
          </div>
        </div>
      </footer>

      <CartDrawer />
      <SearchModal />
      <ToastContainer />
    </div>
  );
}
