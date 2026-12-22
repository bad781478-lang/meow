import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Database,
  Globe2,
  HeartHandshake,
  Leaf,
  Library,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlanteraLogo } from '../components/PlanteraLogo';
import { useApp } from '../context/AppContext';

const ECOSYSTEM_PILLARS = [
  {
    num: '01',
    title: 'Web directory',
    body: 'Find ethical brands, services and organisations.',
    icon: Compass,
    to: '/discover',
    cta: 'Browse directory',
  },
  {
    num: '02',
    title: 'Curated marketplace',
    body: 'Shop plant-based, cruelty-free products.',
    icon: ShoppingBag,
    to: '/shop',
    cta: 'Explore shop',
  },
  {
    num: '03',
    title: 'Organised dataset',
    body: 'Compare options using consistent information.',
    icon: Database,
    to: '#evaluation-criteria',
    cta: 'See criteria',
  },
  {
    num: '04',
    title: 'Open encyclopedia',
    body: 'Understand ingredients, materials, issues and alternatives.',
    icon: BookOpen,
    to: '/nutrition',
    cta: 'Read guides',
  },
  {
    num: '05',
    title: 'Knowledge archive',
    body: 'Explore research and resources in one place.',
    icon: Library,
    to: '/nutrition',
    cta: 'Open archive',
  },
];

const EVALUATION_CRITERIA = [
  {
    num: '01',
    title: 'Plant-based',
    body: 'No animal-derived ingredients or materials.',
    icon: Leaf,
  },
  {
    num: '02',
    title: 'Cruelty-free',
    body: 'No animal testing.',
    icon: HeartHandshake,
  },
  {
    num: '03',
    title: 'People',
    body: 'Attention to exploitation, discrimination and fair treatment.',
    icon: Users,
  },
  {
    num: '04',
    title: 'Planet',
    body: 'Environmental impact across the supply chain.',
    icon: Globe2,
  },
  {
    num: '05',
    title: 'Evidence',
    body: 'Claims checked against documents and research.',
    icon: Scale,
  },
];

const CORE_VALUES = [
  {
    num: '01',
    title: 'Strength',
    body: 'The courage to hold a clear position.',
  },
  {
    num: '02',
    title: 'Commitment',
    body: 'When we make a promise, we work to keep it.',
  },
  {
    num: '03',
    title: 'Trust',
    body: 'Information you can check and depend on.',
  },
  {
    num: '04',
    title: 'Loyalty',
    body: 'A long-term bond with our community and the lives we serve.',
  },
  {
    num: '05',
    title: 'Discipline',
    body: 'Serious, careful and focused decisions.',
  },
  {
    num: '06',
    title: 'Honor',
    body: 'Principles and integrity before convenience.',
  },
  {
    num: '07',
    title: 'Defiance',
    body: 'We do not bend under commercial or social pressure.',
  },
  {
    num: '08',
    title: 'Permanence',
    body: 'We are building something meant to last.',
  },
];

const AUDIENCE_GROUPS = [
  'Vegans',
  'Sustainability-minded consumers',
  'Ethical creators',
  'People in transition',
  'Healthier, conscious lifestyle explorers',
  'Truth-seekers worldwide',
];

export function AboutPage() {
  const { notify } = useApp();
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(() => {
    try {
      return Boolean(localStorage.getItem('arsk_launch_list_email'));
    } catch {
      return false;
    }
  });

  function handleJoinLaunch(e: FormEvent) {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    try {
      localStorage.setItem('arsk_launch_list_email', cleaned);
    } catch {
      // Ignore restricted storage environments
    }
    setJoined(true);
    setEmail('');
    notify('Added to the launch list locally (demo — no email sent)');
  }

  return (
    <div className="page-enter">
      {/* 01 HERO — Editorial Manifesto */}
      <section className="relative bg-[#171916] text-[#F7F6F1] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/discover-delhi.jpg"
            alt="Warm sunlit minimalist dining room representing ARSK Essentials conscious living"
            className="w-full h-full object-cover object-center opacity-55"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(14,17,13,0.92) 0%, rgba(14,17,13,0.72) 52%, rgba(14,17,13,0.34) 100%)',
            }}
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-24 sm:py-32 lg:py-36">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E4E6E0] border border-[#F7F6F1]/25 bg-[#171916]/50 backdrop-blur-xs px-3.5 py-1.5 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F18B61]" aria-hidden="true" />
              About ARSK Essentials &bull; Pre-Launch Edition
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-medium leading-[1.03] tracking-[-0.015em] text-[#FFFFFF]">
              For All Life.
              <br />
              <span className="italic text-[#E9ECE5]">In All Aspects.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#E2E4DD] max-w-2xl leading-relaxed">
              ARSK Essentials is an ethical, comprehensive ecosystem and all-in-one global hybrid
              platform, built to reduce the tiring research you do before buying products, goods or
              services.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#launch-list"
                className="inline-flex items-center gap-2.5 bg-[#F7F6F1] text-[#171916] hover:bg-[#F18B61] transition-colors px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Join the Launch List
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#evaluation-criteria"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F6F1] border-b border-[#F7F6F1]/60 pb-1 hover:text-[#F18B61] hover:border-[#F18B61] transition-colors"
              >
                Read Our Evaluation Criteria
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Anchor Strip */}
        <div className="relative border-t border-[#F7F6F1]/15 bg-[#0B0C0B]/70 backdrop-blur-xs">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-[#D7DAD3]">
            <span>All Rights for Sentient Kin</span>
            <span className="hidden sm:inline opacity-40">/</span>
            <span>100% Plant-Based &amp; Cruelty-Free</span>
            <span className="hidden sm:inline opacity-40">/</span>
            <span>50%–100% Net Profits Pledge</span>
            <span className="hidden sm:inline opacity-40">/</span>
            <span className="text-[#F18B61]">Launching July 7, 2027</span>
          </div>
        </div>
      </section>

      {/* 02 OVERVIEW & WHO IT'S FOR */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
              01 — Our Purpose
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium leading-[1.08] text-[#171916]">
              A single destination built for clarity, conscience and trust.
            </h2>
            <p className="text-base text-[#2A2D28] leading-[1.78]">
              You shouldn’t need hours of research to buy something that matches your values. ARSK
              Essentials brings together an inclusive web directory, curated marketplace, organised
              dataset, open encyclopedia and global knowledge archive, guided by our True-Metric
              Evaluation Criteria.
            </p>
            <p className="text-base text-[#54584F] leading-[1.78]">
              It is a single destination for solutions, ideas, alternatives and substitutes, brought
              together, carefully reviewed and cross-checked. Our aim is to be a place you can
              trust, wherever you are.
            </p>

            <div className="pt-4 border-t border-[#DDDAD0]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#54584F] font-semibold mb-4">
                Built for people everywhere
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {AUDIENCE_GROUPS.map((group) => (
                  <li
                    key={group}
                    className="flex items-center gap-2.5 text-sm text-[#171916]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#76966D] shrink-0" aria-hidden="true" />
                    <span>{group}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="lg:col-span-6 space-y-3">
            <div className="aspect-[4/3] overflow-hidden bg-[#ECEAE1] border border-[#DDDAD0]">
              <img
                src="/images/discover-jaipur.jpg"
                alt="Sunlit sandstone courtyard representing calm, transparent living"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="text-xs text-[#54584F] flex items-center justify-between">
              <span>Conscious spaces, verified everyday essentials &amp; open research.</span>
              <span className="uppercase tracking-[0.14em] text-[10px] text-[#777B72]">Global Hybrid Platform</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 03 ONE PLATFORM, FIVE WAYS */}
      <section className="bg-[#FFFFFF] border-y border-[#DDDAD0] py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
                  02 — The Ecosystem
                </p>
                <h2 className="text-4xl sm:text-5xl font-medium leading-[1.08] mt-2">
                  One Platform, Five Ways to Help You
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#54584F] leading-relaxed">
                  Products, services, alternatives and reliable information brought together so you
                  can choose with confidence.
                </p>
              </div>
              <div className="aspect-[3/4] overflow-hidden bg-[#F2EFE8] border border-[#DDDAD0] hidden lg:block">
                <img
                  src="/images/shop-groceries.jpg"
                  alt="Glass pantry jars filled with organized plant-based staples"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#DDDAD0] border-t border-b border-[#DDDAD0]">
              {ECOSYSTEM_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isHash = pillar.to.startsWith('#');
                return (
                  <div
                    key={pillar.num}
                    className="py-7 sm:py-8 flex flex-col sm:flex-row sm:items-center gap-5 group"
                  >
                    <div className="flex items-center gap-4 shrink-0 sm:w-24">
                      <span className="font-serif text-2xl italic text-[#76966D]">{pillar.num}</span>
                      <span className="w-10 h-10 flex items-center justify-center border border-[#DDDAD0] bg-[#F7F6F1] text-[#243C2C]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-2xl sm:text-3xl font-medium text-[#171916]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#54584F] mt-1 leading-relaxed">
                        {pillar.body}
                      </p>
                    </div>

                    {isHash ? (
                      <a
                        href={pillar.to}
                        className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] font-semibold text-[#243C2C] hover:underline shrink-0"
                      >
                        {pillar.cta}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        to={pillar.to}
                        className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] font-semibold text-[#243C2C] hover:underline shrink-0"
                      >
                        {pillar.cta}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 04 THE PROBLEM & OUR RESPONSE */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <div className="col-span-12 aspect-[16/10] overflow-hidden bg-[#ECEAE1] border border-[#DDDAD0]">
              <img
                src="/images/nutrition-editorial.jpg"
                alt="Botanical specimens laid out neatly like an evidence-based archive"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-6 aspect-[4/3] overflow-hidden bg-[#ECEAE1] border border-[#DDDAD0]">
              <img
                src="/images/shop-oatmilk.jpg"
                alt="Minimalist unlabelled glass bottle of plant milk on travertine"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-6 aspect-[4/3] overflow-hidden bg-[#ECEAE1] border border-[#DDDAD0]">
              <img
                src="/images/shop-cheese.jpg"
                alt="Artisan cultured cashew cheese wheel with fresh figs"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
              03 — Why We Exist
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium leading-[1.08]">
              Looking past packaging, labels and illusions.
            </h2>
            <p className="text-base text-[#2A2D28] leading-[1.78]">
              Labels say “natural,” “green” or “kind,” yet often explain very little. Modern supply
              chains carry serious gaps: hidden exploitation, greenwashing, mislabeling, misleading
              claims, false promises and blind overconsumption.
            </p>
            <p className="text-base text-[#54584F] leading-[1.78]">
              We examine the contradictions, selective ethics, myths and pseudoscience in today’s
              commerce and society, where profit and power are too often placed above integrity,
              sentient life and the health of our planet.
            </p>

            <blockquote className="border-l-2 border-[#243C2C] pl-6 py-2 my-6">
              <p className="font-serif text-2xl sm:text-[27px] italic leading-[1.35] text-[#171916]">
                “Our response is practical and uncompromising. We offer humane, evidence-based
                solutions, free from greenwashing, dogma and hidden agendas.”
              </p>
            </blockquote>

            <p className="text-sm sm:text-base text-[#54584F] leading-[1.78]">
              This is our moral responsibility, our firm commitment and the greatest contribution we
              hope to make. We owe it to people and societies, and also to the Earth, its biosphere,
              future generations and all sentient life. This is a pledge we intend to keep.
            </p>
          </div>
        </div>
      </section>

      {/* 05 TRUE-METRIC EVALUATION CRITERIA */}
      <section
        id="evaluation-criteria"
        className="bg-[#ECEAE1]/65 border-y border-[#DDDAD0] py-20 lg:py-28 scroll-mt-20"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#D2CFC4]">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
                04 — True-Metric Evaluation Criteria
              </p>
              <h2 className="text-4xl sm:text-5xl font-medium leading-[1.08] mt-2">
                How We Decide What Belongs
              </h2>
              <p className="mt-4 text-base text-[#54584F] leading-relaxed">
                Our standard for every offering is clear: 100% plant-based, cruelty-free and
                carefully selected for health, ethics and quality. Every listing is checked before
                it joins the platform.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-[#243C2C] bg-[#FFFFFF] border border-[#DDDAD0] px-4 py-2.5 shrink-0 self-start">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>We screen for exploitation, discrimination &amp; bias</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 bg-[#DDDAD0] gap-px mt-10 border border-[#DDDAD0]">
            {EVALUATION_CRITERIA.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-[#FFFFFF] p-7 flex flex-col justify-between min-h-[210px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl italic text-[#76966D]">{item.num}</span>
                    <Icon className="w-5 h-5 text-[#243C2C]" aria-hidden="true" />
                  </div>
                  <div className="mt-8">
                    <h3 className="text-2xl font-medium text-[#171916]">{item.title}</h3>
                    <p className="text-sm text-[#54584F] mt-2 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-[#54584F] max-w-3xl leading-relaxed">
            We rely on evidence and research—checking claims past packaging—so you can choose
            without hesitation, knowing what stands behind your choice respects life, your wellbeing
            and your conscience.
          </p>
        </div>
      </section>

      {/* 06 EIGHT VALUES */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DDDAD0]">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
              05 — What We Stand For
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium leading-[1.08] mt-2">
              Eight Values Shaping Every Decision
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="text-base text-[#54584F] leading-relaxed">
              Our core is radical transparency, systemic justice and deep humanity. Clear conscience
              and logic guide each decision—keeping our promises, staying dependable, standing firm
              under pressure and building something that lasts.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-[#DDDAD0] gap-px border border-[#DDDAD0] mt-10">
          {CORE_VALUES.map((val) => (
            <div
              key={val.num}
              className="bg-[#F7F6F1] hover:bg-[#FFFFFF] transition-colors p-7 sm:p-8 flex flex-col justify-between min-h-[180px]"
            >
              <span className="text-[11px] font-mono tracking-[0.14em] text-[#777B72]">
                {val.num}
              </span>
              <div className="mt-8">
                <h3 className="text-3xl font-medium text-[#171916]">{val.title}</h3>
                <p className="text-sm text-[#54584F] mt-2 leading-relaxed">{val.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 07 PROFIT PLEDGE — Deep Forest Green Statement Band */}
      <section className="bg-[#243C2C] text-[#F7F6F1] py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-7">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8D4C5] font-semibold">
              06 — Your Purchase Gives Back
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium leading-[1.08] text-[#FFFFFF]">
              Honest, measurable change with real impact on Ground Zero.
            </h2>

            <div className="grid grid-cols-2 gap-6 py-6 border-y border-[#F7F6F1]/20 max-w-lg">
              <div>
                <p className="font-serif text-5xl sm:text-6xl font-medium text-[#F18B61] leading-none">
                  50%
                </p>
                <p className="text-xs sm:text-sm text-[#DCE3D9] mt-2 leading-snug">
                  of net profits directed to our humanitarian, ecological &amp; animal welfare
                  initiatives
                </p>
              </div>
              <div>
                <p className="font-serif text-5xl sm:text-6xl font-medium text-[#D27BA9] leading-none">
                  100%
                </p>
                <p className="text-xs sm:text-sm text-[#DCE3D9] mt-2 leading-snug">
                  of net profits allocated on certain dedicated occasions
                </p>
              </div>
            </div>

            <p className="text-base text-[#E3E9E0] leading-relaxed max-w-xl">
              Our goal is simple yet ambitious: to unite conscious consumers, support changemakers
              and help ethical brands grow worldwide—working towards a world free from deception,
              exploitation, unnecessary suffering and environmental collapse.
            </p>

            <p className="text-xs text-[#C1CEBE] leading-relaxed max-w-xl">
              Detailed documentation explaining how net profits are calculated, verified and
              reported will be published alongside our platform opening.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden border border-[#F7F6F1]/20 bg-[#1B2E22]">
              <img
                src="/images/hero-editorial.jpg"
                alt="Abundant shared plant-based table symbolizing compassion and sustainability"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 08 ORIGIN STORY — It Started With One Word: ASK */}
      <section className="bg-[#0B0C0B] text-[#F7F6F1] py-20 lg:py-28 border-t border-[#1E211C]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex flex-col items-center justify-center border border-[#232621] bg-[#101210] py-16 px-8 text-center">
            <PlanteraLogo variant="dark-bg" size="lg" />
            <div className="mt-8 pt-6 border-t border-[#232621] w-full max-w-xs">
              <p className="font-logo-display text-3xl tracking-[0.28em] text-[#FFFFFF]">
                A &middot; R &middot; S &middot; K
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A8ACA3] mt-2">
                All Rights for Sentient Kin
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#D27BA9] font-semibold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              07 — Origin Story
            </p>
            <h2 className="text-4xl sm:text-5xl font-medium leading-[1.08] text-[#FFFFFF]">
              It Started With One Word: <span className="italic plantera-gradient-text">Ask.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#D7DAD3] leading-[1.78]">
              ARSK stands for <strong>All Rights for Sentient Kin</strong>. It all began with one
              word, “ASK”: to question anyone and anything, everywhere. The name is also rooted in
              our founder’s family initials.
            </p>
            <p className="text-base text-[#B2B6AE] leading-[1.78]">
              We exist to share knowledge that helps people think scientifically and see past
              illusions. We hope to deepen empathy, compassion and equality: for our loved ones,
              our companions, the Voiceless, Mother Nature and the interconnectedness of life.
            </p>
            <p className="text-sm text-[#8F938A] pt-2">
              ARSK Essentials unites the essentials of conscious living in one place—and this is
              only the beginning.
            </p>
          </div>
        </div>
      </section>

      {/* 09 PRE-LAUNCH CTA — July 7, 2027 */}
      <section
        id="launch-list"
        className="bg-[#ECEAE1] border-t border-[#DDDAD0] py-20 lg:py-24 scroll-mt-20"
      >
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 text-center space-y-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#243C2C] font-semibold">
            Worldwide Launch &bull; July 7, 2027
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#171916]">
            Be There From Day One.
          </h2>
          <p className="text-base text-[#54584F] max-w-xl mx-auto leading-relaxed">
            Join us before we open on July 7, 2027, and help build a more honest way to choose.
          </p>

          {joined ? (
            <div className="inline-flex items-center gap-2.5 bg-[#FFFFFF] border border-[#243C2C] px-6 py-4 text-sm text-[#243C2C] font-medium">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>You’re on the demo launch list for July 7, 2027.</span>
            </div>
          ) : (
            <form
              onSubmit={handleJoinLaunch}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto pt-2"
            >
              <label htmlFor="about-launch-email" className="visually-hidden">
                Email address for ARSK Essentials launch list
              </label>
              <input
                id="about-launch-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 bg-[#FFFFFF] border border-[#CCC8BC] px-4 py-3.5 text-sm text-[#171916] placeholder:text-[#777B72] outline-none focus:border-[#243C2C]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer shrink-0"
              >
                Join the Launch List
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          )}

          <div className="pt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#54584F]">
            <span>Pre-launch demo form — stored locally only.</span>
            <Link
              to="/contact"
              className="text-[#171916] font-semibold underline underline-offset-4 hover:text-[#243C2C]"
            >
              List Your Ethical Brand
            </Link>
            <Link
              to="/brand"
              className="text-[#171916] font-semibold underline underline-offset-4 hover:text-[#243C2C]"
            >
              Explore Brand Identity
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
