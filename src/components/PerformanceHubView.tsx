import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Mail,
  X,
} from 'lucide-react';
import { BLOG_ARTICLES, BlogCategory } from '../data/clinicData';
import coachTurfImg from '../assets/images/coach_turf_instruction_1797155538058.jpg';
import coachGymImg from '../assets/images/coach_gym_mentoring_1797155539617.jpg';
import coachStrengthImg from '../assets/images/coach_strength_session_1797155556063.jpg';
import coachKickingImg from '../assets/images/regenerated_image_1795421473676.jpg';

interface PerformanceHubViewProps {
  onBookScreening: (goal?: string) => void;
  onOpenFeaturedPost?: () => void;
}

interface EditorialArticle {
  id: string;
  title: string;
  category: Exclude<BlogCategory, 'All'> | 'Coaching';
  readTime: string;
  author: string;
  summary: string;
  takeaway: string;
  image: string;
  imageAlt: string;
  isFullBlogPost?: boolean;
  sections?: { heading: string; body: string }[];
}

const EDITORIAL_ARTICLES: EditorialArticle[] = [
  {
    id: 'elevate-your-game',
    title: 'Elevate Your Game: How Northern Edge Footy Is Redefining Local AFL Coaching',
    category: 'Coaching',
    readTime: '4 min read',
    author: 'Northern Edge Footy',
    summary:
      'Bridging the gap between standard club nights and high-performance AFL coaching across speed, kicking craft, and game-day fitness.',
    takeaway:
      'Structured coaching away from club training is what turns good local footballers into genuine match-winners.',
    image: coachTurfImg,
    imageAlt: 'Coach smiling while instructing an AFL player holding a football on green oval turf',
    isFullBlogPost: true,
  },
  {
    id: 'mas-running-2km-time-trial',
    title: 'Cut 40 Seconds Off Your 2km Time Trial Without Endless Pavement Runs',
    category: 'Running',
    readTime: '5 min read',
    author: 'Callum Vance',
    summary:
      'Why short, match-pace turf intervals build a stronger four-quarter running tank than slow 5km road loops.',
    takeaway:
      'Train at real game speed so your legs stay explosive when the match opens up in the fourth quarter.',
    image: coachGymImg,
    imageAlt: 'Coach smiling while instructing young footballers during indoor turf sprint drills',
    sections: BLOG_ARTICLES[0].contentSections.map((s) => ({
      heading: s.heading,
      body: s.body,
    })),
  },
  {
    id: 'biomechanics-50m-drop-punt-kicking',
    title: 'How Small Ball-Drop Tweaks Add 10 Metres to Your Drop Punt',
    category: 'Kicking',
    readTime: '5 min read',
    author: 'Lachlan Mercer',
    summary:
      'Clean up your guide hand, plant foot, and follow-through so your kicking stays sharp under fourth-quarter fatigue.',
    takeaway:
      'Distance comes from a clean ball drop and firm plant leg—not swinging harder with your upper body.',
    image: coachKickingImg,
    imageAlt: 'Coach instructing a footballer on kicking form and ball drop',
    sections: BLOG_ARTICLES[2].contentSections.map((s) => ({
      heading: s.heading,
      body: s.body,
    })),
  },
  {
    id: 'trap-bar-3rm-contested-stoppage-power',
    title: 'Building Real Contest Strength & First-Five-Metre Burst',
    category: 'Strength',
    readTime: '4 min read',
    author: 'Callum Vance',
    summary:
      'Why trap-bar lifting paired with short turf sprints translates directly to breaking tackles and winning stoppages.',
    takeaway:
      'Pair heavy lower-body strength with quick sprint efforts to build footy power without heavy, slow bulk.',
    image: coachStrengthImg,
    imageAlt: 'Strength coach smiling while guiding a footballer through a trap-bar lift',
    sections: BLOG_ARTICLES[3].contentSections.map((s) => ({
      heading: s.heading,
      body: s.body,
    })),
  },
  {
    id: 'soleus-strength-fourth-quarter-calf',
    title: 'Stop Recurring Calf Tightness Before Round 1',
    category: 'Recovery',
    readTime: '4 min read',
    author: 'Hannah Lindqvist',
    summary:
      'Why bent-knee calf strength protects your legs during late-game sprints, hard stops, and long kicks.',
    takeaway:
      'Strong bent-knee calves absorb match load so you stay on the park all winter.',
    image: coachGymImg,
    imageAlt: 'Coach smiling and mentoring junior athletes on indoor performance turf',
    sections: BLOG_ARTICLES[1].contentSections.map((s) => ({
      heading: s.heading,
      body: s.body,
    })),
  },
];

export const PerformanceHubView: React.FC<PerformanceHubViewProps> = ({
  onBookScreening,
  onOpenFeaturedPost,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [highlightIndex, setHighlightIndex] = useState<number>(0);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [openArticleId, setOpenArticleId] = useState<string | null>(null);

  const categories: BlogCategory[] = ['All', 'Running', 'Kicking', 'Strength', 'Recovery'];

  // Slowly pan the highlighted article every 10 seconds unless the user clicks/interacts
  useEffect(() => {
    if (hasInteracted) return;

    const timer = window.setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % EDITORIAL_ARTICLES.length);
    }, 10000);

    return () => window.clearInterval(timer);
  }, [hasInteracted]);

  const filteredArticles = EDITORIAL_ARTICLES.filter(
    (article) =>
      selectedCategory === 'All' || article.category === selectedCategory
  );

  const openArticle = openArticleId
    ? EDITORIAL_ARTICLES.find((a) => a.id === openArticleId) || null
    : null;

  const handleOpenArticle = (article: EditorialArticle) => {
    setHasInteracted(true);
    if (article.isFullBlogPost && onOpenFeaturedPost) {
      onOpenFeaturedPost();
      return;
    }
    setOpenArticleId(article.id);
  };

  const handlePrevHighlight = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasInteracted(true);
    setHighlightIndex((prev) =>
      prev === 0 ? EDITORIAL_ARTICLES.length - 1 : prev - 1
    );
  };

  const handleNextHighlight = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasInteracted(true);
    setHighlightIndex((prev) => (prev + 1) % EDITORIAL_ARTICLES.length);
  };

  const handleSelectHighlight = (idx: number) => {
    setHasInteracted(true);
    setHighlightIndex(idx);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Clean Page Title & Category Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
            Northern Edge Footy
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            North East Performance Articles
          </h1>
          <p className="text-base text-slate-600 max-w-xl">
            Short, practical reads from our coaches on kicking, speed, strength, and staying healthy all season.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg overflow-x-auto self-start">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* HIGHLIGHTED ARTICLE — SLOWLY PANS EVERY 10 SECONDS UNTIL CLICKED */}
      <section
        aria-label="Highlighted Article"
        onClick={() => setHasInteracted(true)}
        className="relative overflow-hidden rounded-2xl bg-slate-900 text-white border border-slate-800 shadow-lg"
      >
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${highlightIndex * 100}%)` }}
        >
          {EDITORIAL_ARTICLES.map((article) => (
            <div
              key={article.id}
              className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Photo Side */}
              <div className="lg:col-span-6 relative h-64 sm:h-80 lg:h-[380px] overflow-hidden bg-slate-800">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-900/70 via-slate-900/10 to-transparent lg:from-transparent lg:via-transparent lg:to-slate-900"
                  aria-hidden="true"
                />
              </div>

              {/* Editorial Copy Side */}
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-slate-400">
                    <span className="text-[#FF5500] font-bold uppercase tracking-wider">
                      Highlighted
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight text-balance">
                    {article.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenArticle(article);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF5500] hover:bg-[#E04800] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <span className="text-xs text-slate-400">
                    By {article.author}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pan Controls & Subtle Indicators */}
        <div className="border-t border-slate-800 px-6 sm:px-8 py-3.5 flex items-center justify-between gap-4 bg-slate-950/60">
          <div className="flex items-center gap-2">
            {EDITORIAL_ARTICLES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show highlighted article ${idx + 1}: ${item.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectHighlight(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === highlightIndex
                    ? 'w-8 bg-[#FF5500]'
                    : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevHighlight}
              aria-label="Previous highlighted article"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextHighlight}
              aria-label="Next highlighted article"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* EXPANDED READER (OPENS ONLY WHEN A USER CLICKS AN ARTICLE) */}
      {openArticle && (
        <article className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-10 space-y-6 shadow-sm">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-slate-500">
                <span className="text-[#FF5500] font-semibold">
                  {openArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{openArticle.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>By {openArticle.author}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {openArticle.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setOpenArticleId(null)}
              aria-label="Close article"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 overflow-hidden rounded-xl border border-slate-200">
              <img
                src={openArticle.image}
                alt={openArticle.imageAlt}
                className="w-full h-56 sm:h-64 object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm sm:text-base font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-xl p-4">
                <span className="text-[#FF5500] font-bold">Takeaway: </span>
                {openArticle.takeaway}
              </p>

              {openArticle.sections?.map((sec) => (
                <div key={sec.heading} className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {sec.heading}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onBookScreening()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF5500] hover:bg-[#E04800] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Book Trial Session</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* CLEAN VISUAL ARTICLE GRID WITH COACH & PLAYER PHOTOGRAPHY */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Latest Coaching Reads
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => handleOpenArticle(article)}
              className="group text-left rounded-2xl bg-white border border-slate-200 hover:border-[#FF5500]/60 hover:shadow-md overflow-hidden transition-all flex flex-col cursor-pointer"
            >
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="text-[#FF5500] font-semibold">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900 leading-snug group-hover:text-[#FF5500] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-900 group-hover:text-[#FF5500] transition-colors">
                  <span>Read more</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* NON-LIVE SUBSCRIBE LINK FOR FUTURE BLOG POSTS (NO PDF SENT) */}
      <section className="rounded-2xl bg-white border border-slate-200 px-7 py-6 sm:px-9 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF5500] flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Want new articles in your inbox?
            </h2>
            <p className="text-sm text-slate-600">
              Fresh coaching tips and local footy stories from our Holden Hill team.
            </p>
          </div>
        </div>

        <a
          href="#subscribe-future-posts"
          onClick={(e) => e.preventDefault()}
          aria-disabled="true"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4 cursor-not-allowed whitespace-nowrap shrink-0 select-none"
        >
          <span>Subscribe to future blog posts</span>
          <span className="text-xs font-normal text-slate-400">(Coming soon)</span>
        </a>
      </section>
    </div>
  );
};
