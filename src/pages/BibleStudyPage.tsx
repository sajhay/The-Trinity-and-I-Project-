import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ExternalLink, Maximize2 } from 'lucide-react';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import {
  AnimatedCounter,
  AnimatedGardenCard,
  AnimatedLightbox,
  BotanicalLeafDivider,
  DistantDeerMotif,
  FloatingGardenParticles,
  GardenRabbitMotif,
  RevealBlock,
} from '../components/motion/GardenMotion';
import { useSiteData } from '../context/SiteDataContext';
import {
  BIBLE_STUDY_161_BOOKS,
  CAMPAIGN_POSTERS,
  STUDY_REFLECTION_PROMPTS,
  type StudyPosterSeries,
  type UploadedPosterItem,
} from '../data/defaultContent';

const POSTER_SERIES_TABS: ('All' | StudyPosterSeries)[] = [
  'All',
  'Romans',
  'James',
  'Galatians',
  '2 John',
  'Mark',
  'Philippians',
  'Colossians',
  'Hebrews',
  'Acts',
  '1 Corinthians',
];

export function BibleStudyPage() {
  const { settings } = useSiteData();
  const [selectedBookIdx, setSelectedBookIdx] = useState(0);
  const [flippedPromptIds, setFlippedPromptIds] = useState<Record<string, boolean>>({});
  const [lightboxPoster, setLightboxPoster] = useState<UploadedPosterItem | null>(null);
  const [seriesFilter, setSeriesFilter] = useState<'All' | StudyPosterSeries>('All');

  const activeBook = BIBLE_STUDY_161_BOOKS[selectedBookIdx];
  const activeBookPoster = CAMPAIGN_POSTERS.find(
    (p) => p.series.toLowerCase() === activeBook.book.toLowerCase()
  );
  const filteredPosters = CAMPAIGN_POSTERS.filter(
    (p) => seriesFilter === 'All' || p.series === seriesFilter
  );

  const togglePrompt = (id: string) => {
    setFlippedPromptIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      {/* Opening Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-20 lg:py-24 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={12} />
        <TropicalCornerFoliage side="right" className="w-64 h-64 absolute bottom-0 right-0 pointer-events-none" />
        <DistantDeerMotif className="w-36 h-28 absolute bottom-2 right-52 hidden md:block pointer-events-none" />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 space-y-6">
          <p className="eyebrow-label text-[#93D3A3]">
            Bible Study &amp; Spiritual Growth · 29 January – 8 July 2026
          </p>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC] max-w-3xl">
            161 Days in the Word: One Chapter at a Time.
          </h1>
          <p className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed max-w-2xl">
            Our approach to Scripture combines steady daily chapters with unhurried community dialogue—never rushed, always honest, and anchored in knowing Christ together.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-4">
            {[
              { value: 161, label: 'Consecutive Days' },
              { value: 12, label: 'Books Read' },
              { value: 128, label: 'Chapters Studied' },
              { value: 33, label: 'Reflection Pause Days' },
              { value: 322, label: 'Estimated Hours' },
            ].map((item, idx) => (
              <AnimatedGardenCard
                key={item.label}
                delayMs={idx * 65}
                className={`rounded-xl p-5 border shadow-sm ${
                  idx % 2 === 0
                    ? 'bg-[#173B2C] border-[#529B6B]/45'
                    : 'bg-[#6B2209] border-[#F07824]/35'
                }`}
              >
                <div className="font-display-sora font-extrabold text-3xl text-[#F5A33B]">
                  <AnimatedCounter value={item.value} />
                </div>
                <p className="text-xs font-medium text-[#FCE3C6] mt-1">{item.label}</p>
              </AnimatedGardenCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Growing-Vine Timeline across the Exact 12 Books */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <RevealBlock className="max-w-2xl mb-10">
            <p className="eyebrow-label text-[#93D3A3] mb-2">Interactive Scripture Timeline</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC] mb-3">
              Twelve Books, Eleven Resting Intervals
            </h2>
            <p className="text-sm sm:text-base text-[#FCE3C6]">
              Select any book along the vine below to trace our 161-day reading sequence from Romans to 2 Corinthians, punctuated by 3-day reflection pauses after every book except 2 Corinthians.
            </p>
          </RevealBlock>

          {/* Horizontal Scrollable Vine Selector */}
          <div className="overflow-x-auto pb-4 mb-8">
            <div className="inline-flex items-center gap-3 min-w-max py-2">
              {BIBLE_STUDY_161_BOOKS.map((book, idx) => {
                const isSelected = idx === selectedBookIdx;
                return (
                  <div key={book.order} className="inline-flex items-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedBookIdx(idx)}
                      className={`px-4 py-3 rounded-xl border text-left transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#F07824] border-[#F9C68D] text-white shadow-md'
                          : 'bg-[#173B2C] border-[#529B6B]/45 text-[#FFF6EC] hover:bg-[#1F543D]'
                      }`}
                    >
                      <span className="block text-[10px] font-semibold uppercase tracking-wider opacity-85">
                        Book {String(book.order).padStart(2, '0')} · {book.chapters} Ch
                      </span>
                      <span className="block font-display-sora font-bold text-sm mt-0.5">
                        {book.book}
                      </span>
                    </motion.button>
                    {idx < BIBLE_STUDY_161_BOOKS.length - 1 && (
                      <span
                        className="text-[10px] font-semibold text-[#93D3A3] px-1.5"
                        title="3-day reflection and summary pause"
                      >
                        — 3d rest —
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Animated Selected Book Spotlight Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBook.book}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-7 space-y-3">
                <p className="eyebrow-label text-[#93D3A3]">
                  Book {activeBook.order} of 12 · {activeBook.chapters}{' '}
                  {activeBook.chapters === 1 ? 'Chapter' : 'Chapters'}
                </p>
                <h3 className="font-display-sora font-bold text-2xl sm:text-3xl text-[#FFF6EC]">
                  {activeBook.book}
                </h3>
                <p className="font-scripture text-xl sm:text-2xl text-[#FCE3C6]">
                  &ldquo;{activeBook.highlight}&rdquo;
                </p>
                {activeBookPoster && (
                  <button
                    type="button"
                    onClick={() => setLightboxPoster(activeBookPoster)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#F9C68D] hover:text-white underline underline-offset-4 cursor-pointer pt-1"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Preview {activeBook.book} Study Flyer</span>
                  </button>
                )}
              </div>
              <div className="md:col-span-5 bg-[#4A1605] rounded-xl border border-[#F07824]/35 p-5 text-center">
                <BookOpen className="w-6 h-6 text-[#F5A33B] mx-auto mb-2 animate-float-slow" aria-hidden="true" />
                <p className="text-xs text-[#F3CFA9]">Cumulative Journey Milestone</p>
                <p className="font-display-sora font-extrabold text-3xl text-[#FFF6EC] tabular-nums mt-1">
                  Day {activeBook.cumulativeDaysAfterBook}
                </p>
                <p className="text-[11px] text-[#93D3A3] mt-1">
                  {activeBook.order < 12
                    ? 'Includes 3-day reflection pause'
                    : 'Completion of 161-day journey (8 July 2026)'}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <div className="max-w-[1150px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <div className="flex-1">
          <BotanicalLeafDivider />
        </div>
        <GardenRabbitMotif className="w-20 h-16 hidden sm:block shrink-0" />
      </div>

      {/* Past Campaign Posters Gallery — Strictly One Flyer Per Book */}
      <section className="relative py-20 bg-[#4A1605] overflow-hidden">
        <FloatingGardenParticles count={8} />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col gap-6 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="eyebrow-label text-[#93D3A3] mb-2">Study Campaign Archive</p>
                <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                  One Study Flyer Per Book
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#FCE3C6]">
                Showing {filteredPosters.length} of {CAMPAIGN_POSTERS.length} book flyers · Click any card to inspect full-size
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-2xl bg-[#173B2C] border border-[#529B6B]/45">
              {POSTER_SERIES_TABS.map((tab) => {
                const active = seriesFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSeriesFilter(tab)}
                    className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-white' : 'text-[#D7EAD9] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="book-poster-tab-pill"
                        className="absolute inset-0 rounded-xl bg-[#F07824] shadow-sm"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">
                      {tab === 'All' ? `All Books (${CAMPAIGN_POSTERS.length})` : tab}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredPosters.map((poster, idx) => (
                <motion.figure
                  key={poster.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  whileHover={{ y: -6, transition: { duration: 0.22 } }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                  className="rounded-2xl bg-[#6B2209] border border-[#F07824]/35 hover:border-[#93D3A3]/70 overflow-hidden flex flex-col justify-between group shadow-md transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPoster(poster)}
                    className="relative aspect-[4/5] w-full bg-[#21170F] overflow-hidden text-left cursor-pointer"
                    aria-label={`Enlarge ${poster.title}`}
                  >
                    <img
                      src={poster.imageUrl}
                      alt={poster.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#173B2C]/90 text-white border border-[#529B6B]/40 opacity-90 group-hover:opacity-100 transition-transform group-hover:scale-110">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                  <figcaption className="p-5 space-y-1.5">
                    <p className="text-xs font-semibold text-[#93D3A3]">
                      {poster.series} · {poster.dateLabel}
                    </p>
                    <h3 className="font-display-sora font-bold text-base text-[#FFF6EC]">
                      {poster.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#FCE3C6]">{poster.subtitle}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 6 Interactive Flip-Card Reflection Prompts */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <RevealBlock className="max-w-2xl mb-10">
            <p className="eyebrow-label text-[#93D3A3] mb-2">Interactive Reflection Prompts</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC] mb-2">
              Questions We Bring Into Every Chapter
            </h2>
            <p className="text-sm sm:text-base text-[#FCE3C6]">
              Tap any card below to reveal our study reflection guidance for Wednesday sessions and personal reading.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 perspective-1000">
            {STUDY_REFLECTION_PROMPTS.map((item, idx) => {
              const isFlipped = Boolean(flippedPromptIds[item.id]);
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  animate={{ rotateY: isFlipped ? 3 : 0 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  onClick={() => togglePrompt(item.id)}
                  aria-pressed={isFlipped}
                  className={`rounded-2xl p-6 text-left border transition-colors min-h-[195px] flex flex-col justify-between cursor-pointer ${
                    isFlipped
                      ? 'bg-[#F07824] text-white border-[#F9C68D] shadow-lg'
                      : 'bg-[#173B2C] text-[#FFF6EC] border-[#529B6B]/45 hover:bg-[#1F543D]'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                      isFlipped ? 'text-white/90' : 'text-[#93D3A3]'
                    }`}
                  >
                    Prompt {String(idx + 1).padStart(2, '0')} · {isFlipped ? 'Guidance' : 'Tap to Reflect'}
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={isFlipped ? 'back' : 'front'}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="font-display-sora font-bold text-lg leading-snug my-3"
                    >
                      {isFlipped ? item.back : item.front}
                    </motion.p>
                  </AnimatePresence>
                  <span
                    className={`text-xs underline underline-offset-4 ${
                      isFlipped ? 'text-white/95' : 'text-[#F9C68D]'
                    }`}
                  >
                    {isFlipped ? 'Return to question' : 'Reveal study reflection'}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA to Gatherings */}
      <section className="relative py-16 bg-[#173B2C] border-t border-[#529B6B]/35 overflow-hidden">
        <FloatingGardenParticles count={6} />
        <div className="relative z-10 max-w-[950px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
              Bring Your Pen, Jotter, Bible, and Heart
            </h2>
            <p className="text-sm text-[#D7EAD9]">
              Wednesdays &amp; Saturdays at {settings.wednesdayTime} ({settings.meetingTimezone}). Joining link shared in WhatsApp.
            </p>
          </div>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            href={settings.communityJoinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-semibold shrink-0 transition-colors shadow-md"
          >
            <span>Join Our WhatsApp Community</span>
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </div>
      </section>

      {/* Animated Lightbox Modal */}
      <AnimatedLightbox
        open={Boolean(lightboxPoster)}
        onClose={() => setLightboxPoster(null)}
        label={lightboxPoster?.title ?? 'Study Flyer Preview'}
      >
        {lightboxPoster && (
          <>
            <img
              src={lightboxPoster.imageUrl}
              alt={lightboxPoster.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-[#21170F]"
            />
            <div className="p-5">
              <p className="text-xs font-semibold text-[#93D3A3]">{lightboxPoster.dateLabel}</p>
              <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC] mt-0.5">
                {lightboxPoster.title}
              </h3>
              <p className="text-sm text-[#FCE3C6] mt-1">{lightboxPoster.subtitle}</p>
            </div>
          </>
        )}
      </AnimatedLightbox>
    </div>
  );
}
