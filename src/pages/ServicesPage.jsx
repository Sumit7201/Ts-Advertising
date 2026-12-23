import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Search,
  Lightbulb,
  Rocket,
  BarChart3,
  Target,
  Layers,
  Users,
  Award,
  CheckCircle2,
  X,
} from 'lucide-react';
import SectionEyebrow from '../components/SectionEyebrow';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import { CORE_SERVICES } from '../data/siteData';

export default function ServicesPage({ onOpenQuote }) {
  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
    if (!activeService) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeService]);

  return (
    <div className="bg-white">
      <PageMeta
        title="Services — TS-ADVERTISING"
        description="Explore our core services: Digital Marketing, Branding & Identity, Creative Design, Website Development, Social Media Management, and Campaign Management."
        path="/services"
      />
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-74px)] items-center overflow-hidden bg-white pb-6 pt-6 lg:pb-8 lg:pt-6">
        <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[40%_60%]">
            <div className="relative z-10 py-4 lg:py-8">
              <SectionEyebrow text="OUR SERVICES" />

              <h1 className="mt-4 font-serif text-[33px] font-bold leading-[1.06] tracking-[-0.02em] text-brand-heading sm:text-[46px] xl:text-[50px]">
                Creative Solutions
                <br />
                for Your Brand
                <br />
                <span className="italic text-brand-secondary">Growth.</span>
              </h1>

              <p className="mt-4 max-w-[340px] text-[15px] leading-[1.55] text-brand-body">
                Strategy, design and digital marketing that create real business impact.
              </p>

              <button
                type="button"
                onClick={onOpenQuote}
                className="btn-purple-pill mt-6 inline-flex h-[44px] items-center gap-2 rounded-full px-7 text-[13.5px] font-semibold"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5" />
              </button>
            </div>

            <div className="relative lg:-mr-[5.5%]">
              <img
                src="/assets/services-hero-3d.webp"
                alt="3D composition with Greek bust, purple TS sculpture, archery target, lightbulb, and plant"
                width={654}
                height={281}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE SERVICES 3x2 GRID */}
      <section className="bg-white py-6 lg:py-8">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="text-center">
            <SectionEyebrow text="WHAT WE OFFER" centered />
            <h2 className="mt-2.5 font-serif text-[34px] font-bold leading-tight text-brand-heading sm:text-[38px]">
              Our Core <span className="italic text-brand-secondary">Services</span>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={idx * 45}>
                <div
                  id={svc.id}
                  onClick={() => setActiveService(svc)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveService(svc);
                  }}
                  className="group relative flex min-h-[195px] h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] border border-brand-border bg-[#F8F7FC] p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-[0_12px_32px_rgba(86,36,200,0.09)]"
                >
                  <div className="relative z-10 max-w-[54%]">
                    <h3 className="whitespace-pre-line font-serif text-[21px] font-bold leading-[1.12] text-brand-heading">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.45] text-brand-muted">
                      {svc.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-4">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-primary/65 bg-white text-brand-primary transition-colors duration-200 group-hover:bg-brand-primary group-hover:text-white">
                      <ArrowRight className="btn-arrow h-4 w-4" />
                    </span>
                  </div>

                  <img
                    src={svc.image}
                    alt={svc.title.replace('\n', ' ')}
                    width={140}
                    height={160}
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute bottom-1 right-2 h-[84%] w-auto max-w-[50%] object-contain object-right-bottom transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR PROCESS SECTION */}
      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="text-center">
            <SectionEyebrow text="OUR PROCESS" centered />
            <h2 className="mt-2.5 font-serif text-[32px] font-bold leading-tight text-brand-heading sm:text-[36px]">
              A Simple &amp; <span className="italic text-brand-secondary">Proven Process</span>
            </h2>
          </div>

          <div className="relative mx-auto mt-8 grid max-w-[980px] grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
            <div
              className="pointer-events-none hidden sm:block absolute left-[13%] right-[13%] top-6 h-[1.5px] bg-[#C6B7EE]"
              aria-hidden="true"
            />
            {[
              { Icon: Search, title: 'Discover', desc: 'Understand your goals.' },
              { Icon: Lightbulb, title: 'Strategize', desc: 'Build the right plan.' },
              { Icon: Rocket, title: 'Execute', desc: 'Bring ideas to life.' },
              { Icon: BarChart3, title: 'Grow', desc: 'Measure and scale.' },
            ].map(({ Icon, title, desc }, idx) => (
              <div key={title} className="relative text-center">
                {idx > 0 && (
                  <span
                    className="hidden sm:block absolute -left-2 top-[20px] h-2 w-2 rounded-full bg-brand-primary"
                    aria-hidden="true"
                  />
                )}
                <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-white shadow-sm">
                  <Icon className="h-5 w-5 stroke-[1.9]" />
                </div>
                <h3 className="mt-3 text-[15px] font-bold text-brand-heading">{title}</h3>
                <p className="mt-0.5 text-[12.5px] text-brand-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US LAVENDER BANNER */}
      <section className="bg-white py-3">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-6 rounded-[18px] bg-brand-lavender px-6 py-5 lg:grid-cols-[1.25fr_1fr_1fr_1fr_1fr] lg:gap-0 lg:px-8">
            <div className="lg:pr-6">
              <span className="section-eyebrow block text-[10.5px]">WHY CHOOSE US</span>
              <h2 className="mt-1 font-serif text-[26px] font-bold leading-[1.08] text-brand-heading sm:text-[28px]">
                Your Growth
                <br />
                <span className="italic text-brand-secondary">Partner.</span>
              </h2>
            </div>

            {[
              { Icon: Target, label: 'Strategy First' },
              { Icon: Layers, label: 'Creative Execution' },
              { Icon: Users, label: 'Dedicated Support' },
              { Icon: Award, label: 'Result Oriented' },
            ].map(({ Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center py-2 text-center lg:border-l lg:border-[#DFD8F1]"
              >
                <Icon className="h-8 w-8 stroke-[1.6] text-brand-primary" />
                <span className="mt-2 text-[13px] font-bold text-brand-heading">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BOTTOM PURPLE GRADIENT CTA BANNER */}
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
              <span className="hidden sm:block h-11 w-[1px] bg-white/45" aria-hidden="true" />
              <h2 className="font-serif text-[24px] font-bold leading-[1.15] sm:text-[28px]">
                Let&apos;s Create Something
                <br />
                <span className="italic font-semibold">Great for Your Brand.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenQuote}
              className="group inline-flex h-[44px] flex-shrink-0 items-center gap-2 rounded-full bg-white px-7 text-[13.5px] font-bold text-brand-heading shadow-md transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Get a Free Consultation</span>
              <ArrowRight className="btn-arrow h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Service Details Popup */}
      {activeService && (
        <div
          className="animate-modal-bg fixed inset-0 z-[100] flex items-center justify-center bg-[#100D26]/55 p-4 backdrop-blur-sm"
          onClick={() => setActiveService(null)}
        >
          <div
            className="animate-modal-card relative w-full max-w-[520px] rounded-3xl border border-brand-border bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close service details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-brand-lavender text-brand-heading hover:text-brand-primary"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-5">
              <img
                src={activeService.image}
                alt={activeService.title.replace('\n', ' ')}
                className="h-20 w-20 object-contain"
              />
              <div>
                <h3 className="font-serif text-[25px] font-bold text-brand-heading">
                  {activeService.title.replace('\n', ' ')}
                </h3>
                <p className="mt-1 text-[14px] text-brand-muted">{activeService.description}</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {activeService.deliverables.map((item) => (
                <div key={item} className="flex items-center gap-2 text-[13.5px] font-medium text-brand-heading">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-brand-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveService(null);
                onOpenQuote();
              }}
              className="btn-purple-pill mt-6 inline-flex h-11 items-center gap-2 rounded-full px-7 text-[13.5px] font-semibold"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
