import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from '../components/Reveal';
import { ProfitShareGraphic } from '../components/Visuals';
import { RiskDisclosure } from '../components/RiskDisclosure';

const ARRANGEMENT_STEPS = [
  {
    step: '01',
    title: 'Initial Contact',
    description: 'The interested client contacts Vector AI to express interest in account management.',
  },
  {
    step: '02',
    title: 'Terms Discussion',
    description: 'Both parties discuss the arrangement, scope, risk considerations, and agreed terms.',
  },
  {
    step: '03',
    title: 'Capital Allocation',
    description: 'The client provides the agreed capital starting from $500 under the discussed setup.',
  },
  {
    step: '04',
    title: 'Active Management',
    description: 'Trading management begins strictly under the agreed conditions.',
  },
  {
    step: '05',
    title: 'Profit Sharing',
    description: 'Generated profits, where applicable, are shared 60% client / 40% Vector AI per the agreement.',
  },
];

export function AccountManagementPage() {
  return (
    <div className="bg-[#050505]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#C7C9CE]/10 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(237,16,43,0.16)_0%,transparent_58%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-[#ED102B]">Account Management</p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
              Professional Trading. <span className="metallic-text">Structured Management.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
              For individuals who prefer professional assistance with their trading activities,
              Vector AI offers an account management arrangement with a defined profit-sharing
              structure.
            </p>
            <div className="mt-8">
              <Link
                to="/contact?service=Account+Management+(60%2F40+Profit+Share)"
                className="btn-primary"
              >
                <span>Enquire About Management</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#C7C9CE]/15 bg-[#0A0B0D]">
              <img
                src={SITE_CONFIG.assets.controlRoom}
                alt="Minimalist executive trading control room with curved monitors"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Key Figures & 60/40 Graphic */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-[#ED102B]">Arrangement Overview</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                Transparent Terms Before You Begin.
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="glass-panel rounded-2xl p-6">
                  <p className="eyebrow text-[#A5A5A5]">Starting Capital</p>
                  <p className="mt-2 font-data text-4xl font-bold text-white">
                    ${SITE_CONFIG.pricing.accountManagement.startingCapital}
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-6">
                  <p className="eyebrow text-[#A5A5A5]">Client</p>
                  <p className="mt-2 font-data text-4xl font-bold text-white">
                    {SITE_CONFIG.pricing.accountManagement.clientShare}%
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-6">
                  <p className="eyebrow text-[#A5A5A5]">Vector AI</p>
                  <p className="mt-2 font-data text-4xl font-bold text-[#ED102B]">
                    {SITE_CONFIG.pricing.accountManagement.vectorShare}%
                  </p>
                </div>
              </div>

              <h3 className="mt-10 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#C7C9CE]">
                How the Arrangement Works
              </h3>
              <ol className="mt-5 space-y-4">
                {ARRANGEMENT_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="glass-panel flex items-start gap-4 rounded-2xl p-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ED102B]/40 bg-[#ED102B]/10 font-data text-xs font-semibold text-[#ED102B]">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="font-heading text-sm font-semibold uppercase tracking-[0.06em] text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#A5A5A5]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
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
