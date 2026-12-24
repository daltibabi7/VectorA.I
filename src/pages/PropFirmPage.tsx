import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, Info, Zap } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from '../components/Reveal';
import { RiskDisclosure } from '../components/RiskDisclosure';

const PROP_SERVICES = [
  {
    id: 'challenge-passing',
    icon: Award,
    title: 'Challenge Passing',
    priceLabel: `$${SITE_CONFIG.pricing.propFirmChallenge.oneStep} (1-Step) • $${SITE_CONFIG.pricing.propFirmChallenge.twoStep} (2-Step)`,
    priceSub: 'Subscription per evaluation account type',
    description:
      'Structured support for traders navigating proprietary trading firm evaluation challenges. Rules, drawdown limits, and profit targets vary by provider.',
    enquiryValue: 'Prop Firm — 1-Step Evaluation ($50)',
  },
  {
    id: 'instant-funding',
    icon: Zap,
    title: 'Instant Funding',
    priceLabel: 'Provider-dependent',
    priceSub: 'Subject to requirements & availability',
    description:
      'Opportunities to access funded trading accounts without completing the traditional evaluation process, strictly subject to the selected provider’s eligibility rules and availability.',
    enquiryValue: 'Prop Firm — Instant Funding',
  },
  {
    id: 'funded-management',
    icon: Briefcase,
    title: 'Funded Account Management',
    priceLabel: 'Custom Arrangement',
    priceSub: 'Aligned to account rules & objectives',
    description:
      'Ongoing trading and account management support for active funded accounts, operated in accordance with the individual prop firm’s rules and risk parameters.',
    enquiryValue: 'Prop Firm — Funded Account Management',
  },
];

export function PropFirmPage() {
  return (
    <div className="bg-[#050505]">
      {/* Hero with Trophy Visual */}
      <section className="relative overflow-hidden border-b border-[#C7C9CE]/10 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(237,16,43,0.16)_0%,transparent_60%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-[#ED102B]">Prop Firm Solutions</p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
              Your Path to <span className="metallic-text">Funded Trading.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
              Vector AI provides prop firm support services for traders interested in navigating
              proprietary trading opportunities.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href="#services" className="btn-primary">
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact?service=Prop+Firm+%E2%80%94+1-Step+Evaluation+(%2450)"
                className="btn-secondary"
              >
                <span>Speak With Our Team</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#C7C9CE]/15 bg-[#0A0B0D] shadow-[0_32px_80px_-32px_rgba(0,0,0,0.95)]">
              <img
                src={SITE_CONFIG.assets.trophy}
                alt="Sculpted brushed platinum and obsidian championship trophy in a dark architectural setting"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services Cards */}
      <section id="services" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-[#ED102B]">Available Support</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
              Three Distinct Prop Firm Services.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {PROP_SERVICES.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <Reveal key={svc.id} delay={idx * 0.08} className="h-full">
                  <article className="glass-panel glass-panel-hover flex h-full flex-col rounded-3xl p-7 sm:p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ED102B]/35 bg-[#ED102B]/10">
                      <Icon className="h-5 w-5 text-[#ED102B]" />
                    </div>
                    <h3 className="mt-6 font-heading text-2xl font-semibold text-white">
                      {svc.title}
                    </h3>
                    <div className="mt-4 rounded-xl border border-[#C7C9CE]/12 bg-[#050505]/70 px-4 py-3">
                      <p className="font-data text-base font-semibold text-white">
                        {svc.priceLabel}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A5A5A5]">{svc.priceSub}</p>
                    </div>
                    {svc.id === 'challenge-passing' && (
                      <div className="mt-3 grid grid-cols-2 gap-2.5">
                        <Link
                          to="/contact?service=Prop+Firm+%E2%80%94+1-Step+Evaluation+(%2450)"
                          className="rounded-xl border border-[#C7C9CE]/15 bg-[#050505]/60 px-3 py-2.5 text-center transition-colors hover:border-[#ED102B]/55"
                        >
                          <span className="block font-data text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                            1-Step
                          </span>
                          <span className="font-data text-lg font-bold text-white">
                            ${SITE_CONFIG.pricing.propFirmChallenge.oneStep}
                          </span>
                        </Link>
                        <Link
                          to="/contact?service=Prop+Firm+%E2%80%94+2-Step+Evaluation+(%2470)"
                          className="rounded-xl border border-[#C7C9CE]/15 bg-[#050505]/60 px-3 py-2.5 text-center transition-colors hover:border-[#ED102B]/55"
                        >
                          <span className="block font-data text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                            2-Step
                          </span>
                          <span className="font-data text-lg font-bold text-white">
                            ${SITE_CONFIG.pricing.propFirmChallenge.twoStep}
                          </span>
                        </Link>
                      </div>
                    )}
                    <p className="mt-5 flex-1 text-sm leading-relaxed text-[#A5A5A5]">
                      {svc.description}
                    </p>
                    <Link
                      to={`/contact?service=${encodeURIComponent(svc.enquiryValue)}`}
                      className="btn-primary mt-8 w-full"
                    >
                      <span>Enquire About Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Provider Rules Notice */}
          <Reveal delay={0.1} className="mt-12">
            <div className="flex items-start gap-4 rounded-2xl border border-[#C7C9CE]/18 bg-[#111214]/90 p-6 sm:p-7">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#ED102B]" />
              <div>
                <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.08em] text-white">
                  Important Provider Conditions
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                  Individual prop firm providers establish their own rules, evaluation criteria,
                  account limits, and payout conditions. Vector AI does not control third-party
                  provider policies, and traders should review all provider terms before
                  participating.
                </p>
              </div>
            </div>
          </Reveal>

          <RiskDisclosure className="mt-10" />
        </div>
      </section>
    </div>
  );
}
