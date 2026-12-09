import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import {
  BUNDLED_MEDIA,
  HOME_TESTIMONIALS,
  PageId,
  PathwayType,
  ProgramId,
  TRAINING_PROGRAMS,
} from '../data/clinicData';

interface HomeViewProps {
  selectedPathway: PathwayType;
  onSelectPathway: (pathway: PathwayType) => void;
  onNavigate: (page: PageId, programId?: ProgramId) => void;
  onStartBookingWithPreset: (preset: {
    ageGroup?: string;
    primaryGoal?: string;
    sessionType?: '3RM & Movement Screening' | '1-on-1 Mentoring' | 'Group Squad';
  }) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  selectedPathway,
  onSelectPathway,
  onNavigate,
  onStartBookingWithPreset,
}) => {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState<number>(0);

  const currentTestimonial = HOME_TESTIMONIALS[activeTestimonialIdx] || HOME_TESTIMONIALS[0];

  const handlePrevTestimonial = () => {
    setActiveTestimonialIdx((prev) =>
      prev === 0 ? HOME_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIdx((prev) => (prev + 1) % HOME_TESTIMONIALS.length);
  };

  const shortPrograms: {
    id: ProgramId;
    title: string;
    tag: string;
    description: string;
  }[] = [
    {
      id: 'senior-strength',
      title: 'Senior Pre-Season & 3RM Strength',
      tag: 'Senior & Colts (17+)',
      description: 'Heavy 3RM compound power paired with turf MAS running intervals.',
    },
    {
      id: 'junior-pathway',
      title: 'Junior Pathway & Kicking Lab',
      tag: 'U14 – U18 Juniors',
      description: '240fps kicking biomechanics and growth-safe strength coaching.',
    },
    {
      id: 'bulletproof-limb',
      title: 'Bulletproof Lower-Limb Rehab',
      tag: 'All Ages',
      description: 'Targeted soleus, calf, and hamstring resilience for four-quarter speed.',
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* 1. STREAMLINED HERO */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-20 sm:py-28 border-b border-slate-800">
        <svg className="sr-only" aria-hidden="true">
          <defs>
            <filter id="hero-hd-sharpen" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                order="3 3"
                preserveAlpha="true"
                kernelMatrix="0 -0.45 0 -0.45 2.8 -0.45 0 -0.45 0"
              />
              <feComponentTransfer>
                <feFuncR type="linear" slope="1.04" intercept="-0.02" />
                <feFuncG type="linear" slope="1.04" intercept="-0.02" />
                <feFuncB type="linear" slope="1.04" intercept="-0.02" />
              </feComponentTransfer>
            </filter>
          </defs>
        </svg>

        {/* Right-to-Left Fading Hero Image */}
        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[60%] pointer-events-none select-none">
          <img
            src={BUNDLED_MEDIA.coachKickingSvg}
            alt="Coach instructing a footballer on kicking technique"
            referrerPolicy="no-referrer"
            decoding="sync"
            fetchPriority="high"
            style={{
              filter: 'url(#hero-hd-sharpen) contrast(1.06) saturate(1.05)',
              transform: 'translateZ(0)',
            }}
            className="w-full h-72 sm:h-96 lg:h-full object-cover object-center block"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-slate-900/50 to-slate-900" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/30" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF5500] uppercase">
              <span>North-East Adelaide · Holden Hill Performance Lab</span>
            </div>

            <div className="space-y-2">
              <h1
                className="font-display font-black uppercase text-white tracking-tight leading-[0.88]"
                style={{ fontSize: 'clamp(3.75rem, 8.5vw, 6.75rem)' }}
              >
                NORTHERN <span className="text-[#FF5500]">EDGE</span>
                <span className="block text-2xl sm:text-4xl font-bold tracking-[0.12em] text-slate-200 mt-2">
                  FOOTY PERFORMANCE CLINIC
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Elite drop-punt kicking biomechanics, 3RM stoppage power, and speed conditioning for aspiring juniors and senior club athletes.
            </p>

            {/* Primary CTA + Secondary Action */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onStartBookingWithPreset({
                    ageGroup:
                      selectedPathway === 'senior'
                        ? 'Senior Amateur / SANFL (18+)'
                        : 'U16 (15–16 yrs)',
                    sessionType: '3RM & Movement Screening',
                  })
                }
                className="px-6 py-3.5 rounded-lg bg-[#FF5500] hover:bg-[#E04800] text-white font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Book Trial Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="px-5 py-3.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-700 font-medium text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Programs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MINIMAL 3-CARD PROGRAM OVERVIEW */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#2563EB] uppercase tracking-wide mb-1">
              Training Streams
            </div>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Built for Match-Day Performance
            </h2>
          </div>

          {/* Simple Pathway Filter Toggle */}
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start">
            <button
              type="button"
              onClick={() => onSelectPathway('senior')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                selectedPathway === 'senior'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Senior (18+)
            </button>
            <button
              type="button"
              onClick={() => onSelectPathway('junior')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                selectedPathway === 'junior'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Junior (U14–U18)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {shortPrograms.map((prog) => {
            const isHighlighted =
              (selectedPathway === 'senior' && prog.id === 'senior-strength') ||
              (selectedPathway === 'junior' && prog.id === 'junior-pathway');
            return (
              <div
                key={prog.id}
                className={`rounded-2xl bg-white p-7 flex flex-col justify-between space-y-6 transition-all border ${
                  isHighlighted
                    ? 'border-[#FF5500] shadow-sm'
                    : 'border-slate-200/90 hover:border-slate-300'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-[#2563EB]">{prog.tag}</div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {prog.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('programs', prog.id)}
                  className="text-xs font-semibold text-slate-900 hover:text-[#FF5500] transition-colors inline-flex items-center gap-1.5 cursor-pointer self-start"
                >
                  <span>View program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CLEAN SINGLE-QUOTE TESTIMONIAL CAROUSEL */}
      <section
        aria-label="Testimonials"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-2xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FF5500]">
              <Quote className="w-4 h-4" />
              <span>{currentTestimonial.resultHighlight}</span>
            </div>

            <blockquote className="text-base sm:text-lg text-slate-100 leading-relaxed">
              “{currentTestimonial.quote}”
            </blockquote>

            <div className="text-xs text-slate-400">
              <strong className="text-white">{currentTestimonial.authorName}</strong> ·{' '}
              {currentTestimonial.role} ({currentTestimonial.clubOrCohort})
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-center shrink-0">
            <button
              type="button"
              onClick={handlePrevTestimonial}
              aria-label="Previous testimonial"
              className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextTestimonial}
              aria-label="Next testimonial"
              className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
