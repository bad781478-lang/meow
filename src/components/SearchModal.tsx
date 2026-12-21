import { ArrowUpRight, BookOpen, MapPin, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatINR, useApp } from '../context/AppContext';
import { DEMO_ARTICLES } from '../data/articles';
import { DEMO_PRODUCTS } from '../data/products';
import { DEMO_RESTAURANTS } from '../data/restaurants';

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useApp();
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isSearchOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isSearchOpen && dialog.open) {
      dialog.close();
    }
  }, [isSearchOpen]);

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) {
      return {
        restaurants: DEMO_RESTAURANTS.slice(0, 3),
        products: DEMO_PRODUCTS.slice(0, 3),
        articles: DEMO_ARTICLES.slice(0, 3),
      };
    }
    return {
      restaurants: DEMO_RESTAURANTS.filter((r) =>
        `${r.name} ${r.city} ${r.area} ${r.cuisines.join(' ')} ${r.dietaryType}`
          .toLowerCase()
          .includes(trimmed)
      ).slice(0, 4),
      products: DEMO_PRODUCTS.filter((p) =>
        `${p.name} ${p.brand} ${p.category} ${p.shortDescription}`
          .toLowerCase()
          .includes(trimmed)
      ).slice(0, 4),
      articles: DEMO_ARTICLES.filter((a) =>
        `${a.title} ${a.topic} ${a.summary}`.toLowerCase().includes(trimmed)
      ).slice(0, 4),
    };
  }, [trimmed]);

  const totalMatches =
    results.restaurants.length + results.products.length + results.articles.length;

  return (
    <dialog
      ref={dialogRef}
      id="plantera-search-dialog"
      aria-label="Search PLANTERA"
      onCancel={(e) => {
        e.preventDefault();
        closeSearch();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeSearch();
      }}
      className="fixed inset-x-0 top-10 sm:top-16 mx-auto my-0 w-[calc(100vw-2rem)] max-w-2xl bg-[#FFFFFF] text-[#171916] border border-[#DDDAD0] p-0 shadow-2xl max-h-[82dvh] open:flex open:flex-col"
    >
      <search className="border-b border-[#DDDAD0] px-5 py-4 flex items-center gap-3">
        <Search className="w-5 h-5 text-[#54584F] shrink-0" aria-hidden="true" />
        <label htmlFor="global-search-input" className="visually-hidden">
          Search places, products, and nutrition guides
        </label>
        <input
          id="global-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Jaipur cafés, oat milk, vitamin B12…"
          autoFocus
          className="w-full text-base bg-transparent outline-none placeholder:text-[#777B72]"
        />
        <button
          type="button"
          onClick={closeSearch}
          aria-label="Close search"
          className="w-8 h-8 flex items-center justify-center border border-[#DDDAD0] hover:bg-[#F7F6F1] cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </search>

      <div className="overflow-y-auto p-5 space-y-6 bg-[#F7F6F1]/60">
        {totalMatches === 0 ? (
          <div className="py-10 text-center">
            <p className="font-serif text-2xl text-[#171916]">No matches for “{query}”</p>
            <p className="text-sm text-[#54584F] mt-1">
              Try searching for Jaipur, Mumbai, protein, chocolate, cashew cheese, or B12.
            </p>
          </div>
        ) : (
          <>
            {results.restaurants.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#54584F] font-semibold mb-2.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#76966D]" aria-hidden="true" />
                  {trimmed ? 'Places' : 'Featured Places (Demo)'}
                </p>
                <ul className="space-y-1.5">
                  {results.restaurants.map((r) => (
                    <li key={r.id}>
                      <Link
                        to={`/discover/${r.slug}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between gap-3 p-2.5 bg-[#FFFFFF] border border-[#DDDAD0]/80 hover:border-[#243C2C] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={r.image} alt="" className="w-11 h-11 object-cover shrink-0 bg-[#ECEAE1]" />
                          <div className="min-w-0">
                            <p className="font-serif text-lg leading-tight truncate">{r.name}</p>
                            <p className="text-xs text-[#54584F]">{r.city} · {r.area} · {r.dietaryType}</p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#777B72] shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {results.products.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#54584F] font-semibold mb-2.5 flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#F18B61]" aria-hidden="true" />
                  {trimmed ? 'Marketplace' : 'Popular Essentials'}
                </p>
                <ul className="space-y-1.5">
                  {results.products.map((p) => (
                    <li key={p.id}>
                      <Link
                        to={`/shop/${p.slug}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between gap-3 p-2.5 bg-[#FFFFFF] border border-[#DDDAD0]/80 hover:border-[#243C2C] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={p.image} alt="" className="w-11 h-11 object-cover shrink-0 bg-[#ECEAE1]" />
                          <div className="min-w-0">
                            <p className="font-serif text-lg leading-tight truncate">{p.name}</p>
                            <p className="text-xs text-[#54584F]">{p.brand} · {p.category}</p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#171916] shrink-0">{formatINR(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {results.articles.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#54584F] font-semibold mb-2.5 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#D27BA9]" aria-hidden="true" />
                  {trimmed ? 'Nutrition Guides' : 'Essential Reading'}
                </p>
                <ul className="space-y-1.5">
                  {results.articles.map((a) => (
                    <li key={a.id}>
                      <Link
                        to={`/nutrition/${a.slug}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between gap-3 p-2.5 bg-[#FFFFFF] border border-[#DDDAD0]/80 hover:border-[#243C2C] transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="font-serif text-lg leading-tight truncate">{a.title}</p>
                          <p className="text-xs text-[#54584F]">{a.topic} · {a.readTime}</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#777B72] shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>

      <div className="px-5 py-3 border-t border-[#DDDAD0] bg-[#FFFFFF] text-[11px] text-[#54584F] flex items-center justify-between">
        <span>Press Esc to close</span>
        <span>Searching local demo catalog</span>
      </div>
    </dialog>
  );
}
