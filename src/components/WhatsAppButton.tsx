import { MessageCircle } from 'lucide-react';
import { buildWhatsappUrl } from '../config/site';

/**
 * Persistent floating WhatsApp button linking directly to the official
 * Vector AI WhatsApp profile across every page.
 */
export function WhatsAppButton() {
  const url = buildWhatsappUrl();

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vector AI on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C7C9CE]/25 bg-[#111214]/92 px-4 py-3 text-white shadow-[0_14px_40px_-10px_rgba(0,0,0,0.9),0_0_24px_-8px_rgba(37,211,102,0.55)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/70 hover:bg-[#15181C] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-[#050505] transition-transform duration-200 group-hover:scale-105">
        <MessageCircle className="h-4 w-4 fill-current" />
      </span>
      <span className="hidden font-heading text-[11px] font-semibold uppercase tracking-[0.12em] text-white sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
