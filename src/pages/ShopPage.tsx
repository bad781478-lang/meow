import { Info, RotateCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { DEMO_PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import type { ProductCategory } from '../types';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function ShopPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProductCategory>('All');
  const [sort, setSort] = useState<SortOption>('featured');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DEMO_PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [query, category, sort]);

  return (
    <div className="page-enter max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      {/* Header */}
      <div className="border-b border-[#DDDAD0] pb-10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
          02 — Shop
        </p>
        <div className="mt-2 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06]">
              The Plant-Based Marketplace
            </h1>
            <p className="mt-3 text-base text-[#54584F] max-w-xl leading-relaxed">
              Curated dairy-free staples, single-origin cacao, plant protein, botanical skincare,
              refillable home care, and breathable linen—priced in INR.
            </p>
          </div>
          <div className="flex items-start gap-2.5 bg-[#ECEAE1] border border-[#DDDAD0] px-4 py-3 max-w-sm text-xs text-[#54584F] leading-relaxed">
            <Info className="w-4 h-4 text-[#243C2C] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Demo storefront with fictional brands &amp; illustrative INR pricing. No certifications
              are claimed and no real orders are processed.
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <search className="py-6 border-b border-[#DDDAD0] space-y-5">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <label htmlFor="shop-search" className="visually-hidden">
              Search products
            </label>
            <Search
              className="w-4 h-4 text-[#54584F] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search oat milk, cashew cheese, chocolate, linen, serum…"
              className="w-full bg-[#FFFFFF] border border-[#DDDAD0] pl-11 pr-4 py-3 text-sm outline-none focus:border-[#243C2C]"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="shop-sort" className="text-xs uppercase tracking-[0.12em] text-[#54584F]">
              Sort:
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="bg-[#FFFFFF] border border-[#DDDAD0] px-3.5 py-3 text-sm outline-none focus:border-[#243C2C]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#243C2C] text-[#F7F6F1] border-[#243C2C]'
                  : 'bg-[#FFFFFF] text-[#171916] border-[#DDDAD0] hover:border-[#243C2C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </search>

      {/* Product Grid */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-5">
          <p className="text-xs uppercase tracking-[0.14em] text-[#54584F]">
            Showing <strong className="text-[#171916]">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'product' : 'products'}
            {category !== 'All' ? ` in ${category}` : ''}
          </p>
          {(category !== 'All' || query.trim() !== '') && (
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="inline-flex items-center gap-1 text-xs text-[#243C2C] underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-12 text-center">
            <h2 className="text-3xl font-medium">No products match your search</h2>
            <p className="text-sm text-[#54584F] mt-2">
              Explore another category or clear your search term.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="mt-6 bg-[#243C2C] text-[#F7F6F1] px-6 py-3 text-xs uppercase tracking-[0.14em] font-medium cursor-pointer"
            >
              View All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
