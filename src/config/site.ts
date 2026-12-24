export interface PartnerConfig {
  id: 'capital-xtend' | 'marketmates' | 'ten-trades';
  name: string;
  /**
   * Drop the official supplied partner logo file into /public/partners/
   * and set its path here (e.g. '/partners/capital-xtend.svg').
   * When null, a clean typographic wordmark is rendered so no logos are invented.
   */
  logoSrc: string | null;
  category: string;
}

export const SITE_CONFIG = {
  brandName: 'VECTOR AI',
  slogan: 'TRADE. FUND. GROW.',
  positioning: 'Your Complete Trading Solutions Ecosystem.',
  experienceLabel: 'Over seven years of experience in trading automation.',

  /**
   * Configurable official contact details.
   * Populate via Vite environment variables (.env) before production deployment:
   *   VITE_WHATSAPP_NUMBER=447000000000   (digits only, country code included, no +)
   *   VITE_CONTACT_EMAIL=hello@yourdomain.com
   */
  contact: {
    whatsappNumber:
      (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') ||
      '2347071992232',
    email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
    defaultWhatsappMessage:
      'Hello Vector AI team, I would like to learn more about your trading solutions.',
  },

  assets: {
    fullLogo: '/images/vector-ai-logo.jpg',
    emblemMark: '/images/vector-ai-mark.png',
    heroBackdrop: '/images/hero-architecture.jpg',
    robot: '/images/automated-trading-robot.jpg',
    trophy: '/images/prop-firm-trophy.jpg',
    controlRoom: '/images/account-management-room.jpg',
    syntheticTerminal: '/images/synthetic-indices-terminal.jpg',
    philosophyPillars: '/images/philosophy-pillars.jpg',
  },

  /**
   * Official partners ONLY. Do not add third-party organisations or invent logos.
   */
  partners: [
    {
      id: 'capital-xtend',
      name: 'CAPITAL XTEND',
      logoSrc: null,
      category: 'Official Ecosystem Partner',
    },
    {
      id: 'marketmates',
      name: 'MARKETMATES',
      logoSrc: null,
      category: 'Official Ecosystem Partner',
    },
    {
      id: 'ten-trades',
      name: 'TEN TRADES',
      logoSrc: null,
      category: 'Official Ecosystem Partner',
    },
  ] satisfies PartnerConfig[],

  pricing: {
    vectorRobot: {
      regular: 800,
      promotional: 600,
    },
    syntheticBot: {
      fullLicence: 400,
      monthlySubscription: 50,
    },
    propFirmChallenge: {
      oneStep: 50,
      twoStep: 70,
      startingFrom: '$50 / $70',
    },
    accountManagement: {
      startingCapital: 500,
      clientShare: 60,
      vectorShare: 40,
    },
  },
} as const;

export const ENQUIRY_SERVICES = [
  'Vector AI Trading Robot ($600 Promotional)',
  'Synthetic Indices Bot — Full Licence ($400)',
  'Synthetic Indices Bot — Monthly Subscription ($50/mo)',
  'Prop Firm — 1-Step Evaluation ($50)',
  'Prop Firm — 2-Step Evaluation ($70)',
  'Prop Firm — Instant Funding',
  'Prop Firm — Funded Account Management',
  'Account Management (60/40 Profit Share)',
  'General Enquiry',
] as const;

export function buildWhatsappUrl(customMessage?: string): string {
  const num = SITE_CONFIG.contact.whatsappNumber;
  if (!customMessage) return `https://wa.me/${num}`;
  return `https://wa.me/${num}?text=${encodeURIComponent(customMessage)}`;
}
