import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from '../components/Reveal';
import { AutomationPipelineVisual, ProfitShareGraphic } from '../components/Visuals';
import { RiskDisclosure } from '../components/RiskDisclosure';

export function SolutionsPage() {
  return (
    <div className="bg-[#050505]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#C7C9CE]/10 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(237,16,43,0.15)_0%,transparent_58%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-[#ED102B]">Our Solutions</p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
              Structured Solutions for <span className="metallic-text">Every Trading Path.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
              Different traders have different objectives. Vector AI brings together multiple
              solutions designed to address different aspects of the trading journey.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#automated-trading" className="btn-secondary !py-2.5 !px-5 !text-[11px]">
                Automated Trading
              </a>
              <a href="#prop-firm-solutions" className="btn-secondary !py-2.5 !px-5 !text-[11px]">
                Prop Firm Solutions
              </a>
              <a href="#account-management" className="btn-secondary !py-2.5 !px-5 !text-[11px]">
                Account Management
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* A. AUTOMATED TRADING */}
      <section id="automated-trading" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow text-[#ED102B]">Division A</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                Automated Trading
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A5A5A5]">
                Our automated trading division equips traders with programmed systems built to
                analyse market structure, identify setups, execute positions, and manage open
                trades consistently without manual hesitation.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  'Vector AI Trading Robot',
                  'Synthetic Indices Bot',
                  'Automated market analysis',
                  'Trade execution',
                  'Position monitoring',
                  'Break-even mechanisms',
                  'Profit protection',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-[#C7C9CE]/12 bg-[#111214]/70 px-4 py-3 text-sm text-[#C7C9CE]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#ED102B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link to="/products" className="btn-primary">
                  <span>Compare Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?service=Vector+AI+Trading+Robot+(%24600+Promotional)"
                  className="btn-secondary"
                >
                  <span>Enquire Now</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="eyebrow mb-4 text-[#C7C9CE]">Automated Trading Process</p>
              <AutomationPipelineVisual />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="silver-hairline mx-auto h-px max-w-7xl" />

      {/* B. PROP FIRM SOLUTIONS */}
      <section
        id="prop-firm-solutions"
        className="scroll-mt-24 bg-[#0A0B0D] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#C7C9CE]/15 bg-[#050505]">
                <img
                  src={SITE_CONFIG.assets.trophy}
                  alt="Vector AI prop firm trophy"
                  className="aspect-[16/11] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="eyebrow text-[#ED102B]">Division B</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                Prop Firm Solutions
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A5A5A5]">
                Straightforward support services for traders pursuing proprietary trading accounts,
                subject to each provider’s rules and evaluation criteria.
              </p>

              <div className="mt-8 space-y-4">
                <div className="glass-panel rounded-2xl p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-lg font-semibold text-white">
                      Challenge Passing
                    </h3>
                    <span className="font-data text-sm font-semibold text-[#ED102B]">
                      ${SITE_CONFIG.pricing.propFirmChallenge.oneStep} (1-Step) / $
                      {SITE_CONFIG.pricing.propFirmChallenge.twoStep} (2-Step)
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                    Support for traders navigating prop firm evaluation challenges — $
                    {SITE_CONFIG.pricing.propFirmChallenge.oneStep} for a 1-step evaluation account
                    and ${SITE_CONFIG.pricing.propFirmChallenge.twoStep} for a 2-step evaluation
                    account.
                  </p>
                </div>

                <div className="glass-panel rounded-2xl p-6">
                  <h3 className="font-heading text-lg font-semibold text-white">
                    Instant Funding
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                    Opportunities to access funded trading accounts without the traditional
                    evaluation process, subject to the selected provider’s requirements and
                    availability.
                  </p>
                </div>

                <div className="glass-panel rounded-2xl p-6">
                  <h3 className="font-heading text-lg font-semibold text-white">
                    Funded Account Management
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                    Trading and account management support for funded accounts operated within the
                    relevant provider’s trading rules.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link to="/prop-firm" className="btn-primary">
                  <span>View Prop Firm Details</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="silver-hairline mx-auto h-px max-w-7xl" />

      {/* C. ACCOUNT MANAGEMENT */}
      <section id="account-management" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-[#ED102B]">Division C</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                Account Management
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A5A5A5]">
                Designed for individuals who prefer professional assistance with their trading
                activities under a clearly defined profit-sharing structure.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="glass-panel rounded-2xl p-5">
                  <p className="eyebrow text-[#A5A5A5]">Starting Capital</p>
                  <p className="mt-2 font-data text-3xl font-bold text-white">
                    ${SITE_CONFIG.pricing.accountManagement.startingCapital}
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-5">
                  <p className="eyebrow text-[#A5A5A5]">Client Share</p>
                  <p className="mt-2 font-data text-3xl font-bold text-white">
                    {SITE_CONFIG.pricing.accountManagement.clientShare}%
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-5">
                  <p className="eyebrow text-[#A5A5A5]">Vector AI Share</p>
                  <p className="mt-2 font-data text-3xl font-bold text-[#ED102B]">
                    {SITE_CONFIG.pricing.accountManagement.vectorShare}%
                  </p>
                </div>
              </div>

              <p className="mt-6 rounded-xl border border-[#C7C9CE]/15 bg-[#111214]/80 p-4 text-sm leading-relaxed text-[#C7C9CE]">
                The 60/40 percentages apply strictly to profits generated under the agreed
                arrangement. Original capital is not guaranteed, and profits are never certain.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link to="/account-management" className="btn-primary">
                  <span>Explore Account Management</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?service=Account+Management+(60%2F40+Profit+Share)"
                  className="btn-secondary"
                >
                  <span>Enquire About Management</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <ProfitShareGraphic />
            </Reveal>
          </div>

          <RiskDisclosure className="mt-16" />
        </div>
      </section>
    </div>
  );
}
