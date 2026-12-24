import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Cpu,
  Headphones,
  Layers,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { HeroEmblem3D } from '../components/HeroEmblem3D';
import { PartnerCard } from '../components/PartnerCard';
import { Reveal } from '../components/Reveal';
import { AbstractChartVisual } from '../components/Visuals';

const CORE_SOLUTIONS = [
  {
    id: 'automated',
    eyebrow: 'Division 01',
    title: 'Automated Trading',
    image: SITE_CONFIG.assets.robot,
    alt: 'Futuristic obsidian and titanium Vector AI automated trading robot beside financial displays',
    description:
      'Automated trading systems designed to analyse market conditions, identify trading opportunities and execute trades using programmed strategies.',
    cta: 'Explore Automation',
    to: '/solutions#automated-trading',
  },
  {
    id: 'prop-firm',
    eyebrow: 'Division 02',
    title: 'Prop Firm Solutions',
    image: SITE_CONFIG.assets.trophy,
    alt: 'Sculpted metallic silver and obsidian prop firm trophy on a tiered black architectural pedestal',
    description:
      'Challenge passing support, instant funding opportunities and funded account management for traders seeking access to proprietary trading opportunities.',
    cta: 'Explore Funding',
    to: '/prop-firm',
  },
  {
    id: 'account-management',
    eyebrow: 'Division 03',
    title: 'Account Management',
    image: SITE_CONFIG.assets.controlRoom,
    alt: 'Executive institutional trading control room with curved dark glass displays',
    description:
      'Structured trading and account management services for individuals who prefer professional assistance with their trading activities.',
    cta: 'Explore Management',
    to: '/account-management',
  },
];

const WHY_VECTOR = [
  {
    icon: Clock,
    title: 'Trading Automation Experience',
    description: 'Over seven years of experience in trading automation.',
  },
  {
    icon: Cpu,
    title: 'Intelligent Technology',
    description: 'Automated systems designed around programmed trading strategies.',
  },
  {
    icon: Layers,
    title: 'Multiple Solutions',
    description: 'Automation, funding and account management within one ecosystem.',
  },
  {
    icon: Headphones,
    title: 'Professional Support',
    description: 'Assistance and guidance throughout the customer onboarding process.',
  },
];

const STAGES = [
  {
    step: '01',
    title: 'Discover',
    desc: 'Explore our trading systems, funding solutions, and management services.',
  },
  {
    step: '02',
    title: 'Connect',
    desc: 'Speak with our team to review options and match your requirements.',
  },
  {
    step: '03',
    title: 'Activate',
    desc: 'Complete registration, payment, and structured onboarding setup.',
  },
  {
    step: '04',
    title: 'Grow',
    desc: 'Access your chosen solution with support aligned to your package.',
  },
];

export function HomePage() {
  return (
    <div className="bg-[#050505]">
      {/* SECTION A: HERO */}
      <section className="relative overflow-hidden border-b border-[#C7C9CE]/10">
        {/* Architectural Obsidian Backdrop (CSS/SVG precision lighting) */}
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-65" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_44%,rgba(237,16,43,0.16)_0%,rgba(17,18,20,0.4)_42%,rgba(5,5,5,0.98)_76%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ED102B]/55 to-transparent" />

        {/* Subtle Architectural Curved Rim Lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-120 620 Q360 440 720 610 T1560 540"
            fill="none"
            stroke="rgba(199,201,206,0.22)"
            strokeWidth="1"
          />
          <path
            d="M-100 660 Q420 510 820 650 T1560 595"
            fill="none"
            stroke="rgba(237,16,43,0.35)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-14 pb-20 sm:px-8 sm:pt-18 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-20 lg:pb-24">
          {/* Copy Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-6 flex flex-wrap items-center gap-4"
            >
              <img
                src={SITE_CONFIG.assets.fullLogo}
                alt="VECTOR AI"
                className="logo-blend h-12 w-auto object-contain sm:h-14"
              />
              <span className="hidden h-5 w-px bg-[#C7C9CE]/25 sm:inline-block" />
              <span className="font-data text-xs font-medium uppercase tracking-[0.22em] text-[#ED102B]">
                {SITE_CONFIG.slogan}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-heading text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.95rem]"
            >
              <span className="block">Trading Technology.</span>
              <span className="metallic-text mt-1 block">Smarter Opportunities.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#A5A5A5] sm:text-[1.05rem]"
            >
              From intelligent automated trading systems to funded trading solutions and
              professional account management, Vector AI brings multiple trading solutions together in
              one ecosystem.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link to="/solutions" className="btn-primary">
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-secondary">
                <span>Speak With Our Team</span>
              </Link>
            </motion.div>

            {/* Credibility Strip (factual, zero fake statistics) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-[#C7C9CE]/12 pt-7"
            >
              <div>
                <p className="font-data text-lg font-semibold text-white sm:text-xl">7+ Years</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#A5A5A5]">
                  Automation Experience
                </p>
              </div>
              <div>
                <p className="font-data text-lg font-semibold text-white sm:text-xl">3 Divisions</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#A5A5A5]">
                  Unified Ecosystem
                </p>
              </div>
              <div>
                <p className="font-data text-lg font-semibold text-white sm:text-xl">3 Partners</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#A5A5A5]">
                  Official Network
                </p>
              </div>
            </motion.div>
          </div>

          {/* 3D Emblem Column */}
          <div className="relative lg:col-span-6">
            <HeroEmblem3D />

            {/* Subtle floating architectural label chips (no fake prices or ROIs) */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="glass-panel pointer-events-none absolute top-6 left-0 hidden rounded-xl px-4 py-2.5 sm:block"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ED102B]" />
                <span className="font-data text-[10.5px] uppercase tracking-[0.15em] text-[#C7C9CE]">
                  Automated Execution
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="glass-panel pointer-events-none absolute right-2 bottom-8 hidden rounded-xl px-4 py-2.5 sm:block"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="font-data text-[10.5px] uppercase tracking-[0.15em] text-[#C7C9CE]">
                  Smart Profit Protection
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION B: INTRODUCTION */}
      <section className="relative py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-[#ED102B]">The Ecosystem</p>
              <h2 className="mt-3 font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                A Complete Trading Solutions Ecosystem.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A5A5A5]">
                Vector AI provides technology-driven trading solutions designed to support different
                trading needs. Our services cover automated trading, prop firm solutions and account
                management, bringing technology, trading strategies and professional support
                together.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium uppercase tracking-[0.16em] text-[#C7C9CE]">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ED102B]" />
                  Automated Trading
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ED102B]" />
                  Prop Firm Solutions
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ED102B]" />
                  Account Management
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <AbstractChartVisual />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="silver-hairline mx-auto h-px max-w-7xl" />

      {/* SECTION C: THREE CORE SOLUTIONS */}
      <section className="relative py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-[#ED102B]">Core Business Divisions</p>
            <h2 className="mt-3 font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-4xl">
              Three Pillars. One Integrated Platform.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {CORE_SOLUTIONS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08} className="h-full">
                <article className="glass-panel glass-panel-hover group flex h-full flex-col overflow-hidden rounded-3xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0B0D]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0E11] via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full border border-[#C7C9CE]/20 bg-[#050505]/75 px-3 py-1 font-data text-[10.5px] uppercase tracking-[0.16em] text-[#C7C9CE] backdrop-blur-md">
                      {item.eyebrow}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-heading text-xl font-semibold tracking-[-0.01em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A5A5A5]">
                      {item.description}
                    </p>
                    <Link
                      to={item.to}
                      className="mt-6 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors group-hover:text-[#ED102B]"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D: FEATURED PRODUCTS */}
      <section className="relative border-y border-[#C7C9CE]/10 bg-[#0A0B0D] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-[#ED102B]">Featured Products</p>
              <h2 className="mt-3 font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                Automation That Works Around Your Trading Goals.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#C7C9CE] transition-colors hover:text-white"
            >
              <span>View Product Showroom</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Product 1: Vector AI Trading Robot */}
            <Reveal className="h-full">
              <article className="glass-panel glass-panel-hover flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#050505]">
                  <img
                    src={SITE_CONFIG.assets.robot}
                    alt="Vector AI Trading Robot"
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111214] via-[#111214]/20 to-transparent" />
                  <span className="absolute top-4 right-4 rounded-full border border-[#ED102B]/50 bg-[#ED102B]/18 px-3.5 py-1 font-data text-[10.5px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    Promotional Offer
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-heading text-2xl font-semibold text-white">
                      Vector AI Trading Robot
                    </h3>
                    <div className="text-right">
                      <span className="font-data text-xs text-[#A5A5A5] line-through">
                        Regular ${SITE_CONFIG.pricing.vectorRobot.regular}
                      </span>
                      <p className="font-data text-3xl font-bold text-white">
                        ${SITE_CONFIG.pricing.vectorRobot.promotional}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5]">
                    An automated trading solution designed to analyse financial markets, execute
                    trades and manage positions using programmed trading strategies.
                  </p>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {[
                      'Automated market analysis',
                      'Automatic trade execution',
                      'Smart Profit Protection Model',
                      'Break-even management',
                      'Profit-locking mechanisms',
                    ].map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-[#C7C9CE]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ED102B]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-2">
                    <Link to="/products#vector-ai-robot" className="btn-primary w-full sm:w-auto">
                      <span>Discover Vector AI</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Product 2: Synthetic Indices Bot */}
            <Reveal delay={0.1} className="h-full">
              <article className="glass-panel glass-panel-hover flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#050505]">
                  <img
                    src={SITE_CONFIG.assets.syntheticTerminal}
                    alt="Synthetic Indices Bot hardware terminal"
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111214] via-[#111214]/20 to-transparent" />
                  <span className="absolute top-4 right-4 rounded-full border border-[#C7C9CE]/25 bg-[#050505]/80 px-3.5 py-1 font-data text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#C7C9CE] backdrop-blur-md">
                    Deriv Synthetic Focus
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-heading text-2xl font-semibold text-white">
                      Synthetic Indices Bot
                    </h3>
                    <div className="flex items-baseline gap-4">
                      <div className="text-right">
                        <span className="block font-data text-[10.5px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                          Full Licence
                        </span>
                        <span className="font-data text-2xl font-bold text-white">
                          ${SITE_CONFIG.pricing.syntheticBot.fullLicence}
                        </span>
                      </div>
                      <span className="h-7 w-px bg-[#C7C9CE]/18" />
                      <div className="text-right">
                        <span className="block font-data text-[10.5px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                          Monthly
                        </span>
                        <span className="font-data text-2xl font-bold text-[#C7C9CE]">
                          ${SITE_CONFIG.pricing.syntheticBot.monthlySubscription}
                          <span className="text-xs font-normal text-[#A5A5A5]">/mo</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5]">
                    An automated trading system designed primarily for synthetic indices on Deriv,
                    with a particular focus on Volatility 75.
                  </p>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {[
                      'Automated trading',
                      'Volatility 75 focus',
                      'Other synthetic asset opportunities',
                      'Automated trade management',
                      'Risk management mechanisms',
                    ].map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-[#C7C9CE]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ED102B]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-2">
                    <Link
                      to="/products#synthetic-indices-bot"
                      className="btn-secondary w-full sm:w-auto"
                    >
                      <span>Discover Synthetic Bot</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION E: WHY VECTOR AI? */}
      <section className="relative py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-[#ED102B]">Why Vector AI</p>
            <h2 className="mt-3 font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-4xl">
              Built Around Technology. Driven by Strategy.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_VECTOR.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.07}>
                  <div className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ED102B]/35 bg-[#ED102B]/10">
                      <Icon className="h-5 w-5 text-[#ED102B]" />
                    </div>
                    <h3 className="mt-6 font-heading text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="silver-hairline mx-auto h-px max-w-7xl" />

      {/* SECTION F: HOW IT WORKS */}
      <section className="relative py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-[#ED102B]">How It Works</p>
              <h2 className="mt-3 font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                Discover → Connect → Activate → Grow.
              </h2>
            </div>
            <Link
              to="/how-it-works"
              className="inline-flex shrink-0 items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#C7C9CE] transition-colors hover:text-white"
            >
              <span>Full Onboarding Guide</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute top-11 right-12 left-12 hidden h-px bg-gradient-to-r from-[#ED102B]/20 via-[#C7C9CE]/30 to-[#ED102B]/20 lg:block" />
            {STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.08}>
                <div className="glass-panel relative flex h-full flex-col rounded-2xl p-6 sm:p-7">
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#ED102B]/45 bg-[#111214] font-data text-xs font-semibold text-white">
                    {stage.step}
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-semibold uppercase tracking-[0.06em] text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">{stage.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION G: OFFICIAL PARTNERS */}
      <section className="relative border-y border-[#C7C9CE]/10 bg-[#0A0B0D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="text-center">
            <p className="eyebrow text-[#ED102B]">Ecosystem Network</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
              Our Official Partners.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {SITE_CONFIG.partners.map((partner, idx) => (
              <Reveal key={partner.id} delay={idx * 0.08}>
                <PartnerCard partner={partner} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H: FINAL CTA */}
      <section className="relative overflow-hidden py-24 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(237,16,43,0.18)_0%,rgba(5,5,5,0)_62%)]" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="eyebrow text-[#ED102B]">{SITE_CONFIG.slogan}</p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
              Your Next Trading Move Starts Here.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A5A5A5]">
              Explore our trading solutions and discover the opportunities available through Vector
              AI.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                <span>Get Started</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/products" className="btn-secondary">
                <span>Explore Products</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
