import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
  Settings2,
} from 'lucide-react';
import {
  buildWhatsappUrl,
  ENQUIRY_SERVICES,
  SITE_CONFIG,
} from '../config/site';
import { Reveal } from '../components/Reveal';
import { RiskDisclosure } from '../components/RiskDisclosure';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') || '';

  const matchedService =
    ENQUIRY_SERVICES.find(
      (s) => s.toLowerCase() === initialServiceParam.toLowerCase(),
    ) ||
    (initialServiceParam ? initialServiceParam : ENQUIRY_SERVICES[0]);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    service: matchedService,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialServiceParam) {
      setForm((prev) => ({ ...prev, service: initialServiceParam }));
    }
  }, [initialServiceParam]);

  const whatsappUrl = buildWhatsappUrl(
    `Hello Vector AI team, my name is ${form.fullName || '[Name]'}. I am interested in: ${form.service}. ${form.message || ''}`.trim(),
  );
  const directWhatsappUrl = buildWhatsappUrl();

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim().length < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.service.trim()) {
      next.service = 'Please select a service of interest.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const mailtoFallback = SITE_CONFIG.contact.email
    ? `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
        `Vector AI Enquiry — ${form.service}`,
      )}&body=${encodeURIComponent(
        `Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\n\n${form.message}`,
      )}`
    : null;

  const serviceOptions = ENQUIRY_SERVICES.includes(
    form.service as (typeof ENQUIRY_SERVICES)[number],
  )
    ? [...ENQUIRY_SERVICES]
    : [form.service, ...ENQUIRY_SERVICES];

  return (
    <div className="bg-[#050505]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#C7C9CE]/10 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(237,16,43,0.16)_0%,transparent_58%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-[#ED102B]">Contact Vector AI</p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
              Let’s Talk Trading.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
              Interested in automated trading, prop firm solutions or account management? Our team
              is available to help you understand our services and guide you through the next
              steps.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + Direct Channels */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-7 sm:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#ED102B]/40 bg-[#ED102B]/12">
                    <CheckCircle2 className="h-7 w-7 text-[#ED102B]" />
                  </div>
                  <h2 className="mt-5 font-heading text-2xl font-semibold text-white">
                    Enquiry Ready
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#A5A5A5]">
                    Thank you, <span className="text-white">{form.fullName}</span>. Your enquiry for{' '}
                    <span className="text-white">{form.service}</span> has been validated.
                  </p>

                  <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}
                    {mailtoFallback && (
                      <a href={mailtoFallback} className="btn-secondary w-full sm:w-auto">
                        <Mail className="h-4 w-4" />
                        <span>Open in Email</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          fullName: '',
                          email: '',
                          phone: '',
                          service: ENQUIRY_SERVICES[0],
                          message: '',
                        });
                      }}
                      className="btn-secondary w-full sm:w-auto"
                    >
                      New Enquiry
                    </button>
                  </div>

                  {!whatsappUrl && !mailtoFallback && (
                    <p className="mx-auto mt-6 max-w-md rounded-xl border border-[#C7C9CE]/15 bg-[#050505]/80 p-4 text-xs leading-relaxed text-[#A5A5A5]">
                      No live WhatsApp number or business email is currently configured on this
                      build. Set <code className="text-[#C7C9CE]">VITE_WHATSAPP_NUMBER</code> and{' '}
                      <code className="text-[#C7C9CE]">VITE_CONTACT_EMAIL</code> to activate direct
                      delivery.
                    </p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-heading text-2xl font-semibold text-white">
                      Send an Enquiry
                    </h2>
                    <p className="mt-1 text-sm text-[#A5A5A5]">
                      Complete the form below and select your service of interest.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block font-heading text-xs font-medium uppercase tracking-[0.12em] text-[#C7C9CE]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-[#C7C9CE]/18 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#A5A5A5]/50 outline-none transition-colors focus:border-[#ED102B]"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#ED102B]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block font-heading text-xs font-medium uppercase tracking-[0.12em] text-[#C7C9CE]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full rounded-xl border border-[#C7C9CE]/18 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#A5A5A5]/50 outline-none transition-colors focus:border-[#ED102B]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#ED102B]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block font-heading text-xs font-medium uppercase tracking-[0.12em] text-[#C7C9CE]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Include country code"
                        className="w-full rounded-xl border border-[#C7C9CE]/18 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#A5A5A5]/50 outline-none transition-colors focus:border-[#ED102B]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#ED102B]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="mb-2 block font-heading text-xs font-medium uppercase tracking-[0.12em] text-[#C7C9CE]"
                      >
                        Service of Interest *
                      </label>
                      <select
                        id="service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-xl border border-[#C7C9CE]/18 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#ED102B]"
                      >
                        {serviceOptions.map((option) => (
                          <option key={option} value={option} className="bg-[#111214] text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-[#ED102B]">{errors.service}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block font-heading text-xs font-medium uppercase tracking-[0.12em] text-[#C7C9CE]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us which product or service you would like to discuss..."
                      className="w-full resize-none rounded-xl border border-[#C7C9CE]/18 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#A5A5A5]/50 outline-none transition-colors focus:border-[#ED102B]"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#ED102B]">{errors.message}</p>
                    )}
                  </div>

                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <span>Submit Enquiry</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Direct Channels Sidebar */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
            {/* WhatsApp Card */}
            <div className="glass-panel rounded-3xl p-7 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ED102B]/35 bg-[#ED102B]/10">
                <MessageCircle className="h-5 w-5 text-[#ED102B]" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                WhatsApp Support
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                Message our team directly on WhatsApp for quick answers on pricing, onboarding, and
                account setup.
              </p>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6 w-full"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Email Card */}
            <div className="glass-panel rounded-3xl p-7 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C7C9CE]/25 bg-white/5">
                <Mail className="h-5 w-5 text-[#C7C9CE]" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                Business Email
              </h3>
              {SITE_CONFIG.contact.email ? (
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="mt-3 block font-data text-sm text-white transition-colors hover:text-[#ED102B]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                  Official business email is configurable via{' '}
                  <code className="text-[#C7C9CE]">VITE_CONTACT_EMAIL</code>. No placeholder email
                  is published.
                </p>
              )}
            </div>

            {/* Quick Configuration Note */}
            <div className="rounded-2xl border border-[#C7C9CE]/12 bg-[#111214]/70 p-6">
              <div className="flex items-start gap-3">
                <Settings2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C7C9CE]" />
                <p className="text-xs leading-relaxed text-[#A5A5A5]">
                  All product and service CTAs across the website automatically pre-select your
                  chosen offering in this enquiry form.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RiskDisclosure className="mt-14" />
        </div>
      </section>
    </div>
  );
}
