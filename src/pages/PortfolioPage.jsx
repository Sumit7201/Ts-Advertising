import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionEyebrow from '../components/SectionEyebrow';
import PageMeta from '../components/PageMeta';
import { PORTFOLIO_FILTERS, PORTFOLIO_PROJECTS } from '../data/siteData';

export default function PortfolioPage({ onOpenProject, onOpenQuote }) {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  const isAll = activeFilter === 'All Projects';
  const filtered = isAll
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.filterCategory === activeFilter);

  const row1And2 = isAll ? filtered.slice(0, 4) : filtered;
  const row3 = isAll ? filtered.slice(4, 7) : [];

  const scrollToProjects = () => {
    const el = document.getElementById('portfolio-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white">
      <PageMeta
        title="Portfolio — TS-ADVERTISING"
        description="Explore curated branding, marketing, design, web development, and social media projects delivered by TS-Advertising."
        path="/portfolio"
      />
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-74px)] items-center overflow-hidden bg-white pb-6 pt-6 lg:pb-8 lg:pt-6">
        <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[36%_64%]">
            <div className="relative z-10 py-4 lg:py-8">
              <SectionEyebrow text="OUR PORTFOLIO" />

              <h1 className="mt-4 font-serif text-[33px] font-bold leading-[1.06] tracking-[-0.02em] text-brand-heading sm:text-[46px] xl:text-[50px]">
                Work That
                <br />
                Speaks for
                <br />
                <span className="italic text-brand-secondary">Our Creativity.</span>
              </h1>

              <p className="mt-4 max-w-[300px] text-[15px] leading-[1.55] text-brand-body">
                A curated selection of our creative work across multiple industries.
              </p>

              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-purple-pill mt-6 inline-flex h-[42px] items-center gap-2 rounded-full px-6 text-[13.5px] font-semibold"
              >
                <span>View Case Studies</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5" />
              </button>
            </div>

            <div className="relative lg:-mr-[5.5%]">
              <img
                src="/assets/portfolio-hero-merch.webp"
                alt="TS-Advertising purple branded shopping bag, packaging box, business card and coffee cup"
                width={669}
                height={283}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER BUTTONS */}
      <section id="portfolio-grid" className="bg-white pt-4 pb-6">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {PORTFOLIO_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`h-[38px] rounded-full px-6 text-[13px] font-semibold transition-all ${
                    active
                      ? 'btn-purple-pill'
                      : 'border border-brand-border bg-brand-lavender text-brand-heading hover:border-brand-primary/50 hover:text-brand-primary'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PORTFOLIO 7-CARD GRID */}
      <section className="bg-white pb-10 pt-2">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%] space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {row1And2.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                aspect="aspect-[16/8.6]"
                onOpen={() => onOpenProject(project)}
              />
            ))}
          </div>

          {row3.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {row3.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  aspect="aspect-[16/11.2]"
                  compact
                  onOpen={() => onOpenProject(project)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. BOTTOM PURPLE CTA BANNER */}
      <section className="bg-white pt-2 pb-2">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="cta-purple-banner flex flex-col items-center justify-between gap-5 rounded-[18px] px-7 py-5 text-white sm:flex-row lg:px-10">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <h2 className="font-serif text-[26px] font-bold leading-tight sm:text-[32px]">
                Have a Project in Mind?
              </h2>
              <span className="hidden sm:block h-10 w-[1px] bg-white/45" aria-hidden="true" />
              <p className="max-w-[240px] text-[14px] leading-snug text-white/90">
                Let&apos;s create something unique for your brand.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenQuote}
              className="group inline-flex h-[44px] flex-shrink-0 items-center gap-2 rounded-full bg-white px-7 text-[13.5px] font-bold text-brand-heading shadow-md transition-transform duration-200 hover:-translate-y-0.5"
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

function ProjectCard({ project, aspect, compact = false, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`animate-panel group relative ${aspect} w-full overflow-hidden rounded-[20px] text-left focus:outline-none`}
    >
      <img
        src={project.image}
        alt={project.title}
        width={compact ? 298 : 472}
        height={compact ? 215 : 250}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div
        className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-95"
        style={{
          background:
            'linear-gradient(to top, rgba(14, 10, 34, 0.9) 0%, rgba(14, 10, 34, 0.45) 45%, rgba(14, 10, 34, 0) 75%)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/85">
            {project.eyebrow}
          </span>
          <h2
            className={`mt-1 font-serif font-bold leading-tight text-white ${
              compact ? 'text-[20px] sm:text-[22px]' : 'text-[24px] sm:text-[26px]'
            }`}
          >
            {project.title}
          </h2>
          <p className="mt-0.5 text-[12.5px] text-white/85">{project.subtitle}</p>
        </div>

        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/80 text-white transition-all duration-200 group-hover:bg-white group-hover:text-brand-primary">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </button>
  );
}
