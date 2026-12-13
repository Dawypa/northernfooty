import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, CreditCard, Download, MapPin } from 'lucide-react';
import { CalendarSlotOption, INITIAL_CALENDAR_SLOTS } from '../data/clinicData';
import { downloadBookingIcs } from '../utils/downloads';

export interface ConfirmedBooking {
  id: string;
  playerName: string;
  contactEmailOrPhone: string;
  ageGroup: string;
  club: string;
  primaryGoal: string;
  slot: CalendarSlotOption;
  createdAt: string;
}

interface BookingAssessmentViewProps {
  presetAgeGroup?: string;
  presetPrimaryGoal?: string;
  presetSessionType?: '3RM & Movement Screening' | '1-on-1 Mentoring' | 'Group Squad';
}

type SessionType = '3RM & Movement Screening' | '1-on-1 Mentoring' | 'Group Squad';

interface SessionPriceInfo {
  sessionType: SessionType;
  label: string;
  priceShort: string;
  priceMain: string;
  unit: string;
  subline: string;
  highlightNote: string;
  includes: string[];
}

const SESSION_PRICING: SessionPriceInfo[] = [
  {
    sessionType: '3RM & Movement Screening',
    label: 'Trial Assessment',
    priceShort: '$89',
    priceMain: '$89',
    unit: 'AUD · 60 min',
    subline: 'Single 1-on-1 starter session',
    highlightNote: 'Credited in full if you join an 8-week squad within 7 days.',
    includes: [
      'Full strength, speed & movement check',
      'Personal 8-week training plan',
    ],
  },
  {
    sessionType: 'Group Squad',
    label: '8-Week Pathway Squad',
    priceShort: '$68 / wk',
    priceMain: '$68',
    unit: 'AUD / week',
    subline: '$544 total · 2 sessions per week',
    highlightNote: 'Capped at 10–12 players · Senior, Junior & Lower Limb Lab.',
    includes: [
      '2x coach-led gym & turf sessions weekly',
      'Week 1 & Week 8 progress testing included',
    ],
  },
  {
    sessionType: '1-on-1 Mentoring',
    label: '1-on-1 Private Coaching',
    priceShort: '$115',
    priceMain: '$115',
    unit: 'AUD · 45 min',
    subline: 'Or save with a 4-pack for $420 ($105 each)',
    highlightNote: 'Flexible booking alongside your local club training.',
    includes: [
      'Private kicking, speed or rehab session',
      'Video breakdown sent after every session',
    ],
  },
];

const PRICING_BY_TYPE: Record<SessionType, SessionPriceInfo> = {
  '3RM & Movement Screening': SESSION_PRICING[0],
  'Group Squad': SESSION_PRICING[1],
  '1-on-1 Mentoring': SESSION_PRICING[2],
};

const STORAGE_KEY = 'northern_edge_footy_bookings_v1';

export const BookingAssessmentView: React.FC<BookingAssessmentViewProps> = ({
  presetAgeGroup,
  presetPrimaryGoal,
  presetSessionType,
}) => {
  const [sessionFilter, setSessionFilter] = useState<'ALL' | SessionType>(
    presetSessionType || 'ALL'
  );

  const [slots, setSlots] = useState<CalendarSlotOption[]>(INITIAL_CALENDAR_SLOTS);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(INITIAL_CALENDAR_SLOTS[4].id);

  const [playerName, setPlayerName] = useState<string>('');
  const [contactInfo, setContactInfo] = useState<string>('');
  const [ageGroup, setAgeGroup] = useState<string>(
    presetAgeGroup || 'Senior Amateur / SANFL (18+)'
  );
  const [club, setClub] = useState<string>('Tea Tree Gully District FC');
  const [primaryGoal, setPrimaryGoal] = useState<string>(
    presetPrimaryGoal || 'Pre-Season 2km Tank & Repeat Speed'
  );

  const [formError, setFormError] = useState<string>('');
  const [confirmedBookings, setConfirmedBookings] = useState<ConfirmedBooking[]>([]);
  const [latestConfirmation, setLatestConfirmation] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (presetAgeGroup) setAgeGroup(presetAgeGroup);
    if (presetPrimaryGoal) setPrimaryGoal(presetPrimaryGoal);
    if (presetSessionType) {
      setSessionFilter(presetSessionType);
      const matchingSlot = slots.find(
        (s) => s.sessionType === presetSessionType && s.spotsAvailable > 0
      );
      if (matchingSlot) setSelectedSlotId(matchingSlot.id);
    }
  }, [presetAgeGroup, presetPrimaryGoal, presetSessionType]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: ConfirmedBooking[] = JSON.parse(saved);
        setConfirmedBookings(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const filteredSlots =
    sessionFilter === 'ALL'
      ? slots
      : slots.filter((s) => s.sessionType === sessionFilter);

  const selectedSlot =
    slots.find((s) => s.id === selectedSlotId) || filteredSlots[0] || slots[0];

  const selectedPricing = PRICING_BY_TYPE[selectedSlot.sessionType];

  const handleSelectPricingTier = (sessionType: SessionType) => {
    setSessionFilter(sessionType);
    const matchingSlot = slots.find(
      (s) => s.sessionType === sessionType && s.spotsAvailable > 0
    );
    if (matchingSlot) {
      setSelectedSlotId(matchingSlot.id);
    }
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) {
      setFormError('Please enter the Player or Parent full name.');
      return;
    }
    if (!contactInfo.trim() || contactInfo.trim().length < 6) {
      setFormError('Please enter a valid mobile number or email.');
      return;
    }
    if (!club.trim()) {
      setFormError('Please enter your current football club or school.');
      return;
    }
    if (!selectedSlot || selectedSlot.spotsAvailable <= 0) {
      setFormError('Please select an available calendar time slot.');
      return;
    }

    setFormError('');

    const newBooking: ConfirmedBooking = {
      id: `NEF-${Date.now().toString().slice(-5)}`,
      playerName: playerName.trim(),
      contactEmailOrPhone: contactInfo.trim(),
      ageGroup,
      club: club.trim(),
      primaryGoal,
      slot: selectedSlot,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedBookings = [newBooking, ...confirmedBookings];
    setConfirmedBookings(updatedBookings);
    setLatestConfirmation(newBooking);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
    } catch {
      // ignore storage errors
    }

    setSlots((prev) =>
      prev.map((s) =>
        s.id === selectedSlot.id
          ? { ...s, spotsAvailable: Math.max(0, s.spotsAvailable - 1) }
          : s
      )
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Page Header */}
      <div className="space-y-2 max-w-2xl">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
          Book a Session
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Simple Pricing &amp; Online Booking
        </h1>
        <p className="text-base text-slate-600">
          No hidden registration fees or lock-in contracts. Pick your session type below to view available times.
        </p>
      </div>

      {/* CLEAR PRICING OVERVIEW (INTERACTIVE — FILTERS SLOTS BELOW) */}
      <section aria-label="Session Pricing" className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SESSION_PRICING.map((tier) => {
            const isSelected = selectedSlot?.sessionType === tier.sessionType;
            return (
              <button
                key={tier.sessionType}
                type="button"
                onClick={() => handleSelectPricingTier(tier.sessionType)}
                className={`relative overflow-hidden text-left rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-[#FF5500]/60'
                }`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-[#FF5500] transition-opacity ${
                    isSelected ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display text-xl font-extrabold uppercase tracking-tight ${
                        isSelected ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {tier.label}
                    </span>
                    {isSelected && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5500]">
                        Selected
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                    <span
                      className={`text-4xl font-bold ${
                        isSelected ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {tier.priceMain}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {tier.unit}
                    </span>
                  </div>

                  <div
                    className={`text-xs font-semibold ${
                      isSelected ? 'text-[#FF5500]' : 'text-[#2563EB]'
                    }`}
                  >
                    {tier.subline}
                  </div>

                  <div
                    className={`pt-3 border-t space-y-2 ${
                      isSelected ? 'border-slate-800' : 'border-slate-100'
                    }`}
                  >
                    {tier.includes.map((item) => (
                      <div
                        key={item}
                        className={`flex items-start gap-2 text-xs leading-relaxed ${
                          isSelected ? 'text-slate-200' : 'text-slate-600'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5500] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`text-xs leading-relaxed ${
                    isSelected ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {tier.highlightNote}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 px-1">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <CreditCard className="w-3.5 h-3.5 text-[#FF5500]" />
            <span>Pay on the day at Holden Hill — $0 due online today</span>
          </span>
          <span>·</span>
          <span>No registration fees or lock-in contracts</span>
          <span>·</span>
          <span>Free rescheduling up to 24 hours before your session</span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Clean Online Calendar Selector */}
        <section className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#FF5500]" />
              <h2 className="font-display text-xl font-bold text-slate-900">
                1. Choose a Calendar Time Slot
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'ALL', label: 'All' },
                  { id: '3RM & Movement Screening', label: 'Trial ($89)' },
                  { id: 'Group Squad', label: 'Squad ($68/wk)' },
                  { id: '1-on-1 Mentoring', label: '1-on-1 ($115)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSessionFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    sessionFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredSlots.map((slot) => {
              const isSelected = selectedSlot?.id === slot.id;
              const isFull = slot.spotsAvailable <= 0;
              const slotPrice = PRICING_BY_TYPE[slot.sessionType];
              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={isFull}
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between space-y-2.5 ${
                    isFull
                      ? 'border-slate-200 bg-slate-50 opacity-50 cursor-not-allowed'
                      : isSelected
                      ? 'border-[#FF5500] bg-orange-50/40 ring-1 ring-[#FF5500] cursor-pointer'
                      : 'border-slate-200 bg-white hover:border-slate-300 cursor-pointer'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-800">
                        {slot.dayLabel}, {slot.dateShort}
                      </span>
                      <span
                        className={
                          isFull
                            ? 'text-red-600 font-semibold'
                            : 'text-[#2563EB] font-medium'
                        }
                      >
                        {isFull ? 'Full' : `${slot.spotsAvailable} left`}
                      </span>
                    </div>

                    <div className="font-mono text-sm font-bold text-slate-900 tabular-nums flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#FF5500]" />
                      <span>{slot.time}</span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="text-xs font-semibold text-[#FF5500]">
                        {slotPrice.label}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                        {slotPrice.priceShort}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                    Coach: {slot.coach}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-2 text-xs text-slate-600">
            <MapPin className="w-4 h-4 text-[#FF5500] shrink-0" />
            <span>
              Unit 4, 560 North East Rd, Holden Hill SA 5088 · Free On-Site Parking
            </span>
          </div>
        </section>

        {/* Right Column: Clean 4-Field Intake Form + Live Price Summary */}
        <section className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              2. Athlete Intake Details
            </h2>
            {selectedSlot && (
              <p className="text-xs text-[#2563EB] font-medium mt-1">
                Selected: {selectedSlot.dayLabel} {selectedSlot.dateShort} ({selectedSlot.time}) ·{' '}
                {selectedPricing.label}
              </p>
            )}
          </div>

          <form onSubmit={handleConfirmBooking} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                1. Player or Parent Name *
              </label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="e.g. Lachlan Dawson"
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5500]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile or Email (for Confirmation) *
              </label>
              <input
                type="text"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="0412 345 678 or email@domain.com.au"
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5500]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                2. Age Group *
              </label>
              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#FF5500]"
              >
                <option value="U14 (12–14 yrs)">U14 Pathway (12–14 yrs)</option>
                <option value="U16 (15–16 yrs)">U16 Pathway (15–16 yrs)</option>
                <option value="U18 / Colts (17–18 yrs)">U18 / Colts (17–18 yrs)</option>
                <option value="Senior Amateur / SANFL (18+)">
                  Senior Amateur / SANFL (18+)
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                3. Local Club or School *
              </label>
              <input
                type="text"
                list="adelaide-northeast-clubs"
                value={club}
                onChange={(e) => setClub(e.target.value)}
                placeholder="e.g. Tea Tree Gully, Modbury, Golden Grove..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5500]"
              />
              <datalist id="adelaide-northeast-clubs">
                <option value="Tea Tree Gully District FC" />
                <option value="Modbury Hawks FC" />
                <option value="Golden Grove FC" />
                <option value="Norwood FC (SANFL)" />
                <option value="Payneham Norwood Union FC" />
                <option value="Hope Valley FC" />
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                4. Primary Performance Goal *
              </label>
              <select
                value={primaryGoal}
                onChange={(e) => setPrimaryGoal(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#FF5500]"
              >
                <option value="Pre-Season 2km Tank & Repeat Speed">
                  Pre-Season Running Tank &amp; Repeat Speed
                </option>
                <option value="3RM Maximal Strength & Contested Power">
                  Contest Strength &amp; Stoppage Power
                </option>
                <option value="Drop-Punt Kicking Distance & Biomechanics">
                  Drop-Punt Kicking Distance &amp; Accuracy
                </option>
                <option value="Bulletproof Calf / Hamstring Resilience">
                  Calf, Hamstring &amp; Lower-Limb Resilience
                </option>
              </select>
            </div>

            {/* Live Selected Price Summary */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700">
                  {selectedPricing.label}
                </span>
                <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {selectedPricing.priceMain}{' '}
                  <span className="text-xs font-normal text-slate-500">
                    {selectedPricing.unit}
                  </span>
                </span>
              </div>
              <div className="text-xs text-slate-600">
                {selectedPricing.subline}
              </div>
              <div className="text-[11px] font-medium text-emerald-700 pt-1">
                $0 due online today · Pay on arrival at Holden Hill
              </div>
            </div>

            {formError && <div className="text-xs text-red-600 font-medium">{formError}</div>}

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-lg bg-[#FF5500] hover:bg-[#E04800] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Confirm Booking ({selectedSlot.dateShort} · {selectedPricing.priceShort})
            </button>
          </form>

          {latestConfirmation && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-xs text-slate-700">
                  <div className="font-bold text-emerald-800">
                    Booking Confirmed · Ref #{latestConfirmation.id}
                  </div>
                  <div className="font-semibold text-slate-900">
                    {latestConfirmation.playerName} ({latestConfirmation.ageGroup})
                  </div>
                  <div>
                    {latestConfirmation.slot.dayLabel}, {latestConfirmation.slot.dateShort} at{' '}
                    {latestConfirmation.slot.time} ·{' '}
                    {PRICING_BY_TYPE[latestConfirmation.slot.sessionType].priceShort}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  downloadBookingIcs({
                    playerName: latestConfirmation.playerName,
                    ageGroup: latestConfirmation.ageGroup,
                    club: latestConfirmation.club,
                    primaryGoal: latestConfirmation.primaryGoal,
                    dateIso: latestConfirmation.slot.dateIso,
                    timeRange: latestConfirmation.slot.time,
                    sessionType: latestConfirmation.slot.sessionType,
                    coach: latestConfirmation.slot.coach,
                    bay: latestConfirmation.slot.bay,
                  })
                }
                className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Add to Calendar (.ICS)</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
