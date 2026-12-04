import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Contact() {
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
      className="relative border-t border-[#8656DB]/15 bg-[#F0ECFF] pt-24 pb-12 lg:pt-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-lavender-grid opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — CONTACT DETAILS */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/85 px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4350EA] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#B9F326]" />
                Get In Touch
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#11111D]">
                {contact.heading}
              </h2>
              <p className="font-body text-lg sm:text-xl font-bold text-[#8656DB]">
                {contact.supportingStatement}
              </p>
              <p className="max-w-lg font-body text-sm sm:text-base leading-relaxed text-[#77798A]">
                {contact.description}
              </p>
            </div>

            <div className="space-y-4">
              {/* EMAIL */}
              <div className="rounded-2xl border border-white/95 bg-white/88 p-5 shadow-lavender-card backdrop-blur-md transition-all hover:shadow-lavender-float">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4350EA]">
                    EMAIL
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F0ECFF] px-3 py-1 font-body text-xs font-semibold text-[#8656DB] transition-colors hover:bg-[#8656DB] hover:text-white"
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
                  className="mt-2 inline-flex items-center gap-2 break-all font-body text-sm sm:text-base font-bold text-[#11111D] transition-colors hover:text-[#4350EA]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#8656DB]" />
                  <span>{contact.email}</span>
                </a>
              </div>

              {/* LINKEDIN */}
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/95 bg-white/88 p-5 shadow-lavender-card backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lavender-float"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4350EA]">
                    LINKEDIN
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#77798A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4350EA]" />
                </div>
                <div className="mt-2 flex items-center gap-2 font-body text-sm sm:text-base font-bold text-[#11111D] break-all">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#8656DB]" />
                  <span className="truncate">{contact.linkedin}</span>
                </div>
              </a>

              {/* GITHUB */}
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/95 bg-white/88 p-5 shadow-lavender-card backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lavender-float"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4350EA]">
                    GITHUB
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#77798A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4350EA]" />
                </div>
                <div className="mt-2 flex items-center gap-2 font-body text-sm sm:text-base font-bold text-[#11111D] break-all">
                  <Github className="h-4 w-4 shrink-0 text-[#8656DB]" />
                  <span className="truncate">{contact.github}</span>
                </div>
              </a>
            </div>

            <div>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#8656DB] via-[#A45BF0] to-[#4350EA] px-7 py-3.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-white shadow-violet-glow transition-all duration-300 hover:scale-[1.03] hover:shadow-lavender-float"
              >
                <Mail className="h-4 w-4" />
                <span>Send Direct Email</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT — VALIDATED EMAIL COMPOSER FORM */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/95 bg-white/90 p-6 sm:p-8 shadow-lavender-float backdrop-blur-xl space-y-5"
            >
              <div className="space-y-1">
                <h3 className="font-heading text-sm font-bold tracking-[0.12em] text-[#11111D]">
                  DRAFT A MESSAGE
                </h3>
                <p className="font-body text-xs text-[#77798A]">
                  Validates your message and opens it in your email client addressed to Prasanna.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#11111D] mb-2"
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
                  className="w-full rounded-2xl border border-[#8656DB]/20 bg-[#F0ECFF]/70 px-4 py-3 font-body text-sm text-[#11111D] placeholder-[#77798A] outline-none transition-colors focus:border-[#4350EA] focus:bg-white"
                />
                {errors.name && (
                  <p className="mt-1.5 font-body text-xs font-medium text-[#8656DB]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#11111D] mb-2"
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
                  className="w-full rounded-2xl border border-[#8656DB]/20 bg-[#F0ECFF]/70 px-4 py-3 font-body text-sm text-[#11111D] placeholder-[#77798A] outline-none transition-colors focus:border-[#4350EA] focus:bg-white"
                />
                {errors.email && (
                  <p className="mt-1.5 font-body text-xs font-medium text-[#8656DB]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#11111D] mb-2"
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
                  className="w-full resize-none rounded-2xl border border-[#8656DB]/20 bg-[#F0ECFF]/70 px-4 py-3 font-body text-sm text-[#11111D] placeholder-[#77798A] outline-none transition-colors focus:border-[#4350EA] focus:bg-white"
                />
                {errors.message && (
                  <p className="mt-1.5 font-body text-xs font-medium text-[#8656DB]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8656DB] via-[#A45BF0] to-[#4350EA] px-6 py-3.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-white shadow-violet-glow transition-all duration-300 hover:scale-[1.01] hover:shadow-lavender-float"
              >
                <Send className="h-4 w-4" />
                <span>Open in Email Client</span>
              </button>

              {statusNotice && (
                <p className="rounded-2xl border border-[#8656DB]/25 bg-[#F0ECFF] px-4 py-3 font-body text-xs leading-relaxed text-[#11111D]">
                  {statusNotice}
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-[#8656DB]/15 pt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-body text-sm font-medium italic text-[#77798A]">
            {contact.footerTagline}
          </p>
          <p className="font-heading text-xs font-semibold tracking-wider text-[#11111D]/75">
            {contact.copyright}
          </p>
        </footer>
      </div>
    </section>
  );
}
