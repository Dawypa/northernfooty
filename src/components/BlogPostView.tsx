import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Share2, Target, Zap } from 'lucide-react';
import { PageId } from '../data/clinicData';
import coachKickingImg from '../assets/images/regenerated_image_1795421473676.jpg';

interface BlogPostViewProps {
  onNavigate: (page: PageId) => void;
  onBookTrial: () => void;
}

export const BlogPostView: React.FC<BlogPostViewProps> = ({
  onNavigate,
  onBookTrial,
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-slate-50">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between gap-4 mb-10">
          <button
            type="button"
            onClick={() => onNavigate('hub')}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Performance Hub</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#FF5500] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">Link copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>Share article</span>
              </>
            )}
          </button>
        </div>

        {/* Article Header */}
        <header className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-slate-500">
            <span className="text-[#FF5500] font-semibold">Local AFL Coaching</span>
            <span aria-hidden="true">·</span>
            <span>Adelaide’s Northern Suburbs</span>
            <span aria-hidden="true">·</span>
            <span>4 min read</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.06] text-balance">
            Elevate Your Game: How Northern Edge Footy Is Redefining Local AFL Coaching
          </h1>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
            <div>
              <span className="font-semibold text-slate-900">Northern Edge Footy</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Holden Hill Performance &amp; Skills Clinic</span>
            </div>
            <span className="font-mono text-xs text-slate-400">
              High-Performance Local Development
            </span>
          </div>
        </header>

        {/* Feature Visual */}
        <figure className="mt-10 mb-12 overflow-hidden rounded-2xl bg-slate-900 border border-slate-200">
          <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
            <img
              src={coachKickingImg}
              alt="Northern Edge Footy specialist coach guiding an athlete through kicking mechanics"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent"
              aria-hidden="true"
            />
          </div>
          <figcaption className="px-5 py-3.5 bg-white border-t border-slate-200 text-xs text-slate-500">
            Specialist craft, sprint mechanics, and game-day conditioning tailored for driven local footballers in North-East Adelaide.
          </figcaption>
        </figure>

        {/* Article Prose Body */}
        <div className="max-w-3xl mx-auto space-y-10 text-slate-700">
          {/* Opening Section */}
          <div className="space-y-6">
            <p className="text-lg sm:text-xl text-slate-900 leading-relaxed font-medium">
              If you play local footy, you know the routine: two nights of club training a week, a few laps around the oval, some basic lane work, and a run-through before Saturday. It gets you match-fit, sure—but it rarely transforms the way you play.
            </p>
            <p className="text-base sm:text-lg leading-relaxed">
              That is where Northern Edge Footy steps in. Built for driven amateur players in Adelaide’s northern suburbs and beyond, the platform bridges the gap between standard club sessions and high-performance AFL coaching. Whether you are pushing for A-grade selection, returning from a quiet off-season, or trying to add a genuine weapon to your game, it is time to rethink what footy coaching can look like.
            </p>
          </div>

          {/* Section 1 */}
          <section className="space-y-4 pt-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Beyond Generic Football Training Programs
            </h2>
            <p className="text-base sm:text-lg leading-relaxed">
              Too many players spend their off-season following generic gym splits that build muscle without building a better footballer. Aussie Rules demands a very specific engine: repeat-sprint ability, contact strength, and the durability to back it up week after week.
            </p>
            <p className="text-base sm:text-lg leading-relaxed">
              Northern Edge Footy focuses on tailored football training programs designed around the actual demands of game day. Instead of aimless conditioning, every block is structured to improve how you move, recover, and impact the contest when the game is on the line.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-6 pt-2">
            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Speed and Skill That Hold Up Under Fatigue
              </h2>
              <p className="text-base sm:text-lg leading-relaxed">
                Modern football coaching is no longer just about winning the hard ball—it is about what you do in the three seconds before and after you get it. Two areas separate good local players from genuine match-winners:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#FF5500] flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Explosive Acceleration
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Working with a dedicated sprinting coach changes how you attack the contest. Improving your first-five-metre burst, top-end mechanics, and deceleration lets you create separation out of stoppages and close down space defensively.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Reliable Disposal
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Anyone can hit a target at half-pace during a warm-up. A specialist AFL kicking coach breaks down your biomechanics—ball drop, approach, and follow-through—so your kicking stays sharp when your heart rate is maxed out in the fourth quarter.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-4 pt-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              A Smarter Standard for Footy Development
            </h2>
            <p className="text-base sm:text-lg leading-relaxed">
              The landscape of local sport is evolving. Players and local club staff are looking beyond the basics covered in traditional sports coaching courses, searching for practical, evidence-backed methods that actually translate to Saturday afternoon. Northern Edge Footy brings together sports science, performance data, and hands-on craft to give local athletes access to the kind of structured development usually reserved for elite pathways.
            </p>
          </section>

          {/* Closing Call to Action */}
          <section className="pt-4">
            <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Ready to Find Your Edge?
                </h2>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                  Pre-seasons are won before the first bounce, and the work you do away from club training is what sets you apart.
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Visit{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="text-white font-semibold underline decoration-[#FF5500] underline-offset-4 hover:text-[#FF5500] transition-colors cursor-pointer"
                  >
                    Northern Edge Footy
                  </button>{' '}
                  to explore our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('programs')}
                    className="text-white font-semibold underline decoration-[#FF5500] underline-offset-4 hover:text-[#FF5500] transition-colors cursor-pointer"
                  >
                    training programs
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('coaches')}
                    className="text-white font-semibold underline decoration-[#FF5500] underline-offset-4 hover:text-[#FF5500] transition-colors cursor-pointer"
                  >
                    coaching philosophy
                  </button>
                  , and how you can take your game to the next level this season.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onBookTrial}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF5500] hover:bg-[#E04800] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Book Trial Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('programs')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Explore Training Programs</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('coaches')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Meet Our Coaches</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
};
