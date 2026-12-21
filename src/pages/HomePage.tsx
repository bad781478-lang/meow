import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { PlanteraLogo } from '../components/PlanteraLogo';
import { ProductCard } from '../components/ProductCard';
import { RestaurantCard } from '../components/RestaurantCard';
import { DEMO_ARTICLES } from '../data/articles';
import { DEMO_PRODUCTS } from '../data/products';
import { DEMO_RESTAURANTS } from '../data/restaurants';

const PILLARS = [
  {
    number: '01',
    label: 'DISCOVER',
    title: 'Find vegan-friendly restaurants, cafés and destinations.',
    description:
      'Navigate curated sample listings across Jaipur, Delhi, Mumbai, Bengaluru and Goa with clear dietary tags, opening hours, and community notes.',
    cta: 'Explore Dining Guide',
    to: '/discover',
    image: '/images/discover-jaipur.jpg',
    alt: 'Sunlit sandstone courtyard vegan café in Jaipur',
  },
  {
    number: '02',
    label: 'SHOP',
    title: 'Explore plant-based products, groceries and essentials.',
    description:
      'A refined marketplace bringing together barista oat milks, cultured cashew cheeses, single-origin cacao, plant protein, personal care, and linen apparel.',
    cta: 'Browse Marketplace',
    to: '/shop',
    image: '/images/shop-cheese.jpg',
    alt: 'Artisan cultured cashew cheese wheel with figs on travertine stone',
  },
  {
    number: '03',
    label: 'LEARN',
    title: 'Understand vegan nutrition through reliable educational resources.',
    description:
      'Clear, balanced reference guides covering B12, protein, iron, calcium, vitamin D, omega-3, and meal planning—with external scientific citations.',
    cta: 'Read Nutrition Hub',
    to: '/nutrition',
    image: '/images/nutrition-editorial.jpg',
    alt: 'Editorial flat-lay of whole plant-based nutrition specimens on cream paper',
  },
];

export function HomePage() {
  const featuredProducts = DEMO_PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const featuredPlaces = [
    DEMO_RESTAURANTS[0],
    DEMO_RESTAURANTS[4],
    DEMO_RESTAURANTS[6],
  ];
  const featuredArticles = DEMO_ARTICLES.slice(0, 3);

  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="relative bg-[#171916] text-[#F7F6F1] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-editorial.jpg"
            alt="Sun-drenched minimalist plant-based dining table with sourdough, figs, hummus, and herb oil"
            className="w-full h-full object-cover object-center opacity-78"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(16,19,15,0.88) 0%, rgba(16,19,15,0.62) 48%, rgba(16,19,15,0.18) 100%)',
            }}
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-24 sm:py-32 lg:py-40">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E4E6E0] border border-[#F7F6F1]/25 bg-[#171916]/45 backdrop-blur-xs px-3.5 py-1.5 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F18B61]" aria-hidden="true" />
              Discover &bull; Shop &bull; Learn &bull; Live Kindly
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-[74px] font-medium leading-[1.03] tracking-[-0.015em] text-[#FFFFFF]">
              Everything You Need for a Kinder Way of Living.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#E2E4DD] max-w-xl leading-relaxed font-normal">
              Discover vegan places, shop conscious products and explore science-backed nutrition — all in one place.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 bg-[#F7F6F1] text-[#171916] hover:bg-[#F18B61] transition-colors px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Explore PLANTERA
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/discover"
                className="inline-flex items-center gap-2.5 border border-[#F7F6F1]/60 bg-[#171916]/35 hover:bg-[#F7F6F1]/15 backdrop-blur-xs text-[#FFFFFF] transition-colors px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Discover Vegan Places
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="relative border-t border-[#F7F6F1]/15 bg-[#0B0C0B]/65 backdrop-blur-xs">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-[#D7DAD3]">
            <span>05 Indian Demo Cities</span>
            <span className="hidden sm:inline opacity-40">/</span>
            <span>14 Curated Essentials</span>
            <span className="hidden sm:inline opacity-40">/</span>
            <span>10 Evidence-Based Guides</span>
            <span className="hidden sm:inline opacity-40">/</span>
            <span>Live better. Choose kinder.</span>
          </div>
        </div>
      </section>

      {/* THREE PILLARS: 01 DISCOVER / 02 SHOP / 03 LEARN */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#DDDAD0]">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
              One Unified Ecosystem
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium mt-2 leading-[1.08]">
              Three pillars built for modern plant-based living.
            </h2>
          </div>
          <p className="text-sm text-[#54584F] max-w-sm leading-relaxed">
            Rather than jumping between disconnected directories, marketplaces, and health blogs,
            PLANTERA brings dining, pantry, and knowledge into one calm editorial home.
          </p>
        </div>

        <div className="divide-y divide-[#DDDAD0]">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.number}
              className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <Link
                  to={pillar.to}
                  className="block aspect-[16/11] overflow-hidden bg-[#ECEAE1] border border-[#DDDAD0] editorial-card"
                >
                  <div className="editorial-image-wrap w-full h-full">
                    <img
                      src={pillar.image}
                      alt={pillar.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </Link>
              </div>

              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'}`}>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-3xl text-[#76966D] italic">{pillar.number}</span>
                  <span className="text-xs uppercase tracking-[0.22em] font-semibold text-[#171916]">
                    — {pillar.label}
                  </span>
                </div>
                <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-medium mt-4 leading-[1.12] text-[#171916]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-base text-[#54584F] leading-relaxed max-w-lg">
                  {pillar.description}
                </p>
                <Link
                  to={pillar.to}
                  className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#171916] border-b border-[#171916] pb-1 hover:text-[#243C2C] hover:border-[#243C2C] transition-colors"
                >
                  {pillar.cta}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED SHOP */}
      <section className="bg-[#ECEAE1]/55 border-y border-[#DDDAD0] py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
                The Marketplace
              </p>
              <h2 className="text-4xl sm:text-5xl font-medium mt-1.5">
                Everyday Plant-Based Edit
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#171916] hover:text-[#243C2C]"
            >
              Shop all 14 essentials
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DISCOVER */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
              City Guides &bull; Sample Listings
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium mt-1.5">
              Notable Tables Across India
            </h2>
          </div>
          <Link
            to="/discover"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#171916] hover:text-[#243C2C]"
          >
            Explore all 5 cities
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPlaces.map((rest) => (
            <RestaurantCard key={rest.id} restaurant={rest} />
          ))}
        </div>
      </section>

      {/* BRAND CASE STUDY CALLOUT */}
      <section className="bg-[#0B0C0B] text-[#F7F6F1] py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#D27BA9] font-semibold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Client Presentation Deck
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium leading-[1.08] text-[#FFFFFF]">
              Crafted as a timeless international lifestyle brand.
            </h2>
            <p className="text-base text-[#B7BAB2] leading-relaxed max-w-lg">
              Explore PLANTERA’s original typographic logo architecture, dual-surface color system,
              editorial serif pairing, clear-space rules, and digital product mockups.
            </p>
            <Link
              to="/brand"
              className="inline-flex items-center gap-2 bg-[#F7F6F1] text-[#171916] hover:bg-[#F18B61] transition-colors px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Open Brand Showcase
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-6 flex items-center justify-center border border-[#242722] bg-[#101210] py-16 px-8">
            <PlanteraLogo variant="dark-bg" size="xl" showTagline />
          </div>
        </div>
      </section>

      {/* NUTRITION DISPATCH */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
              The Journal &bull; Educational Reference
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium mt-1.5">
              Science-Backed Nutrition Guides
            </h2>
          </div>
          <Link
            to="/nutrition"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#171916] hover:text-[#243C2C]"
          >
            Browse all 10 topics
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* COMMUNITY TEASER */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#DDDAD0] overflow-hidden">
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto bg-[#ECEAE1]">
            <img
              src="/images/hero-editorial.jpg"
              alt="Friends sharing colorful vegan grain bowls and herbal tea around a sunlit linen table"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#76966D] font-semibold">
              The Community Table
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium mt-2 leading-[1.1]">
              Real kitchens, honest city picks & everyday habits.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#54584F] leading-relaxed">
              Swap Sunday meal-prep ideas, share restaurant finds from Jaipur to Goa, and connect
              with people approaching plant-based living with curiosity and warmth.
            </p>
            <div className="mt-8">
              <Link
                to="/community"
                className="inline-flex items-center gap-2 bg-[#243C2C] text-[#F7F6F1] hover:bg-[#171916] transition-colors px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Visit Community
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
