import React, { useState } from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';
import {
  PRICING_TIERS,
  ProgramId,
  TimetableSlot,
  WEEKLY_TIMETABLE,
} from '../data/clinicData';
import callumPortrait from '../assets/images/coach_callum_portrait_1797155907059.jpg';
import lachlanPortrait from '../assets/images/coach_lachlan_portrait_1797155908978.jpg';
import hannahPortrait from '../assets/images/coach_hannah_portrait_1797155907089.jpg';

interface CoachesFacilityViewProps {
  onBookFromTimetableOrPricing: (preset: {
    ageGroup?: string;
    primaryGoal?: string;
    sessionType?: '3RM & Movement Screening' | '1-on-1 Mentoring' | 'Group Squad';
  }) => void;
}

interface CoachCardData {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  credential: string;
  portrait: string;
  portraitAlt: string;
}

const SPECIALIST_COACHES: CoachCardData[] = [
  {
    id: 'coach-callum',
    name: 'Callum Vance',
    role: 'Founder & Head Performance Coach',
    specialty: 'Strength, Speed & Match Fitness',
    bio: 'Raised in Adelaide’s North-East with 140+ senior games behind him. Callum helps footballers build real contest strength, sharper burst, and four-quarter fitness.',
    credential: 'Human Movement (Hons) · 140+ Senior Games',
    portrait: callumPortrait,
    portraitAlt: 'Callum Vance smiling with arms crossed in front of a football oval',
  },
  {
    id: 'coach-lachlan',
    name: 'Lachlan Mercer',
    role: 'Lead Kicking & Skills Coach',
    specialty: 'Kicking Technique & Game Craft',
    bio: 'Former SANFL U18 captain and current North-East senior midfielder. Lachlan uses simple, clear cues to clean up ball drop and sharpen kicking on both feet under pressure.',
    credential: 'Exercise & Sport Science · AFL Level 2 Coach',
    portrait: lachlanPortrait,
    portraitAlt: 'Lachlan Mercer smiling with arms crossed in front of a football oval',
  },
  {
    id: 'coach-hannah',
    name: 'Hannah Lindqvist',
    role: 'Lower-Limb & Rehab Coach',
    specialty: 'Calf, Hamstring & Injury Rehab',
    bio: 'SANFLW senior midfielder and state track finalist. Hannah helps players move past recurring calf, hamstring, and groin tightness so they can sprint at full pace all season.',
    credential: 'Master of High Performance Sport · SANFLW',
    portrait: hannahPortrait,
    portraitAlt: 'Hannah Lindqvist smiling with arms crossed in front of a football oval',
  },
];

const PATHWAY_LABELS: Record<ProgramId, string> = {
  'senior-strength': 'Senior Pathway',
  'junior-pathway': 'Junior Pathway',
  'bulletproof-limb': 'Lower Limb Lab',
};

export const CoachesFacilityView: React.FC<CoachesFacilityViewProps> = ({
  onBookFromTimetableOrPricing,
}) => {
  const [timetableFilter, setTimetableFilter] = useState<'ALL' | ProgramId>('ALL');

  const filteredTimetable: TimetableSlot[] =
    timetableFilter === 'ALL'
      ? WEEKLY_TIMETABLE
      : WEEKLY_TIMETABLE.filter((slot) => slot.programId === timetableFilter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* SECTION 1: SPECIALIST COACHES */}
      <section className="space-y-8">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
            Northern Edge Footy
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Specialist Coaches
          </h1>
          <p className="text-base text-slate-600">
            Qualified footy coaches who have played the game and know how to get the best out of every athlete.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SPECIALIST_COACHES.map((coach) => (
            <div
              key={coach.id}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={coach.portrait}
                    alt={coach.portraitAlt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="p-6 sm:p-7 space-y-5">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      {coach.role}
                    </div>
                    <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                      {coach.name}
                    </h2>
                  </div>

                  {/* Standout Specialty Block */}
                  <div className="rounded-xl bg-slate-900 text-white px-4 py-3.5 space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF5500]">
                      Specialty
                    </div>
                    <div className="font-display text-xl font-bold tracking-tight text-white leading-snug">
                      {coach.specialty}
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {coach.bio}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                {coach.credential}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: WEEKLY TIMETABLE */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Weekly Training Timetable
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Filter by pathway and pick a session to reserve your spot.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start">
            {(
              [
                { id: 'ALL', label: 'All Pathways' },
                { id: 'senior-strength', label: 'Senior Pathway' },
                { id: 'junior-pathway', label: 'Junior Pathway' },
                { id: 'bulletproof-limb', label: 'Lower Limb Lab' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTimetableFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  timetableFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4">Day &amp; Time</th>
                  <th className="py-3.5 px-4">Session</th>
                  <th className="py-3.5 px-4">Pathway</th>
                  <th className="py-3.5 px-4">Coach</th>
                  <th className="py-3.5 px-4 text-right">Spots</th>
                  <th className="py-3.5 px-4 text-right">Book</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredTimetable.map((slot) => (
                  <tr key={slot.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-semibold text-slate-900">{slot.day}</div>
                      <div className="text-xs font-mono text-slate-500 tabular-nums">
                        {slot.time}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      {slot.programTitle}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs">
                      <span className="font-semibold text-[#2563EB]">
                        {PATHWAY_LABELS[slot.programId]}
                      </span>
                      <span className="text-slate-400" aria-hidden="true"> · </span>
                      <span className="text-slate-600">{slot.ageBracket}</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-600">
                      {slot.coach}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono text-xs tabular-nums">
                      <span className="text-[#FF5500] font-semibold">
                        {slot.spotsLeft} left
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onBookFromTimetableOrPricing({
                            ageGroup:
                              slot.programId === 'junior-pathway'
                                ? 'U16 (15–16 yrs)'
                                : 'Senior Amateur / SANFL (18+)',
                            sessionType: slot.sessionType,
                          })
                        }
                        className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-[#FF5500] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Select
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRANSPARENT SQUAD & MENTORING PRICING */}
      <section className="space-y-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Transparent Squad &amp; Mentoring Pricing
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Clear session rates with no hidden registration fees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_TIERS.map((tier, idx) => (
            <div
              key={tier.id}
              className={`rounded-xl p-6 flex flex-col justify-between space-y-6 border ${
                idx === 1
                  ? 'bg-white border-[#FF5500] ring-1 ring-[#FF5500]'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="text-xs font-medium text-slate-500">{tier.cadence}</div>
                <h3 className="font-display text-xl font-bold text-slate-900">{tier.name}</h3>
                <div className="flex items-baseline gap-1 font-mono tabular-nums">
                  <span className="text-3xl font-bold text-slate-900">${tier.priceAud}</span>
                  <span className="text-xs text-slate-500">AUD</span>
                </div>
                <p className="text-xs text-[#2563EB] font-medium">{tier.billingNote}</p>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  {tier.inclusions.map((inc) => (
                    <div key={inc} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#FF5500] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onBookFromTimetableOrPricing({
                    sessionType: tier.defaultSessionType,
                  })
                }
                className={`w-full py-2.5 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  idx === 1
                    ? 'bg-[#FF5500] hover:bg-[#E04800] text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>{tier.ctaLabel}</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
