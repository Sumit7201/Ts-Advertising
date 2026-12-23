import React from 'react';
import { ArrowRight, Target, Eye, Lightbulb, Handshake, Users, BarChart3, Check } from 'lucide-react';
import SectionEyebrow from '../components/SectionEyebrow';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';

export default function AboutPage({ onOpenQuote }) {
  const scrollToStory = () => {
    const el = document.getElementById('our-story');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="bg-white">
      <PageMeta
        title="About Us — TS-ADVERTISING"
        description="Learn about TS-Advertising, our story, mission, vision, values, and the creative team helping brands grow with purpose."
        path="/about"
      />
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-74px)] items-center overflow-hidden bg-white pb-8 pt-6 lg:pb-10 lg:pt-8">
        <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[44%_56%]">
            <div className="relative z-10 py-4 lg:py-8">
              <SectionEyebrow text="ABOUT US" />

              <h1 className="mt-4 font-serif text-[33px] font-bold leading-[1.08] tracking-[-0.02em] text-brand-heading sm:text-[46px] xl:text-[52px]">
                A Creative Advertising
                <br />
                Agency for
                <br />
                <span className="italic text-brand-secondary">Brand Growth.</span>
              </h1>

              <button
                type="button"
                onClick={scrollToStory}
                className="btn-purple-pill mt-7 inline-flex h-[42px] items-center gap-2 rounded-full px-7 text-[13.5px] font-semibold"
              >
                <span>Our Story</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5" />
              </button>
            </div>

            <div className="relative lg:-mr-[5.5%]">
              <img
                src="/assets/about-hero-desk.webp"
                alt="Creative agency workspace with TS tablet, coffee mug, and Branding Marketing Strategy books"
                width={689}
                height={266}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section id="our-story" className="bg-white py-6 lg:py-8">
        <Reveal className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[48%_52%] lg:gap-12">
            <div className="overflow-hidden rounded-[20px]">
              <img
                src="/assets/about-story-sketch.webp"
                alt="Sketchbook with pencil drawing of TS logo, camera, pen, and purple swatches"
                width={443}
                height={205}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>

            <div>
              <SectionEyebrow text="OUR STORY" />

              <h2 className="mt-3 font-serif text-[34px] font-bold leading-[1.12] text-brand-heading sm:text-[40px]">
                Building Brands
                <br />
                with <span className="italic text-brand-secondary">Purpose.</span>
              </h2>

              <p className="mt-4 max-w-[490px] text-[15px] leading-[1.6] text-brand-body">
                TS-Advertising is a creative advertising agency that helps businesses build strong
                brands through strategy, design, and digital marketing.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. MISSION AND VISION BANNER */}
      <section className="bg-white py-5">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 gap-6 rounded-[20px] bg-brand-lavender px-7 py-6 md:grid-cols-2 md:gap-0">
            <div className="flex items-center gap-5 md:justify-center md:pr-8">
              <Target className="h-11 w-11 flex-shrink-0 stroke-[1.5] text-brand-primary" />
              <div>
                <h2 className="font-serif text-[23px] font-bold text-brand-heading">Our Mission</h2>
                <p className="text-[14px] text-brand-body">Create meaningful brand impact.</p>
              </div>
            </div>

            <div className="flex items-center gap-5 md:justify-center md:border-l md:border-[#DDD7EF] md:pl-8">
              <Eye className="h-11 w-11 flex-shrink-0 stroke-[1.5] text-brand-primary" />
              <div>
                <h2 className="font-serif text-[23px] font-bold text-brand-heading">Our Vision</h2>
                <p className="text-[14px] text-brand-body">Be a trusted creative partner.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR VALUES SECTION */}
      <section className="bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[24%_1fr_1fr_1fr_1fr] lg:gap-0">
            <div className="lg:pr-6">
              <SectionEyebrow text="OUR VALUES" />
              <h2 className="mt-2 font-serif text-[30px] font-bold leading-[1.1] text-brand-heading sm:text-[34px]">
                What
                <br />
                <span className="italic text-brand-secondary">Drives Us.</span>
              </h2>
            </div>

            {[
              { Icon: Lightbulb, title: 'Creativity' },
              { Icon: Handshake, title: 'Integrity' },
              { Icon: Users, title: 'People First' },
              { Icon: BarChart3, title: 'Growth' },
            ].map(({ Icon, title }) => (
              <div
                key={title}
                className="flex flex-col items-center justify-center py-2 text-center lg:border-l lg:border-[#E8E5EF]"
              >
                <Icon className="h-9 w-9 stroke-[1.6] text-brand-primary" />
                <span className="mt-2.5 text-[15px] font-bold text-brand-heading">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US SECTION */}
      <section className="bg-white">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-8 border-t border-brand-border py-8 lg:grid-cols-[44%_29%_27%] lg:gap-6">
            <div className="overflow-hidden rounded-[20px]">
              <img
                src="/assets/about-moodboard.webp"
                alt="Creative brand moodboard with TS logo and color swatches"
                width={407}
                height={165}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="lg:pl-2">
              <SectionEyebrow text="WHY CHOOSE US" />
              <h2 className="mt-2.5 font-serif text-[28px] font-bold leading-[1.12] text-brand-heading sm:text-[32px]">
                A Strategic
                <br />
                <span className="italic text-brand-secondary">Creative Partner.</span>
              </h2>
            </div>

            <ul className="space-y-3 lg:border-l lg:border-brand-border lg:pl-7">
              {[
                'Strategy-Driven',
                'Original Ideas',
                'Multi-Platform Expertise',
                'Result-Oriented',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[14.5px] font-medium text-brand-heading">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. OUR TEAM SECTION */}
      <section className="bg-white">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="grid grid-cols-1 items-center gap-8 border-t border-brand-border py-8 lg:grid-cols-[31%_69%]">
            <div>
              <SectionEyebrow text="OUR TEAM" />
              <h2 className="mt-2.5 font-serif text-[30px] font-bold leading-[1.12] text-brand-heading sm:text-[34px]">
                The People
                <br />
                Behind the <span className="italic text-brand-secondary">Ideas.</span>
              </h2>
            </div>

            <div className="overflow-hidden rounded-[20px]">
              <img
                src="/assets/about-team.webp"
                alt="Creative professionals collaborating in modern TS-Advertising studio"
                width={620}
                height={154}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. BOTTOM PURPLE GRADIENT CTA BANNER */}
      <section className="bg-white pt-2 pb-2">
        <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
          <div className="cta-purple-banner flex flex-col items-center justify-between gap-5 rounded-[18px] px-7 py-5 text-white sm:flex-row lg:px-10">
            <div className="flex items-center gap-6">
              <img
                src="/assets/ts-logo-mark-white.webp"
                alt="TS-Advertising white logo"
                width={430}
                height={316}
                loading="lazy"
                decoding="async"
                className="h-11 w-auto flex-shrink-0 object-contain"
              />
              <span className="hidden sm:block h-11 w-[1px] bg-white/45" aria-hidden="true" />
              <h2 className="font-serif text-[25px] font-bold leading-tight sm:text-[30px]">
                Let&apos;s Build Your Brand <span className="italic font-semibold">Together.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenQuote}
              className="group inline-flex h-[44px] flex-shrink-0 items-center gap-2 rounded-full bg-white px-7 text-[13.5px] font-bold text-brand-heading shadow-md transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Get in Touch</span>
              <ArrowRight className="btn-arrow h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
