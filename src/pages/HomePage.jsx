import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Play,
  Target,
  Users,
  Layers,
  Monitor,
  PenTool,
  Video,
  Search,
  Pencil,
  Rocket,
  BarChart3,
} from 'lucide-react';
import SectionEyebrow from '../components/SectionEyebrow';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import { HOME_SERVICES, HOME_SELECTED_WORK } from '../data/siteData';

function ChessKnightIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M8 21h8" />
      <path d="M7 18h10" />
      <path d="M9 18l1-4.5-2.5-1c-.8-.3-1.2-1.2-.8-2l1.8-3.8C9.3 5 11.1 4 13 4h1l1.2-1.5L16.5 4c1.6.5 2.5 2 2.5 3.7 0 2.5-1.5 4.3-3.5 5.3L16 18" />
      <circle cx="13" cy="7.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

const homeIconMap = {
  chess: ChessKnightIcon,
  monitor: Monitor,
  pentool: PenTool,
  video: Video,
};

export default function HomePage({ onOpenQuote, onOpenShowreel, onOpenProject }) {
  return (
    <div className="bg-white">
      <PageMeta
        title="TS-ADVERTISING — Creative Advertising Agency"
        description="We build brands through creative advertising, strategy, design, and digital marketing that turn ideas into real business growth."
        path="/"
      />
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-74px)] items-center overflow-hidden bg-white pb-10 pt-6 lg:pb-12 lg:pt-8">
        <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[40%_60%] lg:gap-4">
            {/* Left Copy */}
            <div>
              <SectionEyebrow text="CREATIVE ADVERTISING AGENCY" />

              <h1 className="mt-4 font-serif text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-brand-heading sm:text-[52px] xl:text-[58px]">
                We Build Brands
                <br />
                Through{' '}
                <span className="italic text-brand-secondary">Creative</span>
                <br />
                <span className="italic text-brand-secondary">Advertising.</span>
              </h1>

              <p className="mt-4 max-w-[395px] text-[15px] leading-[1.6] text-brand-body">
                Strategy, design and digital marketing that turn ideas into real business growth.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="btn-purple-pill inline-flex h-[44px] items-center gap-2.5 rounded-full px-6 text-[13.5px] font-semibold"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="btn-arrow h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenShowreel}
                  className="group inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-brand-heading transition-colors hover:text-brand-primary"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-primary/65 text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                    <Play className="h-3 w-3 fill-current ml-0.5" />
                  </span>
                  <span>Watch Showreel</span>
                </button>
              </div>
            </div>

            {/* Right: Giant TS Cutout Building + Stacked Vertical Words */}
            <div className="relative flex items-center justify-end gap-4 sm:gap-7">
              <div className="w-full max-w-[680px] xl:max-w-[740px]">
                <img
                  src="/assets/home-ts-hero.webp"
                  alt="Modern commercial advertising agency building inside TS logo mask"
                  width={466}
                  height={292}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="h-auto max-h-[calc(100svh-140px)] w-full object-contain"
                />
              </div>

              <div className="hidden sm:flex flex-col items-start gap-2.5 text-[10px] font-bold tracking-[0.26em] text-brand-heading uppercase flex-shrink-0">
                <span>BRANDING</span>
                <span>MARKETING</span>
                <span>CREATIVE</span>
                <span>GROWTH</span>
                <span className="mt-1 h-[1.5px] w-14 bg-brand-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MARKETING PLATFORMS BAR */}
      <section className="bg-white">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="flex flex-col items-start justify-between gap-4 border-y border-brand-border py-5 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4 flex-shrink-0">
              <span className="font-serif text-[20px] font-semibold italic text-brand-heading">
                Marketing Platforms
              </span>
              <span className="h-[1.5px] w-10 bg-brand-primary/70" />
            </div>

            <div className="grid w-full grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:flex lg:w-auto lg:items-center lg:gap-0">
              <a
                href="https://ads.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 lg:px-6 text-[14.5px] font-bold text-brand-heading transition-colors hover:text-brand-primary"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M5.6 19.5a2.4 2.4 0 0 1-2.1-3.6L9.7 5.1a2.4 2.4 0 1 1 4.2 2.4L7.7 18.3a2.4 2.4 0 0 1-2.1 1.2Zm12.8 0a2.4 2.4 0 0 1-2.1-1.2l-3.6-6.2a2.4 2.4 0 0 1 4.2-2.4l3.6 6.2a2.4 2.4 0 0 1-2.1 3.6Z" />
                </svg>
                <span>Google Ads</span>
              </a>

              <a
                href="https://www.meta.com/business/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 lg:border-l lg:border-[#DFDBE9] lg:px-6 text-[14.5px] font-bold text-brand-heading transition-colors hover:text-brand-primary"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="h-5 w-5" aria-hidden="true">
                  <path d="M7.5 16.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5c2.2 0 3.7 1.8 4.5 3.6.8-1.8 2.3-3.6 4.5-3.6 2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5c-2.3 0-3.8-1.9-4.5-3.8-.7 1.9-2.2 3.8-4.5 3.8z" />
                </svg>
                <span>Meta</span>
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 lg:border-l lg:border-[#DFDBE9] lg:px-6 text-[14.5px] font-bold text-brand-heading transition-colors hover:text-brand-primary"
              >
                <span className="inline-flex h-5 w-7 items-center justify-center rounded-[5px] bg-brand-heading text-white transition-colors group-hover:bg-brand-primary">
                  <Play className="h-2.5 w-2.5 fill-white ml-0.5" />
                </span>
                <span className="tracking-tight">YouTube</span>
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 lg:border-l lg:border-[#DFDBE9] lg:px-6 text-[14.5px] font-bold text-brand-heading transition-colors hover:text-brand-primary"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[18px] w-[18px]" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-0.5 lg:border-l lg:border-[#DFDBE9] lg:pl-6 text-[15px] font-extrabold text-brand-heading transition-colors hover:text-brand-primary"
              >
                <span>Linked</span>
                <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-[3px] bg-brand-heading text-[11px] font-bold text-white transition-colors group-hover:bg-brand-primary">
                  in
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section className="bg-white py-10 lg:py-12">
        <Reveal className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[44%_56%] lg:gap-12">
            <div>
              <img
                src="/assets/home-about-office.webp"
                alt="Modern TS-Advertising conference room interior with purple brand mark"
                width={411}
                height={219}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-contain"
              />
            </div>

            <div>
              <SectionEyebrow text="ABOUT US" />

              <h2 className="mt-3 font-serif text-[32px] font-bold leading-[1.12] tracking-[-0.015em] text-brand-heading sm:text-[38px]">
                A Creative Partner
                <br />
                for <span className="italic text-brand-secondary">Ambitious Brands.</span>
              </h2>

              <p className="mt-3.5 max-w-[540px] text-[14.5px] leading-[1.6] text-brand-body">
                TS-Advertising is a creative advertising agency that combines strategy, creativity
                and digital marketing to help brands grow, engage their audience and achieve
                measurable results.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 pt-2 sm:grid-cols-3 sm:gap-0">
                <div className="flex items-center gap-3 sm:pr-4">
                  <Target className="h-9 w-9 flex-shrink-0 stroke-[1.5] text-brand-primary" />
                  <span className="text-[13.5px] font-bold leading-snug text-brand-heading">
                    Strategy-Led
                    <br />
                    Approach
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:border-l sm:border-brand-border sm:px-4">
                  <Users className="h-9 w-9 flex-shrink-0 stroke-[1.5] text-brand-primary" />
                  <span className="text-[13.5px] font-bold leading-snug text-brand-heading">
                    Creative
                    <br />
                    Expertise
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:border-l sm:border-brand-border sm:pl-4">
                  <Layers className="h-9 w-9 flex-shrink-0 stroke-[1.5] text-brand-primary" />
                  <span className="text-[13.5px] font-bold leading-snug text-brand-heading">
                    Result-
                    <br />
                    Focused
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. OUR SERVICES SECTION */}
      <section className="bg-white">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="border-t border-brand-border py-10 lg:py-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr_1fr_1fr_1fr] lg:gap-0">
              <div className="lg:pr-6">
                <SectionEyebrow text="OUR SERVICES" />
                <h2 className="mt-3 font-serif text-[28px] font-bold leading-[1.12] text-brand-heading sm:text-[32px]">
                  Full-Spectrum
                  <br />
                  Advertising
                  <br />
                  <span className="italic text-brand-secondary">Solutions.</span>
                </h2>
              </div>

              {HOME_SERVICES.map((svc) => {
                const Icon = homeIconMap[svc.icon] || Monitor;
                return (
                  <Link
                    key={svc.num}
                    to={`/services#${svc.id}`}
                    className="group flex flex-col lg:border-l lg:border-brand-border lg:px-6 transition-colors"
                  >
                    <span className="font-serif text-[16px] font-bold text-brand-primary">
                      {svc.num}
                    </span>
                    <Icon className="mt-2 h-7 w-7 stroke-[1.6] text-brand-primary transition-transform group-hover:scale-105" />
                    <h3 className="mt-2.5 text-[15.5px] font-bold text-brand-heading group-hover:text-brand-primary transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.5] text-brand-muted">
                      {svc.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR WORK / SELECTED PROJECTS MOSAIC */}
      <section className="bg-white">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="border-t border-brand-border py-10 lg:py-12">
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[20%_80%] lg:gap-6">
              <div>
                <SectionEyebrow text="OUR WORK" />
                <h2 className="mt-3 font-serif text-[30px] font-bold leading-[1.1] text-brand-heading sm:text-[34px]">
                  Selected
                  <br />
                  <span className="italic text-brand-secondary">Projects.</span>
                </h2>
                <p className="mt-3 text-[13px] leading-[1.55] text-brand-muted">
                  A glimpse of the brands we&apos;ve helped grow through strategic and creative
                  advertising.
                </p>
                <Link
                  to="/portfolio"
                  className="group mt-5 inline-flex h-[40px] items-center gap-2 rounded-full border border-[#B5A8DF] bg-white px-5 text-[12.5px] font-semibold text-brand-heading transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="btn-arrow h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.35fr_1fr_0.86fr]">
                <button
                  type="button"
                  onClick={() => onOpenProject(HOME_SELECTED_WORK.rivermere)}
                  className="group relative h-[260px] overflow-hidden rounded-xl md:h-[296px] focus:outline-none"
                >
                  <img
                    src={HOME_SELECTED_WORK.rivermere.image}
                    alt="Rivermere Residences billboard"
                    width={301}
                    height={226}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </button>

                <div className="grid grid-rows-2 gap-3 h-[260px] md:h-[296px]">
                  <button
                    type="button"
                    onClick={() => onOpenProject(HOME_SELECTED_WORK.dailyBean)}
                    className="group relative overflow-hidden rounded-xl focus:outline-none"
                  >
                    <img
                      src={HOME_SELECTED_WORK.dailyBean.image}
                      alt="The Daily Bean coffee packaging"
                      width={235}
                      height={121}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </button>
                  <div className="grid grid-cols-[1fr_1.22fr] gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenProject(HOME_SELECTED_WORK.tote)}
                      className="group relative overflow-hidden rounded-xl focus:outline-none"
                    >
                      <img
                        src={HOME_SELECTED_WORK.tote.image}
                        alt="TS-Advertising tote bag"
                        width={125}
                        height={96}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenProject(HOME_SELECTED_WORK.healthcare)}
                      className="group relative overflow-hidden rounded-xl focus:outline-none"
                    >
                      <img
                        src={HOME_SELECTED_WORK.healthcare.image}
                        alt="HealthCare+ outdoor billboard"
                        width={162}
                        height={96}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProject(HOME_SELECTED_WORK.vella)}
                  className="group relative h-[260px] overflow-hidden rounded-xl md:h-[296px] focus:outline-none"
                >
                  <img
                    src={HOME_SELECTED_WORK.vella.image}
                    alt="Vella fashion mobile website"
                    width={184}
                    height={226}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR PROCESS SECTION */}
      <section className="bg-white">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="border-t border-brand-border py-10 lg:py-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[26%_74%]">
              <div>
                <SectionEyebrow text="OUR PROCESS" />
                <h2 className="mt-3 font-serif text-[26px] font-bold leading-[1.15] text-brand-heading sm:text-[29px]">
                  A Simple, Strategic
                  <br />
                  Process <span className="italic text-brand-secondary">That Works.</span>
                </h2>
              </div>

              <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
                <div
                  className="pointer-events-none hidden sm:block absolute left-[13%] right-[13%] top-[23px] h-[1.5px] bg-[#C8B9EE]"
                  aria-hidden="true"
                />
                {[
                  { Icon: Search, title: 'Discover', desc: 'Understand your brand, goals & audience.' },
                  { Icon: Pencil, title: 'Strategize', desc: 'Create a focused, result-driven plan.' },
                  { Icon: Rocket, title: 'Create', desc: 'Design & produce impactful campaigns.' },
                  { Icon: BarChart3, title: 'Grow', desc: 'Track, optimize and scale for better results.' },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="relative text-center">
                    <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#B09BE5] bg-white text-brand-primary">
                      <Icon className="h-5 w-5 stroke-[1.7]" />
                    </div>
                    <h3 className="mt-3 text-[14.5px] font-bold text-brand-heading">{title}</h3>
                    <p className="mt-1 text-[11.5px] leading-[1.45] text-brand-muted">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BOTTOM LAVENDER CTA BANNER */}
      <section className="bg-white pb-4 pt-2">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center overflow-hidden rounded-2xl border border-[#EAE5F5] bg-brand-lavender lg:grid-cols-[28%_40%_32%]">
            <div className="relative h-[165px] lg:h-[180px] overflow-hidden">
              <img
                src="/assets/home-cta-building.webp"
                alt="TS-Advertising illuminated office building"
                width={255}
                height={123}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                style={{ clipPath: 'polygon(0 0, 100% 0, 82% 100%, 0 100%)' }}
              />
            </div>

            <div className="px-6 py-5 lg:px-8">
              <span className="section-eyebrow block text-[10.5px]">LET&apos;S CREATE TOGETHER</span>
              <h2 className="mt-1.5 font-serif text-[32px] font-bold leading-[1.08] text-brand-heading sm:text-[36px]">
                Ready to Grow
                <br />
                <span className="italic text-brand-secondary">Your Brand?</span>
              </h2>
            </div>

            <div className="flex flex-col items-start px-6 pb-6 lg:border-l lg:border-[#DFD8F1] lg:px-8 lg:py-6">
              <p className="text-[13.5px] leading-[1.5] text-brand-body">
                Let&apos;s turn your ideas into a powerful advertising strategy.
              </p>
              <button
                type="button"
                onClick={onOpenQuote}
                className="btn-purple-pill mt-4 inline-flex h-[42px] items-center gap-2 rounded-full px-6 text-[13px] font-semibold"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
