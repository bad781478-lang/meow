import {
  Bookmark,
  BookOpen,
  Heart,
  LogOut,
  MapPin,
  Package,
  Settings,
  User,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { ProductCard } from '../components/ProductCard';
import { RestaurantCard } from '../components/RestaurantCard';
import { formatINR, useApp } from '../context/AppContext';
import { DEMO_ARTICLES } from '../data/articles';
import { DEMO_PRODUCTS } from '../data/products';
import { DEMO_RESTAURANTS } from '../data/restaurants';

type AccountTab = 'overview' | 'places' | 'articles' | 'wishlist' | 'orders' | 'settings';

export function AccountPage() {
  const {
    user,
    loginDemo,
    logoutDemo,
    updateUserProfile,
    savedPlaces,
    savedArticles,
    wishlist,
    orders,
  } = useApp();

  const [tab, setTab] = useState<AccountTab>('overview');
  const [nameInput, setNameInput] = useState(user?.name ?? '');
  const [cityInput, setCityInput] = useState(user?.city ?? '');
  const [dietInput, setDietInput] = useState(user?.dietPreference ?? '100% Plant-Based');
  const [bioInput, setBioInput] = useState(user?.bio ?? '');

  if (!user) {
    return (
      <div className="page-enter max-w-xl mx-auto px-4 py-24 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#ECEAE1] flex items-center justify-center">
          <User className="w-7 h-7 text-[#243C2C]" aria-hidden="true" />
        </div>
        <h1 className="text-4xl font-medium">Your PLANTERA Space</h1>
        <p className="text-sm text-[#54584F] leading-relaxed">
          Sign in with a local demo session to explore saved restaurants, reading lists, wishlist
          items, order history, and account preferences.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/login"
            className="bg-[#171916] text-[#F7F6F1] px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold"
          >
            Sign In
          </Link>
          <button
            type="button"
            onClick={() => loginDemo('demo.guest@plantera.example', 'Ananya Demo')}
            className="border border-[#243C2C] text-[#243C2C] hover:bg-[#243C2C] hover:text-[#F7F6F1] transition-colors px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
          >
            Enter Demo Guest Profile
          </button>
        </div>
      </div>
    );
  }

  const savedRestList = DEMO_RESTAURANTS.filter((r) => savedPlaces.includes(r.id));
  const savedArtList = DEMO_ARTICLES.filter((a) => savedArticles.includes(a.id));
  const wishlistProducts = DEMO_PRODUCTS.filter((p) => wishlist.includes(p.id));

  const tabs: { id: AccountTab; label: string; icon: typeof User; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'places', label: 'Saved Places', icon: MapPin, count: savedRestList.length },
    { id: 'articles', label: 'Saved Articles', icon: BookOpen, count: savedArtList.length },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlistProducts.length },
    { id: 'orders', label: 'Orders', icon: Package, count: orders.length },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  function handleSaveSettings(e: FormEvent) {
    e.preventDefault();
    updateUserProfile({
      name: nameInput.trim() || user?.name,
      city: cityInput.trim() || user?.city,
      dietPreference: dietInput,
      bio: bioInput.trim(),
    });
  }

  return (
    <div className="page-enter max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      {/* Header */}
      <div className="border-b border-[#DDDAD0] pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
            Demo Profile &bull; Member since {user.memberSince}
          </p>
          <h1 className="text-4xl sm:text-5xl font-medium mt-1.5">{user.name}</h1>
          <p className="text-sm text-[#54584F] mt-1">
            {user.email} &bull; {user.city} &bull; {user.dietPreference}
          </p>
        </div>
        <button
          type="button"
          onClick={logoutDemo}
          className="inline-flex items-center gap-2 border border-[#DDDAD0] bg-[#FFFFFF] hover:border-[#171916] px-4 py-2.5 text-xs uppercase tracking-[0.12em] font-medium cursor-pointer self-start"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          Sign Out
        </button>
      </div>

      {/* Layout */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Nav */}
        <nav aria-label="Account sections" className="lg:col-span-3">
          <ul className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <li key={t.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setTab(t.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-xs uppercase tracking-[0.12em] font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#243C2C] text-[#F7F6F1] border-[#243C2C]'
                        : 'bg-[#FFFFFF] text-[#171916] border-[#DDDAD0] hover:border-[#243C2C]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      {t.label}
                    </span>
                    {typeof t.count === 'number' && (
                      <span className={`text-[11px] ${active ? 'text-[#D7E0D5]' : 'text-[#54584F]'}`}>
                        {t.count}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Panel */}
        <div className="lg:col-span-9 space-y-8">
          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Saved Places', value: savedRestList.length, go: 'places' as AccountTab },
                  { label: 'Saved Guides', value: savedArtList.length, go: 'articles' as AccountTab },
                  { label: 'Wishlist', value: wishlistProducts.length, go: 'wishlist' as AccountTab },
                  { label: 'Demo Orders', value: orders.length, go: 'orders' as AccountTab },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => setTab(stat.go)}
                    className="bg-[#FFFFFF] border border-[#DDDAD0] hover:border-[#243C2C] p-5 text-left transition-colors cursor-pointer"
                  >
                    <p className="font-serif text-4xl font-medium text-[#171916]">{stat.value}</p>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#54584F] mt-1">
                      {stat.label}
                    </p>
                  </button>
                ))}
              </div>

              <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-6 sm:p-8 space-y-3">
                <h2 className="text-2xl font-medium">Profile Note</h2>
                <p className="text-sm text-[#54584F] leading-relaxed">{user.bio}</p>
              </div>

              {savedRestList.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-medium">Recently Saved Places</h2>
                    <button
                      type="button"
                      onClick={() => setTab('places')}
                      className="text-xs underline text-[#243C2C] cursor-pointer"
                    >
                      View all
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {savedRestList.slice(0, 2).map((r) => (
                      <RestaurantCard key={r.id} restaurant={r} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {tab === 'places' && (
            <section className="space-y-5">
              <h2 className="text-3xl font-medium">Saved Places ({savedRestList.length})</h2>
              {savedRestList.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-10 text-center">
                  <Bookmark className="w-8 h-8 mx-auto text-[#777B72] mb-3" aria-hidden="true" />
                  <p className="text-sm text-[#54584F]">No saved restaurants yet.</p>
                  <Link to="/discover" className="inline-block mt-4 text-xs uppercase tracking-[0.14em] underline text-[#243C2C]">
                    Explore Discover
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {savedRestList.map((r) => (
                    <RestaurantCard key={r.id} restaurant={r} />
                  ))}
                </div>
              )}
            </section>
          )}

          {tab === 'articles' && (
            <section className="space-y-5">
              <h2 className="text-3xl font-medium">Saved Nutrition Guides ({savedArtList.length})</h2>
              {savedArtList.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-10 text-center">
                  <p className="text-sm text-[#54584F]">Your reading list is empty.</p>
                  <Link to="/nutrition" className="inline-block mt-4 text-xs uppercase tracking-[0.14em] underline text-[#243C2C]">
                    Browse Nutrition Hub
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {savedArtList.map((a) => (
                    <ArticleCard key={a.id} article={a} />
                  ))}
                </div>
              )}
            </section>
          )}

          {tab === 'wishlist' && (
            <section className="space-y-5">
              <h2 className="text-3xl font-medium">Wishlist ({wishlistProducts.length})</h2>
              {wishlistProducts.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-10 text-center">
                  <p className="text-sm text-[#54584F]">No saved products in your wishlist yet.</p>
                  <Link to="/shop" className="inline-block mt-4 text-xs uppercase tracking-[0.14em] underline text-[#243C2C]">
                    Explore Marketplace
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </section>
          )}

          {tab === 'orders' && (
            <section className="space-y-5">
              <h2 className="text-3xl font-medium">Order History (Demo)</h2>
              <div className="space-y-4">
                {orders.map((order) => (
                  <article key={order.id} className="bg-[#FFFFFF] border border-[#DDDAD0] p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECEAE1]">
                      <div>
                        <p className="font-semibold text-sm text-[#171916]">{order.id}</p>
                        <p className="text-xs text-[#54584F]">{order.date} &bull; {order.shippingCity}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="bg-[#ECEAE1] text-[#243C2C] px-2.5 py-1 text-[11px] font-medium">
                          {order.status}
                        </span>
                        <span className="font-semibold text-sm">{formatINR(order.total)}</span>
                      </div>
                    </div>
                    <ul className="space-y-2.5">
                      {order.items.map((item) => (
                        <li key={item.productId} className="flex items-center gap-3 text-sm">
                          <img src={item.image} alt="" className="w-11 h-12 object-cover bg-[#ECEAE1]" />
                          <span className="flex-1 text-[#171916]">{item.name} × {item.quantity}</span>
                          <span className="text-[#54584F]">{formatINR(item.price * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

          {tab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="bg-[#FFFFFF] border border-[#DDDAD0] p-6 sm:p-8 space-y-5 max-w-xl">
              <h2 className="text-3xl font-medium">Account Preferences</h2>
              <p className="text-xs text-[#54584F]">Changes persist only in your browser’s local storage for this demo.</p>

              <div>
                <label htmlFor="set-name" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                  Display name
                </label>
                <input
                  id="set-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="set-city" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                    Home city
                  </label>
                  <input
                    id="set-city"
                    type="text"
                    value={cityInput}
                    onChange={(e) => setCityInput(e.target.value)}
                    className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                  />
                </div>
                <div>
                  <label htmlFor="set-diet" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                    Preference
                  </label>
                  <select
                    id="set-diet"
                    value={dietInput}
                    onChange={(e) => setDietInput(e.target.value)}
                    className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                  >
                    <option>100% Plant-Based</option>
                    <option>Exploring Veganism</option>
                    <option>Vegetarian</option>
                    <option>Curious Flexitarian</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="set-bio" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                  Short bio
                </label>
                <textarea
                  id="set-bio"
                  rows={3}
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                  className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors px-6 py-3 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
              >
                Save Preferences
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
