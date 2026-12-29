import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, HeartHandshake, MapPin, Maximize2, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import {
  AnimatedCounter,
  AnimatedLightbox,
  FloatingGardenParticles,
  GardenRabbitMotif,
  RevealBlock,
} from '../components/motion/GardenMotion';
import { useSiteData } from '../context/SiteDataContext';
import { LOVE_BEYOND_BARS_MEDIA, type OutreachGalleryItem } from '../data/defaultContent';

export function LoveBeyondBarsPage() {
  const { projects, mediaGallery } = useSiteData();
  const project = projects.find((p) => p.slug === 'love-beyond-bars') || projects[0];

  const [filter, setFilter] = useState<'All' | 'Documentary Photo' | 'Prayer & Preparation' | 'Ministry Artwork'>('All');
  const [lightboxItem, setLightboxItem] = useState<OutreachGalleryItem | null>(null);

  const remotePhotos: OutreachGalleryItem[] = mediaGallery
    .filter((m) => m.section === 'outreach' || m.projectId === 'love-beyond-bars')
    .map((m) => ({
      id: m.id,
      title: m.title,
      caption: m.caption,
      tag: 'Documentary Photo',
      imageUrl: m.imageUrl,
      alt: m.title,
    }));

  const allMedia = [...LOVE_BEYOND_BARS_MEDIA, ...remotePhotos];
  const visibleMedia = allMedia.filter((m) => filter === 'All' || m.tag === filter);

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      {/* Breadcrumb & Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-16 lg:py-24 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={10} />
        <TropicalCornerFoliage side="right" className="w-60 h-60 absolute bottom-0 right-0 opacity-65 pointer-events-none" />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 space-y-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#93D3A3] hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="eyebrow-label text-[#93D3A3]">
                Flagship Outreach Report · In Collaboration With The Favored Lady
              </p>
              <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC]">
                Love Beyond Bars
              </h1>
              <p className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed">
                {project?.description}
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="flex items-center gap-2 text-sm font-medium text-[#FFF6EC]">
                  <MapPin className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                  <span>Young People&apos;s Home, Katako (Laranto), Jos</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#6B2209] border border-[#F07824]/35 p-6 shadow-sm">
                <Users className="w-5 h-5 text-[#F5A33B] mb-2" aria-hidden="true" />
                <div className="font-display-sora font-extrabold text-4xl text-[#FFF6EC]">
                  <AnimatedCounter value={26} />
                </div>
                <p className="text-xs font-medium text-[#FCE3C6] mt-1">Children Reached</p>
              </div>
              <div className="rounded-2xl bg-[#6B2209] border border-[#F07824]/35 p-6 shadow-sm">
                <HeartHandshake className="w-5 h-5 text-[#93D3A3] mb-2" aria-hidden="true" />
                <div className="font-display-sora font-extrabold text-4xl text-[#FFF6EC]">
                  <AnimatedCounter value={12} />
                </div>
                <p className="text-xs font-medium text-[#FCE3C6] mt-1">Volunteers Present</p>
              </div>
              <div className="col-span-2 rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 text-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3] mb-1">
                  Spiritual Preparation
                </p>
                <p className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                  7 Days to Fast (27 September – 3 October 2026)
                </p>
                <p className="text-xs text-[#D7EAD9] mt-1">
                  Daily corporate prayer on WhatsApp Call prior to arriving in Katako, Jos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Was Shared & Safeguarding Statement */}
      <section className="py-16 bg-[#5E1D07] border-b border-[#529B6B]/30">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <RevealBlock className="md:col-span-7 space-y-4">
            <h2 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
              What the Outreach Carried
            </h2>
            <p className="text-sm sm:text-base text-[#FCE3C6] leading-relaxed">
              Our visit united the Gospel of Jesus Christ with immediate practical support: sharing the Word of God together, praying personally with the young residents, distributing clothing, hot meals, snacks, drinks, a celebration cake, and soap-making materials alongside the staff of Young People&apos;s Home (Est. 1981).
            </p>
            <p className="text-sm text-[#FCE3C6] leading-relaxed">
              During the outreach, the team shared the message of salvation warmly with those present—honouring each young person&apos;s dignity without disclosing private spiritual responses or publicising unverified figures.
            </p>
          </RevealBlock>

          <RevealBlock delayMs={80} className="md:col-span-5 rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
              <Shield className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
              <span>Child Safeguarding &amp; Photo Ethics</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#D7EAD9]">
              Every photograph from Young People&apos;s Home involving young residents has been intentionally privacy-protected with face masking so accountability never compromises a child&apos;s safety or future.
            </p>
            <Link
              to="/impact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F9C68D] underline underline-offset-4 hover:text-white"
            >
              <span>Inspect Summarised Financial Report (₦122,000 / ₦114,000)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </RevealBlock>
        </div>
      </section>

      {/* Complete Documentary & Prayer Artwork Gallery */}
      <section className="py-20 bg-[#4A1605]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="flex items-end gap-4">
              <div>
                <p className="eyebrow-label text-[#93D3A3] mb-2">Documentary Archive</p>
                <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                  Visual Record of Katako, Jos ({allMedia.length} Items)
                </h2>
              </div>
              <GardenRabbitMotif className="w-16 h-14 hidden md:block shrink-0" />
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#173B2C] border border-[#529B6B]/45">
              {(['All', 'Documentary Photo', 'Prayer & Preparation', 'Ministry Artwork'] as const).map(
                (tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active ? 'text-white' : 'text-[#D7EAD9] hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="lbb-gallery-tab-pill"
                          className="absolute inset-0 rounded-lg bg-[#F07824]"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleMedia.map((item, idx) => (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  whileHover={{ y: -5, transition: { duration: 0.22 } }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                  className="rounded-2xl bg-[#6B2209] border border-[#F07824]/35 hover:border-[#93D3A3]/70 overflow-hidden flex flex-col justify-between group transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="relative aspect-[4/3] w-full bg-[#21170F] overflow-hidden cursor-pointer text-left"
                    aria-label={`Open full view for ${item.title}`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#173B2C]/90 text-white border border-[#529B6B]/40 opacity-90 group-hover:opacity-100">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                  <figcaption className="p-5 space-y-1.5">
                    <p className="text-xs font-semibold text-[#93D3A3]">{item.tag}</p>
                    <h3 className="font-display-sora font-bold text-base text-[#FFF6EC]">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#FCE3C6]">{item.caption}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Animated Lightbox Modal */}
      <AnimatedLightbox
        open={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        label={lightboxItem?.title ?? 'Outreach Photo Preview'}
        maxWidthClass="max-w-3xl"
      >
        {lightboxItem && (
          <>
            <img
              src={lightboxItem.imageUrl}
              alt={lightboxItem.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-[#21170F]"
            />
            <div className="p-5">
              <p className="text-xs font-semibold text-[#93D3A3]">{lightboxItem.tag}</p>
              <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC] mt-0.5">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-[#FCE3C6] mt-1">{lightboxItem.caption}</p>
            </div>
          </>
        )}
      </AnimatedLightbox>
    </div>
  );
}
