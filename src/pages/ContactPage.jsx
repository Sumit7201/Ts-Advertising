import React, { useState, useRef } from 'react';
import { User, Mail, MessageCircle, Phone, MapPin, ArrowRight, Lock, CheckCircle2, Plus, Minus, Maximize2 } from 'lucide-react';
import SectionEyebrow from '../components/SectionEyebrow';
import PageMeta from '../components/PageMeta';
import { CONTACT_INFO } from '../data/siteData';

export default function ContactPage({ onOpenQuote }) {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');
  const [mapZoom, setMapZoom] = useState(1);
  const lastSubmitRef = useRef(0);

  const scrollToForm = () => {
    const el = document.getElementById('contact-form-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setError('');

    // Silent honeypot protection against automated bots
    if (form.website.trim()) {
      setStatus('success');
      return;
    }

    // Client-side rate limit (10s cooldown between submissions)
    const now = Date.now();
    if (now - lastSubmitRef.current < 10000) {
      setError('Please wait a few seconds before sending another message.');
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in Full Name, Email Address, and Your Message.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }

    lastSubmitRef.current = now;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '', website: '' });
    }, 550);
  };

  return (
    <div className="bg-white">
      <PageMeta
        title="Contact Us — TS-ADVERTISING"
        description="Get in touch with TS-Advertising at SVIT Road, Balaghat, Madhya Pradesh. Call +91 98765 43210 or email info@ts-advertising.in."
        path="/contact"
      />
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-74px)] items-center overflow-hidden bg-white pb-6 pt-6 lg:pb-8 lg:pt-8">
        <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[44%_56%]">
            <div>
              <SectionEyebrow text="CONTACT US" />

              <h1 className="mt-4 font-sans text-[33px] font-extrabold leading-[1.08] tracking-[-0.025em] text-brand-heading sm:text-[46px] xl:text-[50px]">
                Let&apos;s Talk About
                <br />
                Your <span className="text-brand-secondary">Next Project.</span>
              </h1>

              <p className="mt-4 max-w-[390px] text-[15px] leading-[1.55] text-brand-body">
                Have an idea, requirement or business goal? Get in touch and our team will help you
                turn it into a real solution.
              </p>

              <button
                type="button"
                onClick={scrollToForm}
                className="btn-purple-pill mt-6 inline-flex h-[44px] items-center gap-2.5 rounded-xl px-7 text-[14px] font-semibold"
              >
                <span>Start a Project</span>
                <ArrowRight className="btn-arrow h-4 w-4" />
              </button>
            </div>

            <div className="flex justify-center lg:justify-end">
              <img
                src="/assets/contact-hero-illustration.webp"
                alt="Customer support representative working on TS-Advertising laptop"
                width={610}
                height={298}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="h-auto w-full max-w-[580px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTACT FORM & GET IN TOUCH SECTION */}
      <section id="contact-form-section" className="bg-white py-6 lg:py-8">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
            {/* LEFT COLUMN: Send Us a Message Card */}
            <div className="rounded-[20px] border border-[#E2DDF0] bg-white p-6 sm:p-8">
              <h2 className="font-sans text-[28px] font-extrabold text-brand-heading">
                Send Us a Message
              </h2>
              <p className="mt-1 text-[14px] text-brand-body">
                Fill in the details below and we&apos;ll get back to you soon.
              </p>

              {status === 'success' ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-lavender text-brand-primary">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-sans text-[22px] font-bold text-brand-heading">
                    Message Sent Successfully!
                  </h3>
                  <p className="mt-2 text-[14px] text-brand-body">
                    Thank you for reaching out. Our team will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn-purple-pill mt-6 inline-flex h-11 items-center gap-2 rounded-xl px-7 text-[14px] font-semibold"
                  >
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                  {/* Hidden honeypot field */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <div>
                    <label className="mb-1.5 block text-[13px] font-bold text-brand-heading">
                      Full Name <span className="text-brand-primary">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-primary" />
                      <input
                        type="text"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="h-[44px] w-full rounded-xl border border-[#DFDAEC] bg-white pl-10 pr-4 text-[14px] text-brand-heading placeholder:text-[#66617B] outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[13px] font-bold text-brand-heading">
                      Email Address <span className="text-brand-primary">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-primary" />
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="h-[44px] w-full rounded-xl border border-[#DFDAEC] bg-white pl-10 pr-4 text-[14px] text-brand-heading placeholder:text-[#66617B] outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[13px] font-bold text-brand-heading">
                      Your Message <span className="text-brand-primary">*</span>
                    </label>
                    <div className="relative">
                      <MessageCircle className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-brand-primary" />
                      <textarea
                        rows={4}
                        placeholder="Tell us about your project, goals or requirements..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full rounded-xl border border-[#DFDAEC] bg-white pl-10 pr-4 py-3 text-[14px] text-brand-heading placeholder:text-[#66617B] outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="rounded-xl bg-red-50 px-3.5 py-2 text-[13px] font-medium text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-purple-pill flex h-[48px] w-full items-center justify-center gap-2 rounded-xl text-[14.5px] font-semibold disabled:opacity-70"
                  >
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 pt-1 text-[12px] text-brand-muted">
                    <Lock className="h-3.5 w-3.5 text-brand-primary" />
                    <span>Your information is secure and will never be shared.</span>
                  </p>
                </form>
              )}
            </div>

            {/* RIGHT COLUMN: Get in Touch + Interactive Map */}
            <div className="pt-1">
              <h2 className="font-sans text-[28px] font-extrabold text-brand-heading">
                Get in Touch
              </h2>
              <p className="mt-1 text-[14px] text-brand-body">
                Reach out to us directly through the details below.
              </p>

              <div className="mt-5 space-y-4">
                <a href={CONTACT_INFO.phoneHref} className="group flex items-center gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-[#DFD8F2] bg-brand-lavender text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-bold text-brand-heading">Call Us</span>
                    <span className="block text-[13.5px] text-brand-body group-hover:text-brand-primary">
                      {CONTACT_INFO.phone}
                    </span>
                  </span>
                </a>

                <a href={CONTACT_INFO.emailHref} className="group flex items-center gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-[#DFD8F2] bg-brand-lavender text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-bold text-brand-heading">Email Us</span>
                    <span className="block text-[13.5px] text-brand-body group-hover:text-brand-primary">
                      {CONTACT_INFO.email}
                    </span>
                  </span>
                </a>

                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-[#DFD8F2] bg-brand-lavender text-brand-primary">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[14.5px] font-bold text-brand-heading">
                      Visit Our Office
                    </span>
                    <span className="block text-[13.5px] text-brand-body">
                      {CONTACT_INFO.fullAddress}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="font-sans text-[18px] font-extrabold text-brand-heading">
                  Find Us on Map
                </h3>
                <div className="relative mt-3 h-[210px] overflow-hidden rounded-2xl border border-brand-border bg-[#EEF2EF]">
                  <img
                    src="/assets/contact-map.webp"
                    alt="Map showing SVIT Road, Balaghat, Madhya Pradesh"
                    width={474}
                    height={209}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out"
                    style={{ transform: `scale(${mapZoom})` }}
                  />
                  {/* Interactive Map Overlay Controls */}
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=SVIT+Road+Balaghat+Madhya+Pradesh+481001"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open SVIT Road, Balaghat in Google Maps"
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-white/95 text-brand-heading shadow hover:text-brand-primary"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </a>
                  <div className="absolute bottom-3 right-3 flex flex-col overflow-hidden rounded-md bg-white/95 shadow">
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
                      aria-label="Zoom in map"
                      className="flex h-7 w-7 items-center justify-center border-b border-gray-200 text-brand-heading hover:bg-brand-lavender"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
                      aria-label="Zoom out map"
                      className="flex h-7 w-7 items-center justify-center text-brand-heading hover:bg-brand-lavender"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BOTTOM PURPLE GRADIENT CTA BANNER */}
      <section className="bg-white pt-4 pb-2">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="cta-purple-banner flex flex-col items-center justify-between gap-5 rounded-[18px] px-7 py-5 text-white sm:flex-row lg:px-10">
            <div className="flex items-center gap-6">
              <img
                src="/assets/ts-logo-mark-white.webp"
                alt="TS-Advertising white mark"
                width={430}
                height={316}
                loading="lazy"
                decoding="async"
                className="h-11 w-auto flex-shrink-0 object-contain"
              />
              <span className="hidden sm:block h-12 w-[1px] bg-white/45" aria-hidden="true" />
              <div>
                <h2 className="font-sans text-[24px] font-extrabold leading-tight sm:text-[26px]">
                  Ready to Grow Your Brand?
                </h2>
                <p className="mt-0.5 text-[13.5px] text-white/85">
                  Let&apos;s discuss your goals and create a solution that works for you.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenQuote}
              className="group inline-flex h-[44px] flex-shrink-0 items-center gap-2 rounded-xl bg-white px-6 text-[13.5px] font-bold text-brand-primary shadow-md transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Start a Project</span>
              <ArrowRight className="btn-arrow h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
