import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlanteraLogo } from '../components/PlanteraLogo';
import { useApp } from '../context/AppContext';

const COLOR_TOKENS = [
  { name: 'Editorial Cream', hex: '#F7F6F1', role: 'Primary Background', textDark: true },
  { name: 'Pure Surface', hex: '#FFFFFF', role: 'Cards & Panels', textDark: true },
  { name: 'Obsidian Ink', hex: '#171916', role: 'Primary Text', textDark: false },
  { name: 'Stone Muted', hex: '#777B72', role: 'Secondary Accent Text', textDark: false },
  { name: 'Brand Sage', hex: '#76966D', role: 'Botanical Accent', textDark: false },
  { name: 'Deep Forest', hex: '#243C2C', role: 'Primary Action & Trust', textDark: false },
  { name: 'Petal Pink', hex: '#D27BA9', role: 'Logo Gradient Mid / Highlight', textDark: false },
  { name: 'Warm Coral', hex: '#F18B61', role: 'Logo Gradient Warm / Accent', textDark: true },
];

const PERSONALITY_PILLARS = [
  { title: 'Premium', desc: 'Quiet editorial luxury—never loud, cluttered, or cheap.' },
  { title: 'Modern', desc: 'Architectural typography, generous whitespace, and crisp utility.' },
  { title: 'Trustworthy', desc: 'Calm science-backed sourcing with transparent dietary labels.' },
  { title: 'Compassionate', desc: 'Inviting, warm, and free from judgment or perfectionism.' },
  { title: 'Intelligent', desc: 'Structured guides, clear comparisons, and thoughtful curation.' },
  { title: 'Sustainable', desc: 'Long-term habits rooted in mindful consumption and longevity.' },
];

export function BrandPage() {
  const { notify } = useApp();

  function copyHex(hex: string) {
    navigator.clipboard?.writeText(hex).catch(() => {});
    notify(`Copied ${hex} to clipboard`, 'info');
  }

  return (
    <div className="page-enter">
      {/* 01 HERO — Signature Black Logo Presentation */}
      <section className="bg-[#0B0C0B] text-[#F7F6F1] py-24 sm:py-32 px-4 sm:px-6 lg:px-10 border-b border-[#222520]">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-[#9A9E96] mb-16">
            <span>PLANTERA &bull; Brand Identity System</span>
            <span>Case Study &bull; 2026</span>
          </div>

          <div className="flex flex-col items-center text-center py-8 sm:py-14">
            <PlanteraLogo variant="dark-bg" size="xl" showTagline />
            <p className="mt-10 max-w-2xl text-base sm:text-lg text-[#C4C7C0] leading-relaxed">
              The ultimate destination for plant-based living — uniting dining discovery, conscious
              commerce, and evidence-based nutrition under one unforgettable editorial identity.
            </p>
          </div>

          <div className="mt-14 pt-8 border-t border-[#222520] grid grid-cols-2 md:grid-cols-4 gap-6 text-xs">
            <div>
              <p className="text-[#8E9289] uppercase tracking-[0.16em]">Positioning</p>
              <p className="mt-1 text-[#F7F6F1]">All-in-one vegan lifestyle ecosystem</p>
            </div>
            <div>
              <p className="text-[#8E9289] uppercase tracking-[0.16em]">Tagline</p>
              <p className="mt-1 text-[#F7F6F1]">“Live better. Choose kinder.”</p>
            </div>
            <div>
              <p className="text-[#8E9289] uppercase tracking-[0.16em]">Market Focus</p>
              <p className="mt-1 text-[#F7F6F1]">India-first, global aesthetic</p>
            </div>
            <div>
              <p className="text-[#8E9289] uppercase tracking-[0.16em]">Direction</p>
              <p className="mt-1 text-[#F7F6F1]">Editorial luxury × modern tech</p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 BRAND STORY & POSITIONING */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28 border-b border-[#DDDAD0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
              01 / Strategy
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium mt-2 leading-[1.08]">
              Brand Story &amp; Positioning
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-base sm:text-lg text-[#2A2D28] leading-[1.75]">
            <p>
              Modern plant-based living is fragmented across niche directories, inconsistent
              marketplaces, and overwhelming health blogs. <strong>PLANTERA</strong> reimagines the
              category as a single, calm, internationally styled home—as dependable as a scientific
              journal, as inspiring as a design magazine, and as useful as an everyday companion.
            </p>
            <p className="text-[#54584F] text-base">
              The logo architecture pairs monumental, condensed uppercase typography for lasting
              authority with an expressive overlapping script rendered in a luminous violet → pink →
              coral spectrum—bridging structured botanical trust with joyful human warmth.
            </p>
          </div>
        </div>
      </section>

      {/* 03 LOGO VARIATIONS */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28 border-b border-[#DDDAD0]">
        <div className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
            02 / Mark Architecture
          </p>
          <h2 className="text-4xl sm:text-5xl font-medium mt-2">Logo Variations &amp; Applications</h2>
          <p className="text-sm text-[#54584F] mt-2 max-w-xl">
            Built to scale seamlessly from desktop navbars and mobile icons to packaging boxes,
            social avatars, and editorial print.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[#0B0C0B] p-12 flex flex-col items-center justify-center min-h-[260px] border border-[#222520]">
            <PlanteraLogo variant="dark-bg" size="lg" />
            <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-[#9A9E96]">
              Primary — Dark Ground
            </p>
          </div>

          <div className="bg-[#F7F6F1] p-12 flex flex-col items-center justify-center min-h-[260px] border border-[#DDDAD0]">
            <PlanteraLogo variant="light-bg" size="lg" />
            <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-[#54584F]">
              Primary — Cream Editorial
            </p>
          </div>

          <div className="bg-[#243C2C] p-12 flex flex-col items-center justify-center min-h-[260px]">
            <PlanteraLogo variant="mono-light" size="lg" />
            <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-[#C8D4C5]">
              Monochrome — Forest Stamp
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-12 flex flex-col items-center justify-center min-h-[260px] border border-[#DDDAD0]">
            <PlanteraLogo variant="mono-dark" size="lg" />
            <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-[#54584F]">
              Monochrome — Print / Emboss
            </p>
          </div>

          <div className="bg-[#ECEAE1] p-12 flex flex-col items-center justify-center min-h-[260px] border border-[#DDDAD0]">
            <div className="flex items-center gap-6">
              <PlanteraLogo variant="monogram" size="lg" />
              <PlanteraLogo variant="monogram" size="md" />
              <PlanteraLogo variant="monogram" size="sm" />
            </div>
            <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-[#54584F]">
              Favicon, App &amp; Social Avatar
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-12 flex flex-col items-center justify-center min-h-[260px] border border-[#DDDAD0]">
            <PlanteraLogo variant="badge" size="md" showTagline />
            <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-[#54584F]">
              Packaging Lockup Badge
            </p>
          </div>
        </div>
      </section>

      {/* 04 COLOR PALETTE */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28 border-b border-[#DDDAD0]">
        <div className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
            03 / Color System
          </p>
          <h2 className="text-4xl sm:text-5xl font-medium mt-2">Calm Neutrals, Living Accents</h2>
          <p className="text-sm text-[#54584F] mt-2">
            Click any swatch to copy its HEX code for design handoff.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {COLOR_TOKENS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => copyHex(c.hex)}
              className="text-left group cursor-pointer border border-[#DDDAD0] bg-[#FFFFFF] overflow-hidden hover:border-[#171916] transition-colors"
            >
              <div
                className="h-32 w-full flex items-end p-3.5"
                style={{ backgroundColor: c.hex }}
              >
                <span
                  className={`text-xs font-mono font-medium ${
                    c.textDark ? 'text-[#171916]' : 'text-[#F7F6F1]'
                  }`}
                >
                  {c.hex}
                </span>
              </div>
              <div className="p-4">
                <p className="font-medium text-sm text-[#171916]">{c.name}</p>
                <p className="text-xs text-[#54584F] mt-0.5">{c.role}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Signature Gradient Strip */}
        <div className="mt-8 border border-[#DDDAD0] overflow-hidden bg-[#FFFFFF]">
          <div className="h-24 w-full plantera-gradient-bg" />
          <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#171916]">
              Signature Spectrum Accent (Logo Only)
            </span>
            <span className="font-mono text-[#54584F]">
              #8B5CF6 (0%) → #D27BA9 (52%) → #F18B61 (100%)
            </span>
          </div>
        </div>
      </section>

      {/* 05 TYPOGRAPHY */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28 border-b border-[#DDDAD0]">
        <div className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
            04 / Typography System
          </p>
          <h2 className="text-4xl sm:text-5xl font-medium mt-2">Editorial Pairing &amp; Hierarchy</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-8 sm:p-10 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#54584F]">
              Display &amp; Editorial Headings
            </p>
            <p className="font-serif text-6xl text-[#171916] leading-none">Aa</p>
            <p className="font-serif text-3xl text-[#171916]">Cormorant Garamond</p>
            <p className="text-sm text-[#54584F] leading-relaxed">
              High-contrast classical serif reserved for hero statements, section headings, product
              titles, and long-form nutrition essays.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-8 sm:p-10 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#54584F]">
              UI &amp; Body Copy
            </p>
            <p className="font-sans text-6xl font-medium text-[#171916] leading-none">Aa</p>
            <p className="font-sans text-2xl font-medium text-[#171916]">Plus Jakarta Sans</p>
            <p className="text-sm text-[#54584F] leading-relaxed">
              Clean humanist sans-serif engineered for effortless readability across navigation,
              filters, pricing tables, forms, and scientific citations.
            </p>
          </div>

          <div className="bg-[#0B0C0B] text-[#F7F6F1] p-8 sm:p-10 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A9E96]">
              Logo Primary Wordmark
            </p>
            <p className="font-logo-display text-6xl font-extrabold uppercase tracking-[0.06em] plantera-metallic-text leading-none">
              PLANTERA
            </p>
            <p className="text-sm text-[#B7BAB2]">
              Barlow Condensed ExtraBold — tall, architectural, uppercase authority inspired by
              contemporary photography and luxury branding marks.
            </p>
          </div>

          <div className="bg-[#0B0C0B] text-[#F7F6F1] p-8 sm:p-10 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A9E96]">
              Logo Secondary Script
            </p>
            <p className="font-logo-script text-6xl plantera-gradient-text leading-tight">
              Living
            </p>
            <p className="text-sm text-[#B7BAB2]">
              Satisfy Brush Script — fluid handwritten contrast layered across the baseline of the
              uppercase wordmark with the violet-pink-coral gradient.
            </p>
          </div>
        </div>
      </section>

      {/* 06 BRAND PERSONALITY */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28 border-b border-[#DDDAD0]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
          05 / Voice &amp; Personality
        </p>
        <h2 className="text-4xl sm:text-5xl font-medium mt-2 mb-12">Six Guiding Attributes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PERSONALITY_PILLARS.map((p) => (
            <div key={p.title} className="bg-[#FFFFFF] border border-[#DDDAD0] p-7 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[#243C2C]">
                <Check className="w-4 h-4" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium text-[#171916]">{p.title}</h3>
              </div>
              <p className="text-sm text-[#54584F] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 07 PACKAGING & PRODUCT EXPERIENCE MOCKUPS */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
          06 / In-World Showcase
        </p>
        <h2 className="text-4xl sm:text-5xl font-medium mt-2 mb-12">
          Physical Packaging &amp; Digital Experience
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Packaging Concept Card */}
          <div className="lg:col-span-6 relative aspect-[4/3] bg-[#0B0C0B] overflow-hidden border border-[#222520]">
            <img
              src="/images/shop-protein.jpg"
              alt="Matte sage minimalist canister concept for PLANTERA packaging"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0B]/80 via-transparent to-transparent flex flex-col justify-between p-8">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#F7F6F1]/80 bg-[#0B0C0B]/60 px-3 py-1 self-start">
                Packaging Mockup
              </span>
              <div className="flex items-end justify-between gap-4">
                <PlanteraLogo variant="dark-bg" size="sm" />
                <p className="text-xs text-[#E0E3DC] max-w-[200px] text-right">
                  Refillable matte vessels &amp; unbleached cotton paper labels.
                </p>
              </div>
            </div>
          </div>

          {/* Browser / Website Mockup Card */}
          <div className="lg:col-span-6 bg-[#ECEAE1] border border-[#DDDAD0] p-6 sm:p-8 flex flex-col justify-center">
            <div className="bg-[#FFFFFF] border border-[#CCC8BC] shadow-xl overflow-hidden">
              <div className="h-7 bg-[#F2EFE8] border-b border-[#DDDAD0] px-3 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D27BA9]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F18B61]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#76966D]" />
                <span className="ml-3 text-[10px] text-[#54584F] font-mono">plantera.living</span>
              </div>
              <img
                src="/images/hero-editorial.jpg"
                alt="PLANTERA homepage editorial hero mockup"
                className="w-full aspect-[16/9] object-cover"
              />
              <div className="p-4 flex items-center justify-between gap-3">
                <PlanteraLogo variant="light-bg" size="xs" />
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#54584F]">
                  Discover • Shop • Learn
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-[#243C2C] text-[#F7F6F1] p-10 sm:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl sm:text-4xl font-medium">Ready to walk through the live demo?</h3>
            <p className="text-sm text-[#D7DDD4] mt-2">
              Explore the interactive homepage, dining finder, marketplace, and scientific journal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#F7F6F1] text-[#171916] hover:bg-[#F18B61] transition-colors px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              View Live Homepage
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
