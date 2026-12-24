import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from '../components/Reveal';
import { RiskDisclosure } from '../components/RiskDisclosure';

export function AboutPage() {
  return (
    <div className="bg-[#050505]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#C7C9CE]/10 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(237,16,43,0.14)_0%,transparent_58%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-[#ED102B]">About Vector AI</p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
              Beyond Trading. <span className="metallic-text">Into Intelligent Solutions.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
              Vector AI is a trading technology and solutions company focused on providing
              individuals with access to automated trading systems, funded trading opportunities and
              professional account management services.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-[#C7C9CE]">Our Experience</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-white">
              Over Seven Years in Trading Automation.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A5A5A5]">
              With over seven years of experience in trading automation, we bring together trading
              expertise, technology and structured market strategies to develop solutions for
              different trading needs.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A5A5A5]">
              Our approach is built around making trading solutions more accessible, understandable
              and easier to navigate.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="glass-panel rounded-2xl px-6 py-4">
                <p className="font-data text-2xl font-bold text-white">7+ Years</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-[#A5A5A5]">
                  Automation Experience
                </p>
              </div>
              <div className="glass-panel rounded-2xl px-6 py-4">
                <p className="font-data text-2xl font-bold text-white">3 Divisions</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-[#A5A5A5]">
                  Integrated Solutions
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#C7C9CE]/15 bg-[#0A0B0D]">
              <img
                src={SITE_CONFIG.assets.controlRoom}
                alt="Vector AI trading technology architecture"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-[#C7C9CE]/10 bg-[#0A0B0D] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="glass-panel h-full rounded-3xl p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ED102B]/35 bg-[#ED102B]/10">
                <Compass className="h-5 w-5 text-[#ED102B]" />
              </div>
              <p className="eyebrow mt-6 text-[#ED102B]">Our Mission</p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-white">
                Technology, Strategy & Support.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#A5A5A5]">
                To provide innovative trading solutions that combine technology, strategy and
                professional support.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-panel h-full rounded-3xl p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C7C9CE]/25 bg-white/5">
                <Eye className="h-5 w-5 text-[#C7C9CE]" />
              </div>
              <p className="eyebrow mt-6 text-[#C7C9CE]">Our Vision</p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-white">
                A Recognised Name in Trading Technology.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#A5A5A5]">
                To become a recognised name in trading technology and solutions, helping individuals
                navigate financial markets through intelligent systems and structured opportunities.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy: TRADE. FUND. GROW. */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="text-center">
            <p className="eyebrow text-[#ED102B]">Our Philosophy</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
              Trade. Fund. Grow.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A5A5A5]">
              Three connected stages reflecting how traders engage with the Vector AI ecosystem.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <div className="relative overflow-hidden rounded-3xl border border-[#C7C9CE]/15 bg-[#050505]">
              <img
                src={SITE_CONFIG.assets.philosophyPillars}
                alt="Three ascending brushed titanium architectural monoliths linked by a glowing crimson ribbon representing Trade, Fund, and Grow"
                className="aspect-[16/9] max-h-[520px] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
              <div className="relative grid gap-6 border-t border-[#C7C9CE]/12 bg-[#0A0B0D]/95 p-6 sm:grid-cols-3 sm:p-8">
                <div>
                  <span className="font-data text-xs uppercase tracking-[0.18em] text-[#ED102B]">
                    01 / Trade
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#C7C9CE]">
                    Engage markets with structured automated systems built around programmed
                    execution logic.
                  </p>
                </div>
                <div>
                  <span className="font-data text-xs uppercase tracking-[0.18em] text-[#ED102B]">
                    02 / Fund
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#C7C9CE]">
                    Access prop firm challenge support, instant funding pathways, and funded account
                    guidance.
                  </p>
                </div>
                <div>
                  <span className="font-data text-xs uppercase tracking-[0.18em] text-[#ED102B]">
                    03 / Grow
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#C7C9CE]">
                    Build long-term trading discipline through ongoing support and structured
                    management arrangements.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#C7C9CE]/12 bg-[#111214]/70 p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#ED102B]" />
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">
                  Explore the Vector AI Ecosystem
                </h3>
                <p className="mt-1 text-sm text-[#A5A5A5]">
                  Review our full suite of trading divisions and transparent pricing structures.
                </p>
              </div>
            </div>
            <Link to="/solutions" className="btn-primary shrink-0">
              <span>View Solutions</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <RiskDisclosure className="mt-12" />
        </div>
      </section>
    </div>
  );
}
