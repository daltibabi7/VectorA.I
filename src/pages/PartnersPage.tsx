import { Link } from 'react-router-dom';
import { ArrowRight, Shield } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { PartnerCard } from '../components/PartnerCard';
import { Reveal } from '../components/Reveal';
import { RiskDisclosure } from '../components/RiskDisclosure';

export function PartnersPage() {
  return (
    <div className="bg-[#050505]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#C7C9CE]/10 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(237,16,43,0.14)_0%,transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-[#ED102B]">Ecosystem Relationships</p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
              Our Official Partners.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
              We recognise the importance of strong relationships within the trading ecosystem.
              Below are our three official partners.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Official Partners Grid (ONLY Capital Xtend, MarketMates, Ten Trades) */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            {SITE_CONFIG.partners.map((partner, idx) => (
              <Reveal key={partner.id} delay={idx * 0.08}>
                <PartnerCard partner={partner} detailed />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-12">
            <div className="flex items-start gap-4 rounded-2xl border border-[#C7C9CE]/14 bg-[#111214]/85 p-6 sm:p-7">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#C7C9CE]" />
              <p className="text-sm leading-relaxed text-[#A5A5A5]">
                Only the three organisations listed above are presented as official Vector AI
                partners on this platform. Partner identities are preserved without modification,
                and no additional regulatory claims, endorsements, or third-party guarantees are
                implied.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#C7C9CE]/12 bg-[#0A0B0D] p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-heading text-xl font-semibold text-white">
                Questions About Our Ecosystem?
              </h2>
              <p className="mt-1.5 text-sm text-[#A5A5A5]">
                Speak with our team to learn how to get started with Vector AI.
              </p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">
              <span>Contact Our Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <RiskDisclosure className="mt-12" />
        </div>
      </section>
    </div>
  );
}
