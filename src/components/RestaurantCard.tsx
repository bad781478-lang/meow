import { Bookmark, Clock, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { Restaurant } from '../types';

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const { isPlaceSaved, toggleSavedPlace } = useApp();
  const saved = isPlaceSaved(restaurant.id);

  const badgeStyle =
    restaurant.dietaryType === '100% Vegan'
      ? 'bg-[#243C2C] text-[#F7F6F1]'
      : restaurant.dietaryType === 'Vegetarian'
      ? 'bg-[#76966D] text-[#FFFFFF]'
      : 'bg-[#FFFFFF]/95 text-[#171916] border border-[#DDDAD0]';

  return (
    <article className="editorial-card group flex flex-col bg-[#FFFFFF] border border-[#DDDAD0]/80 hover:border-[#243C2C]/40 transition-colors">
      <div className="relative aspect-[4/3] overflow-hidden editorial-image-wrap bg-[#ECEAE1]">
        <Link to={`/discover/${restaurant.slug}`} className="block w-full h-full">
          <img
            src={restaurant.image}
            alt={`${restaurant.name} in ${restaurant.area}, ${restaurant.city}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </Link>
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className={`px-2.5 py-1 text-[11px] font-medium tracking-wide uppercase ${badgeStyle}`}>
            {restaurant.dietaryType}
          </span>
        </div>
        <button
          type="button"
          onClick={() => toggleSavedPlace(restaurant.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${restaurant.name} from saved places` : `Save ${restaurant.name}`}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center border transition-colors cursor-pointer ${
            saved
              ? 'bg-[#243C2C] text-[#F7F6F1] border-[#243C2C]'
              : 'bg-[#FFFFFF]/92 text-[#171916] border-[#DDDAD0] hover:bg-[#FFFFFF]'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#54584F] font-medium">
              {restaurant.city} · {restaurant.area}
            </p>
            <h3 className="text-2xl font-medium text-[#171916] mt-1 leading-tight">
              <Link
                to={`/discover/${restaurant.slug}`}
                className="hover:text-[#243C2C] transition-colors"
              >
                {restaurant.name}
              </Link>
            </h3>
          </div>
          <div className="flex items-center gap-1 text-sm font-medium text-[#171916] shrink-0 pt-0.5">
            <Star className="w-3.5 h-3.5 fill-[#243C2C] text-[#243C2C]" aria-hidden="true" />
            <span>{restaurant.rating.toFixed(1)}</span>
            <span className="text-[#54584F] text-xs font-normal">({restaurant.reviewCount})</span>
          </div>
        </div>

        <p className="text-sm text-[#54584F] mt-2.5 line-clamp-2 leading-relaxed">
          {restaurant.description}
        </p>

        <div className="mt-auto pt-4 border-t border-[#ECEAE1] flex items-center justify-between gap-2 text-xs text-[#54584F]">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Clock className="w-3.5 h-3.5 text-[#76966D] shrink-0" aria-hidden="true" />
            <span className="truncate">{restaurant.openingHours}</span>
          </span>
          <span className="font-semibold text-[#171916] tracking-wider shrink-0">
            {restaurant.priceTier}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {restaurant.cuisines.slice(0, 2).map((cuisine) => (
              <span
                key={cuisine}
                className="text-[11px] text-[#54584F] bg-[#F7F6F1] px-2 py-0.5 border border-[#ECEAE1]"
              >
                {cuisine}
              </span>
            ))}
          </div>
          <Link
            to={`/discover/${restaurant.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#243C2C] hover:underline shrink-0"
          >
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
