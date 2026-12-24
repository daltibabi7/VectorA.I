import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, MessageSquare, Power, TrendingUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from '../components/Reveal';
import { RiskDisclosure } from '../components/RiskDisclosure';

const JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Discover',
    icon: Compass,
    description:
      'Explore our products and services to identify the solution that matches your objectives.',
    detail: 'Compare automated trading bots, prop firm support options, and account management.',
    ctaLabel: 'Browse Solutions',
    ctaTo: '/solutions',
  },
  {
    number: '02',
    title: 'Connect',
    icon: MessageSquare,
    description:
      'Speak with our team to understand the available options and requirements.',
    detail: 'Receive straightforward guidance on pricing, eligibility, and next steps.',
    ctaLabel: 'Speak With Us',
    ctaTo: '/contact',
  },
  {
    number: '03',
    title: 'Activate',
    icon: Power,
    description:
      'Complete the relevant registration, payment and setup procedures.',
    detail: 'Follow our structured onboarding workflow tailored to your chosen package.',
    ctaLabel: 'View Products',
    ctaTo: '/products',
  },
  {
    number: '04',
    title: 'Grow',
    icon: TrendingUp,
    description:
      'Access your selected service and receive support according to the agreed package.',
    detail: 'Engage with your trading solution supported by ongoing professional guidance.',
    ctaLabel: 'Get Started',
    ctaTo: '/contact',
  },
];

export function HowItWorksPage() {
  return (
    <div className="bg-[#050505]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#C7C9CE]/10 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(237,16,43,0.16)_0%,transparent_58%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-[#ED102B]">Onboarding Pathway</p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
              Getting Started <span className="metallic-text">With Vector AI.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
              A clear, four-stage process built to take you from initial exploration to active
              onboarding with transparency at every step.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Connected Four-Stage Visual Pathway */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative">
            {/* Vertical illuminated pathway line */}
            <div className="pointer-events-none absolute top-6 bottom-6 left-7 hidden w-px bg-gradient-to-b from-[#ED102B]/70 via-[#C7C9CE]/28 to-[#ED102B]/70 md:block" />

            <div className="space-y-8">
              {JOURNEY_STEPS.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <motion.div
                    key={stage.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                    className="relative grid gap-6 md:grid-cols-[84px_1fr] md:items-start"
                  >
                    {/* Illuminated node */}
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#ED102B]/50 bg-[#111214] shadow-[0_0_28px_-8px_rgba(237,16,43,0.65)]">
                      <Icon className="h-6 w-6 text-[#ED102B]" />
                    </div>

                    <div className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-9">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-[#ED102B]">
                            Stage {stage.number}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-[#C7C9CE]/40" />
                          <h2 className="font-heading text-2xl font-semibold uppercase tracking-[0.06em] text-white">
                            {stage.title}
                          </h2>
                        </div>
                        <Link
                          to={stage.ctaTo}
                          className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#C7C9CE] transition-colors hover:text-[#ED102B]"
                        >
                          <span>{stage.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90">
                        {stage.description}
                      </p>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A5A5A5]">
                        {stage.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Architectural Visual Callout */}
          <Reveal delay={0.1} className="mt-16">
            <div className="glass-panel grid items-center gap-8 overflow-hidden rounded-3xl lg:grid-cols-12">
              <div className="p-8 sm:p-10 lg:col-span-6">
                <p className="eyebrow text-[#ED102B]">{SITE_CONFIG.slogan}</p>
                <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
                  Ready to Begin Stage One?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5]">
                  Whether you are interested in automated systems, prop firm solutions, or account
                  management, our team can walk you through the available options before you
                  commit.
                </p>
                <div className="mt-7">
                  <Link to="/contact" className="btn-primary">
                    <span>Connect With Our Team</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="relative h-64 bg-[#050505] lg:col-span-6 lg:h-full">
                <img
                  src={SITE_CONFIG.assets.philosophyPillars}
                  alt="Vector AI ascending architectural pillars representing growth stages"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          <RiskDisclosure className="mt-14" />
        </div>
      </section>
    </div>
  );
}
