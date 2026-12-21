import { Info, RotateCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { IndiaMapPreview } from '../components/IndiaMapPreview';
import { RestaurantCard } from '../components/RestaurantCard';
import { CITIES, DEMO_RESTAURANTS } from '../data/restaurants';
import type { CityName, DietaryType, PriceTier } from '../types';

const DIETARY_FILTERS: (DietaryType | 'All')[] = [
  'All',
  '100% Vegan',
  'Vegetarian',
  'Vegan Options',
];

const PRICE_FILTERS: (PriceTier | 'All')[] = ['All', '₹', '₹₹', '₹₹₹'];

export function DiscoverPage() {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState<CityName | 'All'>('All');
  const [dietary, setDietary] = useState<DietaryType | 'All'>('All');
  const [price, setPrice] = useState<PriceTier | 'All'>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_RESTAURANTS.filter((r) => {
      if (city !== 'All' && r.city !== city) return false;
      if (dietary !== 'All' && r.dietaryType !== dietary) return false;
      if (price !== 'All' && r.priceTier !== price) return false;
      if (q) {
        const hay = `${r.name} ${r.city} ${r.area} ${r.cuisines.join(' ')} ${r.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, city, dietary, price]);

  const hasActiveFilters =
    query.trim() !== '' || city !== 'All' || dietary !== 'All' || price !== 'All';

  function resetFilters() {
    setQuery('');
    setCity('All');
    setDietary('All');
    setPrice('All');
  }

  return (
    <div className="page-enter max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      {/* Header */}
      <div className="border-b border-[#DDDAD0] pb-10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
          01 — Discover
        </p>
        <div className="mt-2 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06]">
              Plant-Based Dining &amp; Cafés
            </h1>
            <p className="mt-3 text-base text-[#54584F] max-w-xl leading-relaxed">
              Browse curated vegan restaurants, sunlit bakeries, and vegan-friendly kitchens across
              Jaipur, Delhi, Mumbai, Bengaluru, and Goa.
            </p>
          </div>

          <div className="flex items-start gap-2.5 bg-[#ECEAE1] border border-[#DDDAD0] px-4 py-3 max-w-sm text-xs text-[#54584F] leading-relaxed">
            <Info className="w-4 h-4 text-[#243C2C] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Demo notice:</strong> All venues, ratings, reviews, and addresses below are
              fictional placeholders for client presentation—not verified real businesses.
            </span>
          </div>
        </div>
      </div>

      {/* Filters Toolbar */}
      <search className="py-7 border-b border-[#DDDAD0] space-y-5">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <label htmlFor="discover-search" className="visually-hidden">
              Search by city, area, cuisine or restaurant name
            </label>
            <Search
              className="w-4 h-4 text-[#54584F] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="discover-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Jaipur, Bandra, sourdough, matcha, South Indian…"
              className="w-full bg-[#FFFFFF] border border-[#DDDAD0] pl-11 pr-4 py-3 text-sm focus:border-[#243C2C] outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {DIETARY_FILTERS.map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={dietary === type}
                onClick={() => setDietary(type)}
                className={`px-3.5 py-2.5 text-xs uppercase tracking-[0.1em] font-medium border transition-colors cursor-pointer ${
                  dietary === type
                    ? 'bg-[#243C2C] text-[#F7F6F1] border-[#243C2C]'
                    : 'bg-[#FFFFFF] text-[#171916] border-[#DDDAD0] hover:border-[#243C2C]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#54584F] mr-1">City:</span>
            {CITIES.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={city === c}
                onClick={() => setCity(c)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                  city === c
                    ? 'bg-[#171916] text-[#F7F6F1] border-[#171916]'
                    : 'bg-transparent text-[#54584F] border-[#DDDAD0] hover:text-[#171916]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#54584F]">Price:</span>
            {PRICE_FILTERS.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={price === p}
                onClick={() => setPrice(p)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                  price === p
                    ? 'bg-[#171916] text-[#F7F6F1] border-[#171916]'
                    : 'bg-transparent text-[#54584F] border-[#DDDAD0] hover:text-[#171916]'
                }`}
              >
                {p}
              </button>
            ))}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs text-[#243C2C] underline ml-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>
      </search>

      {/* Main Split: Results + Schematic Map */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <p className="text-xs uppercase tracking-[0.14em] text-[#54584F] mb-5">
            Showing <strong className="text-[#171916]">{filtered.length}</strong> sample{' '}
            {filtered.length === 1 ? 'location' : 'locations'}
            {city !== 'All' ? ` in ${city}` : ''}
          </p>

          {filtered.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-12 text-center">
              <h2 className="text-3xl font-medium text-[#171916]">No matching places found</h2>
              <p className="text-sm text-[#54584F] mt-2">
                Try relaxing your city, dietary tag, or price filter to explore more demo destinations.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 bg-[#243C2C] text-[#F7F6F1] px-6 py-3 text-xs uppercase tracking-[0.14em] font-medium cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filtered.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <IndiaMapPreview
            restaurants={DEMO_RESTAURANTS}
            selectedCity={city}
            onSelectCity={setCity}
          />
        </aside>
      </div>
    </div>
  );
}
