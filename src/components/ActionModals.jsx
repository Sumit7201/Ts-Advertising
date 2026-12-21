import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Phone, CheckCircle2, Play, Sparkles, Send } from 'lucide-react';
import { SERVICES_DROPDOWN, CONTACT_INFO } from '../data/siteData';

export function QuoteModal({ open, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', service: 'Digital Marketing', message: '' });
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setStatus('idle'), 200);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', service: 'Digital Marketing', message: '' });
    }, 600);
  };

  return (
    <div
      className="animate-modal-bg fixed inset-0 z-[100] flex items-center justify-center bg-[#100D26]/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-card relative w-full max-w-[490px] rounded-3xl border border-brand-border bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-brand-lavender text-brand-heading hover:text-brand-primary"
        >
          <X className="h-4 w-4" />
        </button>

        {status === 'success' ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-lavender text-brand-primary">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-serif text-[24px] font-bold text-brand-heading">
              Quote Request Received!
            </h3>
            <p className="mt-2 text-[14px] text-brand-body">
              Our strategy team will prepare your tailored proposal within 24 hours.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-purple-pill mt-6 inline-flex h-11 items-center gap-2 rounded-full px-7 text-[14px] font-semibold"
            >
              <span>Done</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <span className="section-eyebrow">GET STARTED</span>
            <h3 className="mt-1.5 font-serif text-[26px] font-bold text-brand-heading">
              Get a Free <span className="italic text-brand-secondary">Consultation</span>
            </h3>
            <p className="mt-1 text-[13.5px] text-brand-muted">
              Tell us about your brand goals and we&apos;ll create a custom advertising plan.
            </p>
            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-11 w-full rounded-xl border border-[#DFDAEC] px-4 text-[14px] text-brand-heading outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-11 w-full rounded-xl border border-[#DFDAEC] px-4 text-[14px] text-brand-heading outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                />
              </div>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="h-11 w-full rounded-xl border border-[#DFDAEC] bg-white px-4 text-[14px] text-brand-heading outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
              >
                {SERVICES_DROPDOWN.map((svc) => (
                  <option key={svc.id} value={svc.label}>
                    {svc.label}
                  </option>
                ))}
              </select>
              <textarea
                rows={3}
                placeholder="Tell us about your project requirements..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-xl border border-[#DFDAEC] px-4 py-3 text-[14px] text-brand-heading outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-purple-pill flex h-12 w-full items-center justify-center gap-2 rounded-full text-[14.5px] font-semibold"
              >
                <span>{status === 'submitting' ? 'Sending...' : 'Request Quote'}</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export function CallModal({ open, onClose }) {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setSubmitted(false), 200);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSubmitted(true);
    setName('');
    setPhone('');
  };

  return (
    <div
      className="animate-modal-bg fixed inset-0 z-[100] flex items-center justify-center bg-[#100D26]/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-card relative w-full max-w-[410px] rounded-3xl border border-brand-border bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close call modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-brand-lavender text-brand-heading hover:text-brand-primary"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-lavender text-brand-primary">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-serif text-[22px] font-bold text-brand-heading">
              Callback Scheduled!
            </h3>
            <p className="mt-2 text-[14px] text-brand-body">
              Our team will call you shortly, or reach us at{' '}
              <a href={CONTACT_INFO.phoneHref} className="font-semibold text-brand-primary">
                {CONTACT_INFO.phone}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-purple-pill mt-6 inline-flex h-11 items-center rounded-full px-7 text-[14px] font-semibold"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-lavender text-brand-primary">
              <Phone className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-serif text-[24px] font-bold text-brand-heading">
              Request a Call
            </h3>
            <p className="mt-1 text-[13.5px] text-brand-muted">
              Call us directly or leave your number for an instant callback.
            </p>
            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <input
                type="text"
                required
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#DFDAEC] px-4 text-[14px] text-brand-heading outline-none focus:border-brand-primary"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#DFDAEC] px-4 text-[14px] text-brand-heading outline-none focus:border-brand-primary"
              />
              <button
                type="submit"
                className="btn-purple-pill flex h-11 w-full items-center justify-center gap-2 rounded-full text-[14px] font-semibold"
              >
                <span>Call Me Back</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-4 text-center text-[13px] text-brand-body">
              Direct line:{' '}
              <a href={CONTACT_INFO.phoneHref} className="font-bold text-brand-primary hover:underline">
                {CONTACT_INFO.phone}
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export function ShowreelModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="animate-modal-bg fixed inset-0 z-[100] flex items-center justify-center bg-[#100D26]/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-card relative w-full max-w-[760px] overflow-hidden rounded-3xl bg-[#100D26] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close showreel"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-video w-full overflow-hidden">
          <img
            src="/assets/about-team.webp"
            alt="TS-Advertising Agency Showreel"
            className="h-full w-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#100D26] via-[#5624C8]/35 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary shadow-[0_0_40px_rgba(112,35,214,0.7)]">
              <Play className="h-7 w-7 fill-white text-white ml-0.5" />
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-[12px] font-semibold backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#D8C5FF]" />
              <span>TS-ADVERTISING • AGENCY SHOWREEL</span>
            </div>
            <h3 className="mt-3 font-serif text-[26px] font-bold sm:text-[32px]">
              Creative Campaigns That Build Brands
            </h3>
            <p className="mt-2 max-w-[440px] text-[14px] text-white/80">
              Outdoor hoardings, digital growth, packaging systems, and high-impact commercial films.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose, onRequestQuote }) {
  if (!project) return null;

  return (
    <div
      className="animate-modal-bg fixed inset-0 z-[100] flex items-center justify-center bg-[#100D26]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-card relative w-full max-w-[660px] overflow-hidden rounded-3xl border border-brand-border bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project popup"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-brand-heading shadow hover:text-brand-primary"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-brand-lavender">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <span className="section-eyebrow">{project.eyebrow}</span>
          <h3 className="mt-1.5 font-serif text-[28px] font-bold text-brand-heading">
            {project.title}
          </h3>
          <p className="mt-0.5 text-[13.5px] font-semibold text-brand-primary">{project.subtitle}</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-brand-body">{project.summary}</p>

          {project.results && (
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {project.results.map((r) => (
                <div
                  key={r}
                  className="rounded-xl border border-brand-border bg-brand-lavender px-3 py-2.5 text-center text-[12.5px] font-bold text-brand-primary"
                >
                  {r}
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote();
              }}
              className="btn-purple-pill inline-flex h-11 items-center gap-2 rounded-full px-6 text-[13.5px] font-semibold"
            >
              <span>Start Similar Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 items-center rounded-full border border-brand-border px-6 text-[13.5px] font-semibold text-brand-heading hover:border-brand-primary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
