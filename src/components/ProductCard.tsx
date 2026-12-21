import { Heart, Plus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatINR, useApp } from '../context/AppContext';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, isWishlisted, toggleWishlist } = useApp();
  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <article className="editorial-card group flex flex-col bg-[#FFFFFF] border border-[#DDDAD0]/80 hover:border-[#243C2C]/40 transition-colors">
      <div className="relative aspect-[4/5] overflow-hidden editorial-image-wrap bg-[#F2EFE8]">
        <Link to={`/shop/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </Link>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {product.badge && (
            <span className="bg-[#171916] text-[#F7F6F1] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em]">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="bg-[#F18B61] text-[#171916] px-2 py-0.5 text-[10px] font-semibold tracking-wide">
              −{discount}%
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center border transition-colors cursor-pointer ${
            wishlisted
              ? 'bg-[#D27BA9] text-[#FFFFFF] border-[#D27BA9]'
              : 'bg-[#FFFFFF]/90 text-[#171916] border-[#DDDAD0] hover:bg-[#FFFFFF]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => addToCart(product.id, 1)}
          aria-label={`Add ${product.name} to shopping bag`}
          className="absolute bottom-3 left-3 right-3 bg-[#171916]/92 text-[#F7F6F1] hover:bg-[#243C2C] text-xs font-medium uppercase tracking-[0.12em] py-2.5 px-3 flex items-center justify-center gap-1.5 opacity-95 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 transition-opacity cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          Add to Bag
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[#54584F]">
          <span className="truncate">{product.brand}</span>
          <span className="inline-flex items-center gap-1 text-[#171916] shrink-0">
            <Star className="w-3 h-3 fill-[#243C2C] text-[#243C2C]" aria-hidden="true" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="text-xl font-medium text-[#171916] mt-1 leading-snug">
          <Link to={`/shop/${product.slug}`} className="hover:text-[#243C2C] transition-colors">
            {product.name}
          </Link>
        </h3>

        <p className="text-xs text-[#54584F] mt-1">{product.unit}</p>

        <div className="mt-auto pt-3 flex items-baseline gap-2">
          <span className="text-base font-semibold text-[#171916]">{formatINR(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-[#777B72] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
