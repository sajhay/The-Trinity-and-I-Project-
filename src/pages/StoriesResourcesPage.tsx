import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BookOpen, CheckCircle2, ExternalLink, Mail, Maximize2, Quote, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import {
  AnimatedGardenCard,
  AnimatedLightbox,
  DistantDeerMotif,
  FloatingGardenParticles,
  GardenRabbitMotif,
  RevealBlock,
} from '../components/motion/GardenMotion';
import { useSiteData } from '../context/SiteDataContext';
import {
  COMMUNITY_TRIBUTES,
  MEMBER_TESTIMONIES,
  type CommunityTribute,
} from '../data/defaultContent';
import { db } from '../lib/firebase';
import type { StudyResource } from '../types/cms';

export function StoriesResourcesPage() {
  const { resources, settings } = useSiteData();
  const [activeResource, setActiveResource] = useState<StudyResource | null>(null);
  const [lightboxTribute, setLightboxTribute] = useState<CommunityTribute | null>(null);
  const [subEmail, setSubEmail] = useState('');
  const [subDone, setSubDone] = useState(false);
  const [subErr, setSubErr] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubErr('');
    if (!subEmail.includes('@')) {
      setSubErr('Please enter a valid email address.');
      return;
    }
    try {
      await addDoc(collection(db, 'newsletterSubscribers'), {
        email: subEmail.trim(),
        source: 'newsletter',
        topic: 'Stories & Devotionals',
        consent: true,
        createdAt: serverTimestamp(),
      });
      setSubDone(true);
      setSubEmail('');
    } catch {
      setSubErr('Could not subscribe right now. Feel free to read directly on Substack.');
    }
  };

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      {/* Opening */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-20 lg:py-24 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={10} />
        <TropicalCornerFoliage side="right" className="w-60 h-60 absolute bottom-0 right-0 pointer-events-none" />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="eyebrow-label text-[#93D3A3]">Stories &amp; Resources</p>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC] max-w-3xl">
            Celebrations, Teaching Notes &amp; Reflections in the Word
          </h1>
          <p className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed max-w-2xl">
            Every story published here reflects real moments inside our community—never invented quotes or synthetic endorsements.
          </p>
        </div>
      </section>

      {/* Authentic Community Tributes & Celebrations */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex items-end gap-4">
              <div>
                <p className="eyebrow-label text-[#93D3A3] mb-2">Community Milestones</p>
                <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                  Tributes &amp; Shared Moments
                </h2>
              </div>
              <GardenRabbitMotif className="w-20 h-16 hidden sm:block shrink-0" />
            </div>
            <Link
              to="/contact"
              className="text-sm font-semibold text-[#F9C68D] underline underline-offset-4 hover:text-white"
            >
              Share your story with leadership →
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {COMMUNITY_TRIBUTES.map((item, idx) => (
              <AnimatedGardenCard
                key={item.id}
                delayMs={idx * 80}
                className={`rounded-2xl overflow-hidden flex flex-col justify-between border group ${
                  idx === 1
                    ? 'bg-[#173B2C] border-[#529B6B]/45'
                    : 'bg-[#6B2209] border-[#F07824]/35'
                }`}
              >
                <figure className="flex flex-col h-full">
                  <button
                    type="button"
                    onClick={() => setLightboxTribute(item)}
                    className="relative aspect-[4/4] w-full bg-[#21170F] overflow-hidden cursor-pointer"
                    aria-label={`Enlarge ${item.title}`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#173B2C]/90 text-white border border-[#529B6B]/45">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                  <figcaption className="p-6 space-y-2">
                    <p className="text-xs font-semibold text-[#93D3A3]">
                      {item.roleLabel} · {item.dateLabel}
                    </p>
                    <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#FCE3C6]">
                      {item.summary}
                    </p>
                  </figcaption>
                </figure>
              </AnimatedGardenCard>
            ))}
          </div>

          {/* Member Testimonies Showcase (8 Verified Voices) */}
          <div className="relative rounded-3xl bg-[#173B2C] border border-[#529B6B]/45 p-7 sm:p-10 space-y-8 overflow-hidden">
            <DistantDeerMotif className="w-40 h-32 absolute -top-2 right-4 opacity-50 pointer-events-none hidden md:block" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                  <Users className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                  <span>200+ Members Milestone · First-Hand Voices</span>
                </div>
                <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                  Testimonies From the Trinity and I Family
                </h2>
                <p className="text-sm sm:text-base text-[#D7EAD9]">
                  Unedited words shared by real members reflecting how Bible study, prayer, and genuine Christian fellowship have transformed their walk with God.
                </p>
              </div>
              <Link
                to="/community"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors"
              >
                <span>See TAI-FAM Member Spotlights</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5">
              {MEMBER_TESTIMONIES.map((t, idx) => (
                <AnimatedGardenCard
                  key={t.id}
                  delayMs={(idx % 4) * 60}
                  className={`rounded-2xl p-6 border flex flex-col justify-between gap-4 ${
                    idx % 2 === 0
                      ? 'bg-[#6B2209] border-[#F07824]/35'
                      : 'bg-[#122D21] border-[#529B6B]/45'
                  }`}
                >
                  <blockquote className="flex flex-col justify-between gap-4 h-full">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#93D3A3]">
                          {t.tag}
                        </span>
                        <Quote className="w-4 h-4 text-[#F5A33B] shrink-0" aria-hidden="true" />
                      </div>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#FFF6EC] whitespace-pre-line">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="pt-3 border-t border-[#529B6B]/30 flex items-center justify-between">
                      <cite className="not-italic font-display-sora font-bold text-sm text-[#F9C68D]">
                        ~ {t.author}
                      </cite>
                      <span className="text-[11px] text-[#D7EAD9]">TAI Family</span>
                    </footer>
                  </blockquote>
                </AnimatedGardenCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Study Articles & Teaching Notes */}
      <section className="py-20 bg-[#4A1605] border-y border-[#529B6B]/30">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="eyebrow-label text-[#93D3A3] mb-2">Study Resources</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              Guides &amp; Teaching Notes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((res, idx) => (
              <AnimatedGardenCard
                key={res.id}
                delayMs={idx * 75}
                className={`rounded-2xl p-6 flex flex-col justify-between gap-4 border ${
                  idx % 2 === 1
                    ? 'bg-[#173B2C] border-[#529B6B]/45'
                    : 'bg-[#6B2209] border-[#F07824]/35'
                }`}
              >
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#93D3A3]">
                    {res.category} · {res.scriptureRef}
                  </p>
                  <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                    {res.title}
                  </h3>
                  <p className="text-sm text-[#FCE3C6] leading-relaxed">{res.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveResource(res)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#F9C68D] hover:text-white underline underline-offset-4 cursor-pointer self-start"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Read Full Reflection</span>
                </button>
              </AnimatedGardenCard>
            ))}
          </div>
        </div>
      </section>

      {/* Substack Hub & Newsletter */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <AnimatedGardenCard className="rounded-2xl bg-[#B94F1D] border border-[#F5A33B]/40 text-white p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="eyebrow-label text-[#FFF6EC]/90">Official Writing Channel</p>
              <h2 className="font-display-sora font-bold text-3xl">
                Read Trinity and I on Substack
              </h2>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                Long-form devotional essays, Bible study summaries, and community letters live at our official Substack publication.
              </p>
            </div>
            <div>
              <a
                href={settings.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#173B2C] border border-[#529B6B]/55 text-white hover:bg-[#245C42] text-sm font-bold transition-colors"
              >
                <span>Open substack.com/@trinityandi</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </AnimatedGardenCard>

          <AnimatedGardenCard delayMs={90} className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                <Mail className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                <span>Community Updates</span>
              </div>
              <h2 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
                Receive Study &amp; Outreach Notes
              </h2>
              <p className="text-sm text-[#D7EAD9]">
                Subscribe for seasonal reading plans, outreach recaps, and study guides.
              </p>
            </div>

            {subDone ? (
              <div className="rounded-xl bg-[#122D21] border border-[#529B6B]/50 p-5 flex items-center gap-3 text-sm text-[#93D3A3] font-semibold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Subscribed! Thank you for walking with us.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="w-full px-4 py-3 rounded-xl border border-[#529B6B]/45 bg-[#122D21] text-sm text-[#FFF6EC] placeholder:text-[#D7EAD9]/55 outline-none focus:border-[#F07824]"
                />
                {subErr && <p className="text-xs font-semibold text-[#F9C68D]">{subErr}</p>}
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Subscribe to Updates
                </button>
              </form>
            )}
          </AnimatedGardenCard>
        </div>
      </section>

      {/* Animated Article Reader Drawer */}
      <AnimatePresence>
        {activeResource && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeResource.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveResource(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="max-w-2xl w-full bg-[#4A1605] border border-[#529B6B]/45 rounded-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto space-y-4 shadow-2xl text-[#FFF6EC]"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs font-semibold text-[#93D3A3]">
                {activeResource.category} · {activeResource.scriptureRef}
              </p>
              <h2 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
                {activeResource.title}
              </h2>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#FCE3C6]">
                {activeResource.content.split('\n\n').map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-[#529B6B]/30 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveResource(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-xs font-semibold cursor-pointer"
                >
                  Close Reader
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Tribute Lightbox Modal */}
      <AnimatedLightbox
        open={Boolean(lightboxTribute)}
        onClose={() => setLightboxTribute(null)}
        label={lightboxTribute?.title ?? 'Tribute Preview'}
        maxWidthClass="max-w-xl"
      >
        {lightboxTribute && (
          <>
            <img
              src={lightboxTribute.imageUrl}
              alt={lightboxTribute.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-[#21170F]"
            />
            <div className="p-5">
              <p className="text-xs font-semibold text-[#93D3A3]">{lightboxTribute.dateLabel}</p>
              <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC] mt-0.5">
                {lightboxTribute.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#FCE3C6] mt-1">{lightboxTribute.summary}</p>
            </div>
          </>
        )}
      </AnimatedLightbox>
    </div>
  );
}
