import { ArrowRight, BookOpen, Info, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { DEMO_ARTICLES, NUTRITION_TOPICS } from '../data/articles';
import type { NutritionTopic } from '../types';

export function NutritionPage() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<NutritionTopic>('All');

  const featured = DEMO_ARTICLES.find((a) => a.featured) ?? DEMO_ARTICLES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_ARTICLES.filter((a) => {
      if (topic !== 'All' && a.topic !== topic) return false;
      if (q) {
        const hay = `${a.title} ${a.topic} ${a.summary} ${a.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, topic]);

  return (
    <div className="page-enter max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      {/* Editorial Publication Header */}
      <div className="border-b border-[#DDDAD0] pb-10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
          03 — Nutrition &amp; Knowledge Hub
        </p>
        <div className="mt-2 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06]">
              Evidence-Based Plant Nutrition
            </h1>
            <p className="mt-3 text-base text-[#54584F] max-w-xl leading-relaxed">
              Practical, calm reference guides explaining essential nutrients, bioavailability, and
              everyday meal planning—citing established public health bodies.
            </p>
          </div>
          <div className="flex items-start gap-2.5 bg-[#ECEAE1] border border-[#DDDAD0] px-4 py-3 max-w-sm text-xs text-[#54584F] leading-relaxed">
            <Info className="w-4 h-4 text-[#243C2C] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Educational information only.</strong> Content summarizes public health
              guidance and is not individual medical advice. Consult a qualified clinician or
              registered dietitian for personal care.
            </span>
          </div>
        </div>
      </div>

      {/* Featured Guide */}
      <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#DDDAD0] overflow-hidden">
        <div className="lg:col-span-6 aspect-[16/11] lg:aspect-auto bg-[#ECEAE1]">
          <img
            src={featured.image}
            alt={featured.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
          <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#243C2C] font-semibold">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            Featured Guide &bull; {featured.topic}
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium mt-3 leading-[1.12]">
            {featured.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#54584F] leading-relaxed">
            {featured.summary}
          </p>
          <div className="mt-7 flex items-center gap-5">
            <Link
              to={`/nutrition/${featured.slug}`}
              className="inline-flex items-center gap-2 bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Read Full Guide
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <span className="text-xs text-[#54584F]">{featured.readTime}</span>
          </div>
        </div>
      </section>

      {/* Search + Topics */}
      <search className="py-8 border-b border-[#DDDAD0] space-y-5">
        <div className="relative max-w-xl">
          <label htmlFor="nutrition-search" className="visually-hidden">
            Search nutrition topics and guides
          </label>
          <Search
            className="w-4 h-4 text-[#54584F] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="nutrition-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search B12, iron absorption, omega-3, athletes…"
            className="w-full bg-[#FFFFFF] border border-[#DDDAD0] pl-11 pr-4 py-3 text-sm outline-none focus:border-[#243C2C]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {NUTRITION_TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={`px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                topic === t
                  ? 'bg-[#243C2C] text-[#F7F6F1] border-[#243C2C]'
                  : 'bg-[#FFFFFF] text-[#171916] border-[#DDDAD0] hover:border-[#243C2C]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </search>

      {/* Articles Grid */}
      <div className="mt-10">
        <p className="text-xs uppercase tracking-[0.14em] text-[#54584F] mb-5">
          {filtered.length} {filtered.length === 1 ? 'guide' : 'guides'} available
        </p>

        {filtered.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-12 text-center">
            <h2 className="text-3xl font-medium">No articles match your search</h2>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setTopic('All');
              }}
              className="mt-5 bg-[#243C2C] text-[#F7F6F1] px-6 py-3 text-xs uppercase tracking-[0.14em] cursor-pointer"
            >
              Show All Topics
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
