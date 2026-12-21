import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CityName, Restaurant } from '../types';

interface IndiaMapPreviewProps {
  restaurants: Restaurant[];
  selectedCity: CityName | 'All';
  onSelectCity: (city: CityName | 'All') => void;
  activeId?: string;
}

const CITY_LABELS: { name: CityName; x: number; y: number; align: 'start' | 'end' }[] = [
  { name: 'Delhi', x: 48, y: 27, align: 'start' },
  { name: 'Jaipur', x: 31, y: 36, align: 'end' },
  { name: 'Mumbai', x: 24, y: 59, align: 'end' },
  { name: 'Goa', x: 25, y: 71, align: 'end' },
  { name: 'Bengaluru', x: 49, y: 78, align: 'start' },
];

export function IndiaMapPreview({
  restaurants,
  selectedCity,
  onSelectCity,
  activeId,
}: IndiaMapPreviewProps) {
  return (
    <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-5 flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#243C2C] font-semibold">
            Schematic Map Preview
          </p>
          <p className="text-xs text-[#54584F] mt-0.5">
            Demo pins across 5 Indian cities (no live GPS/map API)
          </p>
        </div>
        {selectedCity !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCity('All')}
            className="text-xs text-[#243C2C] underline cursor-pointer shrink-0"
          >
            Show all
          </button>
        )}
      </div>

      <div className="relative bg-[#F7F6F1] border border-[#ECEAE1] aspect-[4/4.3] overflow-hidden">
        {/* Stylized geographic grid lines */}
        <svg viewBox="0 0 100 108" className="w-full h-full" role="img" aria-label="Schematic preview map of India showing sample PLANTERA vegan dining pins">
          <defs>
            <pattern id="map-grid" width="12" height="12" patternUnits="userSpaceOnUse">
              <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#DDDAD0" strokeWidth="0.35" opacity="0.7" />
            </pattern>
          </defs>
          <rect width="100" height="108" fill="url(#map-grid)" />

          {/* Simplified India silhouette */}
          <path
            d="M 42 8 L 54 11 L 58 20 L 66 26 L 82 29 L 87 35 L 77 41 L 68 45 L 62 56 L 54 68 L 49 82 L 43 96 L 37 92 L 32 76 L 26 62 L 21 51 L 17 44 L 22 37 L 28 29 L 36 18 Z"
            fill="#E9EFE7"
            stroke="#76966D"
            strokeWidth="0.8"
          />

          {/* Subtle connecting arc between hub cities */}
          <path
            d="M 44 27 Q 38 31 36 35 T 29 59 Q 29 66 30 70 T 44 77"
            fill="none"
            stroke="#243C2C"
            strokeWidth="0.45"
            strokeDasharray="1.8 1.8"
            opacity="0.45"
          />

          {/* City labels */}
          {CITY_LABELS.map((c) => (
            <text
              key={c.name}
              x={c.x}
              y={c.y + 1.2}
              textAnchor={c.align}
              fontSize="3.8"
              fontWeight={selectedCity === c.name ? '700' : '500'}
              fill={selectedCity === c.name ? '#171916' : '#54584F'}
              className="cursor-pointer select-none"
              onClick={() => onSelectCity(selectedCity === c.name ? 'All' : c.name)}
            >
              {c.name}
            </text>
          ))}

          {/* Restaurant Pins */}
          {restaurants.map((rest) => {
            const isActive = rest.id === activeId || rest.city === selectedCity;
            const pinColor =
              rest.dietaryType === '100% Vegan'
                ? '#243C2C'
                : rest.dietaryType === 'Vegetarian'
                ? '#76966D'
                : '#F18B61';
            return (
              <g
                key={rest.id}
                className="cursor-pointer"
                onClick={() => onSelectCity(rest.city)}
              >
                {isActive && (
                  <circle
                    cx={rest.coordinates.x}
                    cy={rest.coordinates.y}
                    r="4.2"
                    fill={pinColor}
                    opacity="0.22"
                  />
                )}
                <circle
                  cx={rest.coordinates.x}
                  cy={rest.coordinates.y}
                  r={isActive ? '2.4' : '1.9'}
                  fill={pinColor}
                  stroke="#FFFFFF"
                  strokeWidth="0.65"
                />
              </g>
            );
          })}
        </svg>

        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 bg-[#FFFFFF]/92 backdrop-blur-sm border border-[#DDDAD0] px-2.5 py-1.5 text-[10px] text-[#54584F]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#243C2C]" aria-hidden="true" />
            100% Vegan
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#76966D]" aria-hidden="true" />
            Vegetarian
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#F18B61]" aria-hidden="true" />
            Vegan Options
          </span>
        </div>
      </div>

      {/* Quick jump list for screen reader & keyboard clarity */}
      <ul className="mt-4 space-y-1.5 max-h-48 overflow-y-auto pr-1">
        {restaurants.slice(0, 5).map((r) => (
          <li key={r.id}>
            <Link
              to={`/discover/${r.slug}`}
              className="flex items-center justify-between text-xs py-1.5 px-2 hover:bg-[#F7F6F1] transition-colors border-b border-[#ECEAE1] last:border-b-0"
            >
              <span className="inline-flex items-center gap-1.5 text-[#171916] font-medium truncate">
                <MapPin className="w-3.5 h-3.5 text-[#243C2C] shrink-0" aria-hidden="true" />
                <span className="truncate">{r.name}</span>
              </span>
              <span className="text-[#54584F] shrink-0 ml-2">{r.city}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
