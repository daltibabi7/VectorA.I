import { Link } from 'react-router-dom';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from '../components/Reveal';
import { RiskDisclosure } from '../components/RiskDisclosure';

export function ProductsPage() {
  return (
    <div className="bg-[#050505]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#C7C9CE]/10 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(237,16,43,0.16)_0%,transparent_58%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-[#ED102B]">Product Showroom</p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
              Automated Trading Systems. <span className="metallic-text">Clear Pricing.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
              Explore both Vector AI automated trading products, their key capabilities, and
              transparent licence options designed to match your trading setup.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PRODUCT ONE: VECTOR AI TRADING ROBOT */}
      <section id="vector-ai-robot" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="glass-panel overflow-hidden rounded-3xl">
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[280px] bg-[#050505] lg:col-span-5">
                <img
                  src={SITE_CONFIG.assets.robot}
                  alt="Vector AI Trading Robot showroom visual"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0E11] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0D0E11]/70" />
                <span className="absolute top-5 left-5 rounded-full border border-[#ED102B]/50 bg-[#ED102B]/20 px-3.5 py-1 font-data text-[10.5px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  Product 01 • Promotional Offer
                </span>
              </div>

              <div className="p-7 sm:p-10 lg:col-span-7">
                <p className="eyebrow text-[#ED102B]">Flagship Automation System</p>
                <h2 className="mt-2 font-heading text-3xl font-semibold text-white">
                  Vector AI Trading Robot
                </h2>

                {/* Pricing Strip */}
                <div className="mt-6 flex flex-wrap items-center gap-6 rounded-2xl border border-[#C7C9CE]/12 bg-[#050505]/70 p-5">
                  <div>
                    <p className="font-data text-[11px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                      Regular Price
                    </p>
                    <p className="mt-1 font-data text-2xl font-medium text-[#A5A5A5] line-through">
                      ${SITE_CONFIG.pricing.vectorRobot.regular}
                    </p>
                  </div>
                  <div className="h-10 w-px bg-[#C7C9CE]/15" />
                  <div>
                    <p className="font-data text-[11px] uppercase tracking-[0.14em] text-[#ED102B]">
                      Promotional Price
                    </p>
                    <p className="mt-1 font-data text-4xl font-bold text-white">
                      ${SITE_CONFIG.pricing.vectorRobot.promotional}
                    </p>
                  </div>
                  <div className="sm:ml-auto">
                    <span className="inline-flex rounded-full border border-[#ED102B]/40 bg-[#ED102B]/12 px-3 py-1 font-data text-xs font-medium text-[#ED102B]">
                      Save ${SITE_CONFIG.pricing.vectorRobot.regular - SITE_CONFIG.pricing.vectorRobot.promotional}
                    </span>
                  </div>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#A5A5A5]">
                  The Vector AI Trading Robot is an automated trading system designed to analyse
                  market conditions, identify trading opportunities and execute trades using
                  programmed strategies.
                </p>

                {/* Smart Profit Protection Model */}
                <div className="mt-6 rounded-2xl border border-[#ED102B]/25 bg-[#ED102B]/[0.06] p-5">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#ED102B]" />
                    <div>
                      <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.06em] text-white">
                        Smart Profit Protection Model
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#C7C9CE]">
                        The system includes programmed mechanisms designed to move eligible trades
                        towards break-even and protect open profits as market conditions change.
                        This mechanism supports disciplined risk management; it does not eliminate
                        market risk.
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="mt-7 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#C7C9CE]">
                  Key Features
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    'Automated market analysis',
                    'Automatic trade execution',
                    'Trade monitoring',
                    'Break-even management',
                    'Profit-locking mechanisms',
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-[#C7C9CE]">
                      <Check className="h-4 w-4 shrink-0 text-[#ED102B]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    to="/contact?service=Vector+AI+Trading+Robot+(%24600+Promotional)"
                    className="btn-primary w-full sm:w-auto"
                  >
                    <span>Enquire About Vector AI</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT TWO: SYNTHETIC INDICES BOT */}
      <section
        id="synthetic-indices-bot"
        className="scroll-mt-24 border-t border-[#C7C9CE]/10 bg-[#0A0B0D] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="glass-panel overflow-hidden rounded-3xl">
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[280px] bg-[#050505] lg:order-2 lg:col-span-5">
                <img
                  src={SITE_CONFIG.assets.syntheticTerminal}
                  alt="Synthetic Indices Bot showroom terminal"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0E11] via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-[#0D0E11]/70" />
                <span className="absolute top-5 right-5 rounded-full border border-[#C7C9CE]/30 bg-[#050505]/80 px-3.5 py-1 font-data text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#C7C9CE] backdrop-blur-md">
                  Product 02 • Deriv Focus
                </span>
              </div>

              <div className="p-7 sm:p-10 lg:order-1 lg:col-span-7">
                <p className="eyebrow text-[#ED102B]">Synthetic Indices Automation</p>
                <h2 className="mt-2 font-heading text-3xl font-semibold text-white">
                  Synthetic Indices Bot
                </h2>

                {/* Clearly distinguished One-Time vs Monthly Pricing */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#C7C9CE]/20 bg-[#050505]/75 p-5">
                    <span className="inline-flex rounded-full bg-white/10 px-2.5 py-0.5 font-data text-[10px] uppercase tracking-[0.14em] text-white">
                      One-Time Licence
                    </span>
                    <p className="mt-3 font-data text-3xl font-bold text-white">
                      ${SITE_CONFIG.pricing.syntheticBot.fullLicence}
                    </p>
                    <p className="mt-1 text-xs text-[#A5A5A5]">
                      Single upfront payment for the full bot licence.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#ED102B]/35 bg-[#ED102B]/[0.06] p-5">
                    <span className="inline-flex rounded-full bg-[#ED102B]/20 px-2.5 py-0.5 font-data text-[10px] uppercase tracking-[0.14em] text-[#ED102B]">
                      Monthly Subscription
                    </span>
                    <p className="mt-3 font-data text-3xl font-bold text-white">
                      ${SITE_CONFIG.pricing.syntheticBot.monthlySubscription}
                      <span className="text-sm font-normal text-[#A5A5A5]"> / month</span>
                    </p>
                    <p className="mt-1 text-xs text-[#A5A5A5]">
                      Flexible recurring monthly access instead of a one-time licence.
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#A5A5A5]">
                  An automated trading system designed primarily for Deriv synthetic indices, with a
                  particular focus on Volatility 75. It can also identify opportunities across other
                  synthetic assets.
                </p>

                <h3 className="mt-7 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#C7C9CE]">
                  Key Features
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    'Automated trading',
                    'Synthetic indices focus',
                    'Volatility 75',
                    'Automated trade execution',
                    'Risk management mechanisms',
                    'Position monitoring',
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-[#C7C9CE]">
                      <Check className="h-4 w-4 shrink-0 text-[#ED102B]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    to="/contact?service=Synthetic+Indices+Bot+%E2%80%94+Full+Licence+(%24400)"
                    className="btn-primary"
                  >
                    <span>Enquire About Full Licence</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact?service=Synthetic+Indices+Bot+%E2%80%94+Monthly+Subscription+(%2450%2Fmo)"
                    className="btn-secondary"
                  >
                    <span>Enquire About Monthly</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <RiskDisclosure className="mt-14" />
        </div>
      </section>
    </div>
  );
}
