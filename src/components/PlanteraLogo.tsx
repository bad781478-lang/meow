interface PlanteraLogoProps {
  /** Visual variant matching light, dark, monochrome, or compact icon usages */
  variant?: 'dark-bg' | 'light-bg' | 'mono-dark' | 'mono-light' | 'monogram' | 'badge';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
}

const SIZE_MAP = {
  xs: { img: 'h-11 w-auto', tag: 'text-[9px]', mono: 'w-9 h-9' },
  sm: { img: 'h-14 w-auto', tag: 'text-[10px]', mono: 'w-12 h-12' },
  md: { img: 'h-24 w-auto', tag: 'text-[11px]', mono: 'w-16 h-16' },
  lg: { img: 'h-36 sm:h-40 w-auto', tag: 'text-[12px]', mono: 'w-20 h-20' },
  xl: { img: 'h-48 sm:h-64 md:h-72 w-auto', tag: 'text-[13px]', mono: 'w-28 h-28' },
} as const;

/**
 * Renders the provided brand logo artwork across light, dark, monochrome,
 * square avatar/favicon, and packaging badge contexts.
 */
export function PlanteraLogo({
  variant = 'light-bg',
  size = 'sm',
  showTagline = false,
  className = '',
}: PlanteraLogoProps) {
  const s = SIZE_MAP[size];

  if (variant === 'monogram') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-[#000000] overflow-hidden select-none shrink-0 border border-[#222520] ${s.mono} ${className}`}
      >
        <img
          src="/images/brand-logo-square.png"
          alt="Brand logo"
          className="w-full h-full object-contain"
        />
      </span>
    );
  }

  const src =
    variant === 'dark-bg' || variant === 'badge' || variant === 'mono-light'
      ? '/images/brand-logo-transparent.png'
      : '/images/brand-logo-light.png';

  const imgFilter =
    variant === 'mono-light'
      ? 'brightness-0 invert opacity-95'
      : variant === 'mono-dark'
      ? 'brightness-0 opacity-90'
      : '';

  const inner = (
    <span
      className={`inline-flex flex-col leading-none select-none ${
        variant === 'badge' || size === 'xl' ? 'items-center' : 'items-start'
      }`}
    >
      <img
        src={src}
        alt="ARSK Essentials — PLANTERA"
        className={`${s.img} object-contain ${imgFilter}`}
      />
      {showTagline && (
        <span
          className={`mt-3 tracking-[0.22em] uppercase font-sans font-medium ${s.tag} ${
            variant === 'dark-bg' || variant === 'badge' || variant === 'mono-light'
              ? 'text-[#C8CBC4]'
              : 'text-[#54584F]'
          }`}
        >
          Live better. Choose kinder.
        </span>
      )}
    </span>
  );

  if (variant === 'badge') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-sm bg-[#000000] px-7 py-5 ${className}`}
      >
        {inner}
      </div>
    );
  }

  return <span className={`inline-flex ${className}`}>{inner}</span>;
}
