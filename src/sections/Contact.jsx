import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { profileData } from '../data/profile';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT } from '../utils/motion';

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const { contact } = profileData;

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [statusNotice, setStatusNotice] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setStatusNotice('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatusNotice(
      'Your default email app has been prompted with your message pre-filled. You can review and send it directly from there.'
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable; fallback ignored silently
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#283B53]/55 bg-[#071426] pt-24 pb-12 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — CONTACT DETAILS */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={CINEMATIC_VIEWPORT}
            transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] text-white">
                {contact.heading}
              </h2>
              <p className="text-lg sm:text-xl font-medium text-[#D6B56D]">
                {contact.supportingStatement}
              </p>
              <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#C4D0DE]">
                {contact.description}
              </p>
            </div>

            <div className="space-y-4">
              {/* EMAIL */}
              <div className="rounded-xl border border-[#283B53] bg-[#13243A]/75 p-5 backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D]/55 hover:shadow-gold-subtle">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8FA8C8]">
                    EMAIL
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#283B53] bg-[#071426]/80 px-3 py-1 text-xs font-medium text-[#D6B56D] transition-colors hover:border-[#D6B56D] hover:bg-[#D6B56D] hover:text-[#071426] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-2 inline-flex items-center gap-2 break-all text-sm sm:text-base font-medium text-[#F5F0E6] transition-colors hover:text-[#D6B56D]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D6B56D]" />
                  <span>{contact.email}</span>
                </a>
              </div>

              {/* LINKEDIN */}
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-[#283B53] bg-[#13243A]/75 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D6B56D]/55 hover:shadow-gold-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8FA8C8]">
                    LINKEDIN
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#8FA8C8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D6B56D]" />
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm sm:text-base font-medium text-[#F5F0E6] break-all">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#D6B56D]" />
                  <span className="truncate">{contact.linkedin}</span>
                </div>
              </a>

              {/* GITHUB */}
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-[#283B53] bg-[#13243A]/75 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D6B56D]/55 hover:shadow-gold-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8FA8C8]">
                    GITHUB
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#8FA8C8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D6B56D]" />
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm sm:text-base font-medium text-[#F5F0E6] break-all">
                  <Github className="h-4 w-4 shrink-0 text-[#D6B56D]" />
                  <span className="truncate">{contact.github}</span>
                </div>
              </a>
            </div>

            <div>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-3 rounded-xl border border-[#D6B56D]/70 bg-[#D6B56D]/15 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F0E6] transition-all duration-300 hover:bg-[#D6B56D] hover:text-[#071426] hover:shadow-gold-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Direct Email</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT — VALIDATED EMAIL COMPOSER FORM */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={CINEMATIC_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.1, ease: CINEMATIC_EASE }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#283B53] bg-[#13243A]/80 p-6 sm:p-8 shadow-card-luxury backdrop-blur-xl space-y-5"
            >
              <div className="space-y-1">
                <h3 className="font-display text-sm tracking-[0.16em] text-[#D6B56D]">
                  DRAFT A MESSAGE
                </h3>
                <p className="text-xs text-[#8FA8C8]">
                  Validates your message and opens it in your email client addressed to Prasanna.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-[0.18em] text-[#C4D0DE] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#283B53] bg-[#071426]/80 px-4 py-3 text-sm text-[#F5F0E6] placeholder-[#8FA8C8]/65 outline-none transition-colors focus:border-[#D6B56D]"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#D6B56D]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium uppercase tracking-[0.18em] text-[#C4D0DE] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#283B53] bg-[#071426]/80 px-4 py-3 text-sm text-[#F5F0E6] placeholder-[#8FA8C8]/65 outline-none transition-colors focus:border-[#D6B56D]"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#D6B56D]">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-[0.18em] text-[#C4D0DE] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  placeholder="Share an opportunity, project idea, or question..."
                  className="w-full resize-none rounded-xl border border-[#283B53] bg-[#071426]/80 px-4 py-3 text-sm text-[#F5F0E6] placeholder-[#8FA8C8]/65 outline-none transition-colors focus:border-[#D6B56D]"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#D6B56D]">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#D6B56D]/70 bg-[#D6B56D]/15 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F0E6] transition-all duration-300 hover:bg-[#D6B56D] hover:text-[#071426] hover:shadow-gold-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
              >
                <Send className="h-4 w-4" />
                <span>Open in Email Client</span>
              </button>

              {statusNotice && (
                <p className="rounded-lg border border-[#D6B56D]/40 bg-[#071426]/80 px-4 py-3 text-xs leading-relaxed text-[#C4D0DE]">
                  {statusNotice}
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-[#283B53]/80 pt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-sm italic text-[#C4D0DE]">{contact.footerTagline}</p>
          <p className="text-xs tracking-[0.16em] text-[#8FA8C8]">{contact.copyright}</p>
        </footer>
      </div>
    </section>
  );
}
