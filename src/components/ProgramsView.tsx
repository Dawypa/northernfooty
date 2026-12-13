import React from 'react';
import { Activity, ArrowRight, CheckCircle2, Flame, Target } from 'lucide-react';
import { BUNDLED_MEDIA, ProgramId } from '../data/clinicData';

interface ProgramsViewProps {
  activeProgramId: ProgramId;
  onSelectProgram: (id: ProgramId) => void;
  onStartBookingWithPreset: (preset: {
    ageGroup?: string;
    primaryGoal?: string;
    sessionType?: '3RM & Movement Screening' | '1-on-1 Mentoring' | 'Group Squad';
  }) => void;
}

interface StreamlinedProgram {
  id: ProgramId;
  name: string;
  ageTag: string;
  cadence: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  outcomes: string[];
  steps: {
    weeks: string;
    title: string;
    note: string;
  }[];
  icon: React.ComponentType<{ className?: string }>;
  bookingPreset: {
    ageGroup: string;
    primaryGoal: string;
  };
}

const STREAMLINED_PROGRAMS: StreamlinedProgram[] = [
  {
    id: 'senior-strength',
    name: 'Senior Pathway',
    ageTag: '17+ Seniors',
    cadence: '8-Week Block · 2–3x / week',
    headline: 'Stronger in the contest. Faster in the fourth quarter.',
    summary:
      'Built for senior and colts players ready to stand out on Saturday—combining real footy strength, explosive first-step speed, and a bigger running tank.',
    image: BUNDLED_MEDIA.seniorPathwayImg,
    imageAlt: 'Senior footballer taking a strong overhead mark from behind on a local oval',
    outcomes: [
      'Hold your ground and break tackles with functional strength',
      'Explode out of stoppages with sharper acceleration',
      'Run out full games without fading late in the fourth',
    ],
    steps: [
      {
        weeks: 'Weeks 1–2',
        title: 'Assess & Set Targets',
        note: 'Quick strength, speed, and fitness baseline to tailor your block.',
      },
      {
        weeks: 'Weeks 3–5',
        title: 'Build Power & Engine',
        note: 'Progressive strength work paired with match-pace turf running.',
      },
      {
        weeks: 'Weeks 6–8',
        title: 'Game-Day Speed',
        note: 'Sharpen explosive burst and repeat efforts ready for match day.',
      },
    ],
    icon: Flame,
    bookingPreset: {
      ageGroup: 'Senior Amateur / SANFL (18+)',
      primaryGoal: '3RM Maximal Strength & Contested Power',
    },
  },
  {
    id: 'junior-pathway',
    name: 'Junior Pathway',
    ageTag: 'U14–U18 Juniors',
    cadence: '8-Week Term · 2x / week',
    headline: 'Sharper kicking. Smarter movement. Safe strength.',
    summary:
      'Designed for ambitious junior footballers to clean up their kicking technique, build confidence on both feet, and develop safe strength as they grow.',
    image: BUNDLED_MEDIA.juniorPathwayImg,
    imageAlt: 'Mixed group huddle of young boys and girls junior footballers at a local oval',
    outcomes: [
      'Add easy distance and accuracy to your drop punt',
      'Get cleaner under pressure on both your left and right foot',
      'Learn safe gym habits and agility built for growing athletes',
    ],
    steps: [
      {
        weeks: 'Weeks 1–2',
        title: 'Kicking & Movement Check',
        note: 'Slow-motion kicking breakdown and safe strength foundations.',
      },
      {
        weeks: 'Weeks 3–5',
        title: 'Both Feet & First Step',
        note: 'Lock in a clean ball drop, sharper agility, and steady strength gains.',
      },
      {
        weeks: 'Weeks 6–8',
        title: 'Confidence Under Pressure',
        note: 'Bring your kicking and movement into live game-like drills.',
      },
    ],
    icon: Target,
    bookingPreset: {
      ageGroup: 'U16 (15–16 yrs)',
      primaryGoal: 'Drop-Punt Kicking Distance & Biomechanics',
    },
  },
  {
    id: 'bulletproof-limb',
    name: 'Lower Limb Lab',
    ageTag: 'All Ages',
    cadence: '6–8 Weeks · 2x / week',
    headline: 'Stay on the park and sprint with confidence.',
    summary:
      'For players tired of recurring calf, hamstring, shin, or groin tightness—rebuilding durable legs that hold up through a full winter season.',
    image: BUNDLED_MEDIA.lowerLimbImg,
    imageAlt: 'Footballer performing weighted seated calf raises in the performance gym',
    outcomes: [
      'Spot and fix the hidden weak links behind repeat setbacks',
      'Build resilient calves, hamstrings, and hips that last all game',
      'Bridge the gap from rehab back to full-speed sprinting',
    ],
    steps: [
      {
        weeks: 'Weeks 1–2',
        title: 'Find the Weak Link',
        note: 'Simple strength checks to uncover left-to-right gaps.',
      },
      {
        weeks: 'Weeks 3–5',
        title: 'Rebuild Strength',
        note: 'Targeted leg work to take the load off sore calves and hamstrings.',
      },
      {
        weeks: 'Weeks 6–8',
        title: 'Back to Full Speed',
        note: 'Gradual return to top-gear running and unrestricted club training.',
      },
    ],
    icon: Activity,
    bookingPreset: {
      ageGroup: 'Senior Amateur / SANFL (18+)',
      primaryGoal: 'Bulletproof Calf / Hamstring Resilience',
    },
  },
];

export const ProgramsView: React.FC<ProgramsViewProps> = ({
  activeProgramId,
  onSelectProgram,
  onStartBookingWithPreset,
}) => {
  const selected =
    STREAMLINED_PROGRAMS.find((p) => p.id === activeProgramId) ||
    STREAMLINED_PROGRAMS[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Clean Header */}
      <div className="space-y-2 max-w-2xl">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
          Training Programs
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Pick Your Pathway
        </h1>
        <p className="text-base text-slate-600">
          Simple, structured coaching designed to make a real difference on Saturday afternoon.
        </p>
      </div>

      {/* Full-Width 3-Tab Switcher Across the Page */}
      <div
        role="tablist"
        aria-label="Training Pathways"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3"
      >
        {STREAMLINED_PROGRAMS.map((prog) => {
          const Icon = prog.icon;
          const isActive = prog.id === selected.id;
          return (
            <button
              key={prog.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectProgram(prog.id)}
              className={`relative overflow-hidden rounded-xl px-5 py-4 text-left transition-all cursor-pointer border flex items-center justify-between gap-4 ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-[#FF5500]/60 hover:bg-slate-50'
              }`}
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-[#FF5500] transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              />
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#FF5500] text-white'
                      : 'bg-slate-100 text-[#FF5500]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div
                    className={`font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight leading-none ${
                      isActive ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {prog.name}
                  </div>
                  <div
                    className={`text-xs font-medium mt-1 ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {prog.ageTag}
                  </div>
                </div>
              </div>
              <ArrowRight
                className={`w-4 h-4 shrink-0 transition-transform ${
                  isActive ? 'text-[#FF5500] translate-x-0.5' : 'text-slate-300'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Streamlined Active Pathway Card */}
      <div
        role="tabpanel"
        className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
      >
        {/* Pathway Feature Image */}
        <div className="relative h-60 sm:h-80 w-full overflow-hidden bg-slate-900">
          <img
            src={selected.image}
            alt={selected.imageAlt}
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-5 left-7 right-7 flex flex-wrap items-center justify-between gap-2 text-white">
            <span className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
              {selected.name}
            </span>
            <span className="font-mono text-xs text-slate-200">
              {selected.ageTag} · {selected.cadence}
            </span>
          </div>
        </div>

        <div className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Pitch, Outcomes & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-500">
                <span className="text-[#FF5500] uppercase tracking-wider">
                  {selected.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selected.ageTag}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.cadence}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight text-balance">
                {selected.headline}
              </h2>

              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                {selected.summary}
              </p>
            </div>

            <div className="space-y-3 pt-1">
              {selected.outcomes.map((outcome) => (
                <div
                  key={outcome}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-800 font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#FF5500] shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onStartBookingWithPreset({
                    ...selected.bookingPreset,
                    sessionType: '3RM & Movement Screening',
                  })
                }
                className="px-6 py-3.5 rounded-lg bg-[#FF5500] hover:bg-[#E04800] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>Book Trial Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onStartBookingWithPreset({
                    ...selected.bookingPreset,
                    sessionType: '1-on-1 Mentoring',
                  })
                }
                className="px-5 py-3.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                1-on-1 Coaching
              </button>
            </div>
          </div>

          {/* Right: Clean 3-Step Progression */}
          <div className="lg:col-span-5 rounded-xl bg-slate-50 border border-slate-200 p-6 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              How It Works
            </div>
            <div className="space-y-3">
              {selected.steps.map((step) => (
                <div
                  key={step.weeks}
                  className="p-4 rounded-xl bg-white border border-slate-200 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold text-slate-900">
                      {step.title}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#FF5500] whitespace-nowrap">
                      {step.weeks}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Clear Pathway Pricing */}
      <section aria-label="Program Pricing" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Simple, Transparent Pricing
            </h3>
            <p className="text-sm text-slate-600">
              Same straightforward rates across Senior Pathway, Junior Pathway, and Lower Limb Lab.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            No hidden registration fees · Pay at clinic
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Start Here
              </div>
              <div className="font-display text-2xl font-extrabold text-slate-900">
                Trial Session
              </div>
              <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                <span className="text-3xl font-bold text-slate-900">$89</span>
                <span className="text-xs text-slate-500">AUD · 60 min</span>
              </div>
              <p className="text-xs text-[#2563EB] font-medium">
                Credited in full if you join an 8-week pathway within 7 days.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartBookingWithPreset({
                  ...selected.bookingPreset,
                  sessionType: '3RM & Movement Screening',
                })
              }
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Book $89 Trial
            </button>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white border border-slate-900 p-6 flex flex-col justify-between gap-5 shadow-md">
            <div className="absolute inset-x-0 top-0 h-1 bg-[#FF5500]" aria-hidden="true" />
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#FF5500]">
                Most Popular
              </div>
              <div className="font-display text-2xl font-extrabold text-white">
                8-Week Pathway Squad
              </div>
              <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                <span className="text-3xl font-bold text-white">$68</span>
                <span className="text-xs text-slate-300">AUD / week</span>
              </div>
              <p className="text-xs text-slate-300">
                $544 total block · 2 coach-led sessions per week (capped at 10–12 players).
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartBookingWithPreset({
                  ...selected.bookingPreset,
                  sessionType: 'Group Squad',
                })
              }
              className="w-full py-2.5 px-4 rounded-lg bg-[#FF5500] hover:bg-[#E04800] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Reserve Squad Spot
            </button>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Private Coaching
              </div>
              <div className="font-display text-2xl font-extrabold text-slate-900">
                1-on-1 Coaching
              </div>
              <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                <span className="text-3xl font-bold text-slate-900">$115</span>
                <span className="text-xs text-slate-500">AUD · 45 min</span>
              </div>
              <p className="text-xs text-[#2563EB] font-medium">
                Or save with a 4-Pack for $420 ($105 per session) · Video review included.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartBookingWithPreset({
                  ...selected.bookingPreset,
                  sessionType: '1-on-1 Mentoring',
                })
              }
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Book 1-on-1 Session
            </button>
          </div>
        </div>
      </section>

      {/* Simple Bottom CTA Banner */}
      <div className="rounded-2xl bg-slate-900 text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Not sure which pathway fits best?
          </h3>
          <p className="text-sm sm:text-base text-slate-300">
            Start with a 60-minute $89 trial session at Holden Hill and our coaches will match you to the right group.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onStartBookingWithPreset({
              ...selected.bookingPreset,
              sessionType: '3RM & Movement Screening',
            })
          }
          className="px-6 py-3.5 rounded-lg bg-[#FF5500] hover:bg-[#E04800] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Book Your Trial</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
