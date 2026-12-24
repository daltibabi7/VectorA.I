import { ShieldAlert } from 'lucide-react';

interface RiskDisclosureProps {
  compact?: boolean;
  className?: string;
}

export function RiskDisclosure({ compact = false, className = '' }: RiskDisclosureProps) {
  if (compact) {
    return (
      <div
        className={`rounded-2xl border border-[#C7C9CE]/15 bg-[#111214]/90 p-5 sm:p-6 ${className}`}
      >
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#ED102B]" />
          <p className="text-xs leading-relaxed text-[#A5A5A5]">
            <span className="font-semibold text-[#C7C9CE]">Risk Disclosure: </span>
            Trading financial instruments and synthetic indices involves financial risk and may
            result in the loss of capital. Automated trading does not eliminate risk, and historical
            performance does not guarantee future results. Prop firm services and account management
            arrangements are subject to agreed terms, provider rules, and market conditions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Financial Risk Disclosure"
      className={`rounded-2xl border border-[#C7C9CE]/15 bg-[#111214]/90 p-6 sm:p-8 ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#ED102B]/30 bg-[#ED102B]/10">
          <ShieldAlert className="h-4.5 w-4.5 text-[#ED102B]" />
        </div>
        <div>
          <p className="eyebrow text-[#ED102B]">Transparency Notice</p>
          <h3 className="font-heading text-base font-semibold text-white">
            Financial Risk Disclosure
          </h3>
        </div>
      </div>

      <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-[#A5A5A5] sm:grid-cols-2">
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ED102B]" />
          <span>
            Trading financial instruments and synthetic indices involves risk and may result in the
            partial or complete loss of capital.
          </span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ED102B]" />
          <span>
            Automated trading systems follow programmed rules and do not eliminate market or
            execution risk.
          </span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ED102B]" />
          <span>
            Historical performance referenced in any material does not guarantee or indicate future
            results.
          </span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ED102B]" />
          <span>
            Prop firm services are subject to the individual rules, evaluation criteria, and payout
            conditions of each provider. Account management arrangements are governed by agreed
            terms and exposed to market risk.
          </span>
        </li>
      </ul>
    </section>
  );
}
