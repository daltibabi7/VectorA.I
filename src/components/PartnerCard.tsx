import type { PartnerConfig } from '../config/site';

interface PartnerCardProps {
  partner: PartnerConfig;
  detailed?: boolean;
}

/**
 * Renders only the official supplied logo when configured via `logoSrc`.
 * Otherwise displays a dignified architectural wordmark without inventing logos.
 */
export function PartnerCard({ partner, detailed = false }: PartnerCardProps) {
  return (
    <div
      className={`glass-panel glass-panel-hover flex flex-col items-center justify-center rounded-2xl text-center ${
        detailed ? 'min-h-[210px] px-8 py-12' : 'min-h-[124px] px-6 py-8'
      }`}
    >
      {partner.logoSrc ? (
        <img
          src={partner.logoSrc}
          alt={partner.name}
          className={`max-w-[200px] object-contain ${detailed ? 'h-12' : 'h-9'}`}
          loading="lazy"
        />
      ) : (
        <div className="flex flex-col items-center gap-3">
          <div className="h-[1px] w-10 bg-gradient-to-r from-transparent via-[#ED102B]/70 to-transparent" />
          <span
            className={`font-heading font-semibold tracking-[0.2em] text-white ${
              detailed ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            }`}
          >
            {partner.name}
          </span>
          <div className="h-[1px] w-10 bg-gradient-to-r from-transparent via-[#C7C9CE]/30 to-transparent" />
        </div>
      )}

      <p className="mt-4 font-data text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5]">
        {partner.category}
      </p>
    </div>
  );
}
