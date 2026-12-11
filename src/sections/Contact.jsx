import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { profileData } from '../data/profile';
import MagneticButton from '../components/MagneticButton';
import { scrollReveal } from '../utils/motion';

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
      className="relative border-t border-[#211D1A]/8 bg-[#FAF8F5] pt-24 pb-12 lg:pt-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — CONTACT DETAILS */}
          <motion.div
            {...(shouldReduceMotion ? {} : scrollReveal(0))}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FBE8E1] px-4 py-1.5 text-xs font-semibold text-[#EB603D]">
                Get In Touch
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#211D1A]">
                {contact.heading}
              </h2>
              <p className="text-lg sm:text-xl font-bold text-[#F36C43]">
                {contact.supportingStatement}
              </p>
              <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#817A73]">
                {contact.description}
              </p>
            </div>

            <div className="space-y-4">
              {/* EMAIL */}
              <div className="glass-warm-card rounded-2xl p-5 transition-all duration-300">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EB603D]">
                    EMAIL
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE8E1] px-3 py-1 text-xs font-semibold text-[#EB603D] transition-colors hover:bg-[#F36C43] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43]"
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
                  className="mt-2 inline-flex items-center gap-2 break-all text-sm sm:text-base font-bold text-[#211D1A] transition-colors hover:text-[#EB603D]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F36C43]" />
                  <span>{contact.email}</span>
                </a>
              </div>

              {/* LINKEDIN */}
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-warm-card group block rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EB603D]">
                    LINKEDIN
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#817A73] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F36C43]" />
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm sm:text-base font-bold text-[#211D1A] break-all">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#F36C43]" />
                  <span className="truncate">{contact.linkedin}</span>
                </div>
              </a>

              {/* GITHUB */}
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-warm-card group block rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EB603D]">
                    GITHUB
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#817A73] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F36C43]" />
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm sm:text-base font-bold text-[#211D1A] break-all">
                  <Github className="h-4 w-4 shrink-0 text-[#F36C43]" />
                  <span className="truncate">{contact.github}</span>
                </div>
              </a>
            </div>

            <div>
              <MagneticButton>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-3 rounded-full bg-[#F36C43] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-coral-glow transition-all duration-300 hover:bg-[#EB603D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43] focus-visible:ring-offset-2"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Direct Email</span>
                </a>
              </MagneticButton>
            </div>
          </motion.div>

          {/* RIGHT — VALIDATED EMAIL COMPOSER FORM */}
          <motion.div
            {...(shouldReduceMotion ? {} : scrollReveal(0.1))}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-warm-card rounded-3xl p-6 sm:p-8 shadow-warm-float space-y-5"
            >
              <div className="space-y-1">
                <h3 className="font-display text-sm font-bold tracking-[0.1em] text-[#211D1A]">
                  DRAFT A MESSAGE
                </h3>
                <p className="text-xs text-[#817A73]">
                  Validates your message and opens it in your email client addressed to Prasanna.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-[#211D1A] mb-2"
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
                  className="w-full rounded-2xl border border-[#211D1A]/10 bg-[#FAF8F5] px-4 py-3 text-sm text-[#211D1A] placeholder-[#817A73] outline-none transition-colors focus:border-[#F36C43] focus:bg-white"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-[#EB603D]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-[#211D1A] mb-2"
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
                  className="w-full rounded-2xl border border-[#211D1A]/10 bg-[#FAF8F5] px-4 py-3 text-sm text-[#211D1A] placeholder-[#817A73] outline-none transition-colors focus:border-[#F36C43] focus:bg-white"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-[#EB603D]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-[#211D1A] mb-2"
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
                  className="w-full resize-none rounded-2xl border border-[#211D1A]/10 bg-[#FAF8F5] px-4 py-3 text-sm text-[#211D1A] placeholder-[#817A73] outline-none transition-colors focus:border-[#F36C43] focus:bg-white"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-[#EB603D]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#F36C43] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-coral-glow transition-all duration-300 hover:bg-[#EB603D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43] focus-visible:ring-offset-2"
              >
                <Send className="h-4 w-4" />
                <span>Open in Email Client</span>
              </button>

              {statusNotice && (
                <p className="rounded-2xl border border-[#F36C43]/25 bg-[#FBE8E1]/55 px-4 py-3 text-xs leading-relaxed text-[#211D1A]">
                  {statusNotice}
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Clean Footer (No Krishna logo, no extra sections) */}
        <footer className="mt-20 border-t border-[#211D1A]/8 pt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-medium italic text-[#817A73]">
            {contact.footerTagline}
          </p>
          <p className="font-display text-xs font-semibold tracking-wider text-[#211D1A]/75">
            {contact.copyright}
          </p>
        </footer>
      </div>
    </section>
  );
}
