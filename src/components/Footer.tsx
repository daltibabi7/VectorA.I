import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsappUrl, SITE_CONFIG } from '../config/site';
import { RiskDisclosure } from './RiskDisclosure';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#C7C9CE]/12 bg-[#050505]">
      <div className="crimson-hairline h-[1px] w-full opacity-55" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <img
                src={SITE_CONFIG.assets.fullLogo}
                alt="VECTOR AI"
                className="logo-blend h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A5A5A5]">
              {SITE_CONFIG.positioning} Bringing automated trading systems, prop firm solutions,
              and structured account management together with over seven years of trading
              automation experience.
            </p>
            <p className="mt-5 font-heading text-xs font-semibold tracking-[0.2em] text-[#C7C9CE]">
              {SITE_CONFIG.slogan}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#A5A5A5]">
                <li>
                  <Link to="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition-colors hover:text-white">
                    About Vector AI
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="transition-colors hover:text-white">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link to="/partners" className="transition-colors hover:text-white">
                    Official Partners
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Ecosystem
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#A5A5A5]">
                <li>
                  <Link to="/solutions" className="transition-colors hover:text-white">
                    All Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="transition-colors hover:text-white">
                    Products Showroom
                  </Link>
                </li>
                <li>
                  <Link to="/prop-firm" className="transition-colors hover:text-white">
                    Prop Firm Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/account-management" className="transition-colors hover:text-white">
                    Account Management
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Enquiries
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5]">
                Ready to discuss the solution that matches your trading goals?
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#ED102B] transition-colors hover:text-white"
              >
                <span>Speak With Our Team</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 text-xs font-medium text-[#C7C9CE] transition-colors hover:text-[#25D366]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
              {SITE_CONFIG.contact.email && (
                <p className="mt-3 text-xs text-[#C7C9CE]">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Official Partners Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C7C9CE]/10 pt-8 sm:flex-row sm:items-center">
          <span className="font-data text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5]">
            Official Partners
          </span>
          <div className="flex flex-wrap items-center gap-6">
            {SITE_CONFIG.partners.map((partner) => (
              <span
                key={partner.id}
                className="font-heading text-xs font-medium tracking-[0.18em] text-[#C7C9CE]"
              >
                {partner.name}
              </span>
            ))}
          </div>
        </div>

        {/* Compact Financial Risk Disclosure */}
        <div className="mt-8">
          <RiskDisclosure compact />
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#C7C9CE]/10 pt-6 text-xs text-[#A5A5A5] sm:flex-row sm:items-center">
          <p>© {currentYear} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p className="font-data uppercase tracking-[0.14em] text-[#C7C9CE]/70">
            Trade. Fund. Grow.
          </p>
        </div>
      </div>
    </footer>
  );
}
