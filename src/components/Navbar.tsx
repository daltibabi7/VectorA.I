import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const NAV_ITEMS = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT', to: '/about' },
  { label: 'SOLUTIONS', to: '/solutions' },
  { label: 'PRODUCTS', to: '/products' },
  { label: 'HOW IT WORKS', to: '/how-it-works' },
  { label: 'PARTNERS', to: '/partners' },
  { label: 'CONTACT', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C7C9CE]/12 bg-[#050505]/92 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl'
          : 'border-b border-transparent bg-[#050505]/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Preserved original Vector AI logo */}
        <Link
          to="/"
          className="group flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ED102B]"
          aria-label="Vector AI Home"
        >
          <img
            src={SITE_CONFIG.assets.fullLogo}
            alt="VECTOR AI — Trade. Fund. Grow."
            className="logo-blend h-11 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90 sm:h-12"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 font-heading text-[11.5px] font-medium tracking-[0.12em] transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#A5A5A5] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#ED102B]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="btn-primary hidden !px-5 !py-2.5 !text-[11px] sm:inline-flex"
          >
            <span>Get Started</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C7C9CE]/20 bg-[#111214]/90 text-white transition-colors hover:border-[#ED102B]/60 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#C7C9CE]/12 bg-[#08090B]/98 backdrop-blur-2xl lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-6 sm:px-8" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3.5 font-heading text-xs font-medium tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'border border-[#ED102B]/35 bg-[#ED102B]/10 text-white'
                        : 'border border-transparent text-[#C7C9CE] hover:bg-white/[0.04] hover:text-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
                </NavLink>
              ))}

              <div className="mt-4 border-t border-[#C7C9CE]/10 pt-4">
                <div className="mb-4 flex flex-wrap gap-3 text-xs text-[#A5A5A5]">
                  <Link to="/prop-firm" className="hover:text-white">
                    Prop Firm Solutions
                  </Link>
                  <span className="text-[#C7C9CE]/30">•</span>
                  <Link to="/account-management" className="hover:text-white">
                    Account Management
                  </Link>
                </div>
                <Link to="/contact" className="btn-primary w-full justify-center">
                  <span>Get Started</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
