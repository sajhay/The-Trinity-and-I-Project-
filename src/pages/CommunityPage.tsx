import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ExternalLink,
  Heart,
  Maximize2,
  Music,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import { NextMeetingBannerWidget } from '../components/ScheduleWidgets';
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
  COMMUNITY_CULTURE_FLYERS,
  COMMUNITY_TRIBUTES,
  MEMBER_SPOTLIGHTS,
} from '../data/defaultContent';

interface FlyerPreview {
  title: string;
  subtitle: string;
  imageUrl: string;
  alt: string;
}

export function CommunityPage() {
  const { settings, readingPlans } = useSiteData();
  const [previewFlyer, setPreviewFlyer] = useState<FlyerPreview | null>(null);

  const weddingTribute = COMMUNITY_TRIBUTES.find(
    (t) => t.id === 'milestone-dec12-wedding'
  );
  const welcomeFlyer = COMMUNITY_CULTURE_FLYERS.find((f) => f.id === 'welcome-tai');
  const declarationsFlyer = COMMUNITY_CULTURE_FLYERS.find((f) => f.id === 'morning-declarations');
  const playlistFlyers = COMMUNITY_CULTURE_FLYERS.filter((f) => f.category === 'Worship Playlist');

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      {/* Opening Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-20 lg:py-24 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={12} />
        <TropicalCornerFoliage side="left" className="w-64 h-64 absolute bottom-0 left-0 pointer-events-none" />
        <TropicalCornerFoliage side="right" className="w-52 h-52 absolute top-0 right-0 opacity-70 pointer-events-none" />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 space-y-6">
          <p className="eyebrow-label text-[#93D3A3]">
            Our Community · {settings.memberCount} Reference Members Globally
          </p>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC] max-w-3xl">
            Nobody Has to Grow Alone.
          </h1>
          <p className="font-scripture text-2xl sm:text-3xl text-[#F9C68D] max-w-2xl leading-snug">
            &ldquo;{settings.heroIntro}&rdquo;
          </p>
          <div className="pt-2 max-w-4xl">
            <NextMeetingBannerWidget />
          </div>
        </div>
      </section>

      {/* Weekly Rhythms: Wednesday Bible Study & Saturday Prayer */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-12">
            <RevealBlock className="max-w-2xl">
              <p className="eyebrow-label text-[#93D3A3] mb-2">Weekly Gatherings</p>
              <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                Two Weekly Anchor Nights in the Word &amp; Prayer
              </h2>
            </RevealBlock>
            <GardenRabbitMotif className="w-24 h-20 hidden sm:block shrink-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedGardenCard className="rounded-2xl bg-[#6B2209] border border-[#F07824]/35 p-8 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow-label text-[#F9C68D]">Bible Study</span>
                <BookOpen className="w-5 h-5 text-[#F5A33B] animate-float-slow" aria-hidden="true" />
              </div>
              <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
                Wednesday Bible Study
              </h3>
              <p className="text-sm font-semibold text-[#93D3A3]">
                Every Wednesday · {settings.wednesdayTime} ({settings.meetingTimezone})
              </p>
              <p className="text-base leading-relaxed text-[#FCE3C6]">
                Interactive, discussion-rich Scripture sessions walking chapter by chapter through the Bible. You can ask questions openly, share observations, or quietly take notes as you grow.
              </p>
              <p className="text-xs font-medium text-[#D7EAD9] pt-3 border-t border-[#529B6B]/30">
                {settings.gatheringPlatform}
              </p>
            </AnimatedGardenCard>

            <AnimatedGardenCard delayMs={100} className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-8 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow-label text-[#93D3A3]">Intercession &amp; Worship</span>
                <Heart className="w-5 h-5 text-[#F5A33B] animate-firefly" aria-hidden="true" />
              </div>
              <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
                Saturday Prayer Experience
              </h3>
              <p className="text-sm font-semibold text-[#F9C68D]">
                Every Saturday · {settings.saturdayTime} ({settings.meetingTimezone})
              </p>
              <p className="text-base leading-relaxed text-[#D7EAD9]">
                A peaceful close to the week spent seeking God together—lifting up members across cities, praying for the lost, and building spiritual endurance together.
              </p>
              <p className="text-xs font-medium text-[#93D3A3] pt-3 border-t border-[#529B6B]/30">
                {settings.gatheringPlatform}
              </p>
            </AnimatedGardenCard>
          </div>
        </div>
      </section>

      {/* Welcome Flyer + Morning Declarations */}
      {(welcomeFlyer || declarationsFlyer) && (
        <section className="py-20 bg-[#4A1605] border-y border-[#529B6B]/30">
          <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
            <RevealBlock className="max-w-2xl mb-12">
              <p className="eyebrow-label text-[#93D3A3] mb-2">Hospitality &amp; Daily Rhythm</p>
              <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                Welcome Cards &amp; Morning Declarations
              </h2>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {welcomeFlyer && (
                <AnimatedGardenCard className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewFlyer({
                        title: welcomeFlyer.title,
                        subtitle: welcomeFlyer.subtitle,
                        imageUrl: welcomeFlyer.imageUrl,
                        alt: welcomeFlyer.alt,
                      })
                    }
                    className="relative aspect-square max-h-[380px] w-full bg-[#122D21] overflow-hidden group cursor-pointer"
                    aria-label={`Enlarge ${welcomeFlyer.title}`}
                  >
                    <img
                      src={welcomeFlyer.imageUrl}
                      alt={welcomeFlyer.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#4A1605]/90 text-white border border-[#F07824]/45 transition-transform group-hover:scale-110">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                  <div className="p-7 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                      <Sparkles className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                      <span>New Member Greeting</span>
                    </div>
                    <h3 className="font-display-sora font-bold text-xl text-[#FFF6EC]">
                      {welcomeFlyer.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#D7EAD9]">
                      {welcomeFlyer.subtitle}
                    </p>
                  </div>
                </AnimatedGardenCard>
              )}

              {declarationsFlyer && (
                <AnimatedGardenCard delayMs={100} className="rounded-2xl bg-[#6B2209] border border-[#F07824]/35 overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewFlyer({
                        title: declarationsFlyer.title,
                        subtitle: declarationsFlyer.subtitle,
                        imageUrl: declarationsFlyer.imageUrl,
                        alt: declarationsFlyer.alt,
                      })
                    }
                    className="relative aspect-square max-h-[380px] w-full bg-[#431304] overflow-hidden group cursor-pointer"
                    aria-label={`Enlarge ${declarationsFlyer.title}`}
                  >
                    <img
                      src={declarationsFlyer.imageUrl}
                      alt={declarationsFlyer.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#173B2C]/90 text-white border border-[#529B6B]/45 transition-transform group-hover:scale-110">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                  <div className="p-7 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F9C68D]">
                      <Sun className="w-4 h-4 text-[#F5A33B] animate-orbit-slow" aria-hidden="true" />
                      <span>Daily Faith Rhythm</span>
                    </div>
                    <h3 className="font-display-sora font-bold text-xl text-[#FFF6EC]">
                      {declarationsFlyer.title}
                    </h3>
                    <ul className="space-y-1 text-sm text-[#FCE3C6] font-medium">
                      {declarationsFlyer.highlights.map((line) => (
                        <li key={line}>&ldquo;{line}&rdquo;</li>
                      ))}
                    </ul>
                  </div>
                </AnimatedGardenCard>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAI-FAM Member of the Day & Birthdays */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <RevealBlock className="max-w-2xl">
              <p className="eyebrow-label text-[#93D3A3] mb-2">TAI-FAM Member Spotlights</p>
              <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                Member of the Day &amp; Birthday Honours
              </h2>
              <p className="text-sm sm:text-base text-[#FCE3C6] mt-2">
                Celebrating real brothers and sisters across Jos, Enugu, Abia, and beyond—remembering birthdays, hobbies, and favorite Scriptures together.
              </p>
            </RevealBlock>
            <DistantDeerMotif className="w-36 h-28 hidden md:block shrink-0" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEMBER_SPOTLIGHTS.map((member, idx) => (
              <AnimatedGardenCard
                key={member.id}
                delayMs={(idx % 4) * 65}
                className={`rounded-2xl overflow-hidden flex flex-col justify-between border group ${
                  idx % 2 === 1
                    ? 'bg-[#173B2C] border-[#529B6B]/45'
                    : 'bg-[#6B2209] border-[#F07824]/35'
                }`}
              >
                <figure className="flex flex-col h-full">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewFlyer({
                        title: member.nickname
                          ? `${member.fullName} (${member.nickname})`
                          : member.fullName,
                        subtitle: [
                          member.role,
                          member.location,
                          member.favoriteVerse ? `Verse: ${member.favoriteVerse}` : null,
                        ]
                          .filter(Boolean)
                          .join(' · '),
                        imageUrl: member.imageUrl,
                        alt: member.alt,
                      })
                    }
                    className="relative aspect-[3/4] w-full bg-[#21170F] overflow-hidden cursor-pointer"
                    aria-label={`Enlarge spotlight for ${member.fullName}`}
                  >
                    <img
                      src={member.imageUrl}
                      alt={member.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-[#173B2C]/90 text-white border border-[#529B6B]/45">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                  <figcaption className="p-4 space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#93D3A3]">
                      {member.badge}
                    </p>
                    <h3 className="font-display-sora font-bold text-base text-[#FFF6EC]">
                      {member.fullName}
                      {member.nickname && (
                        <span className="text-[#F9C68D] font-semibold text-xs ml-1.5">
                          ({member.nickname})
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-[#FCE3C6]">
                      {member.role} · {member.location}
                    </p>
                    <p className="text-[11px] text-[#D7EAD9]">
                      Birthday: {member.birthday}
                      {member.favoriteVerse ? ` · ${member.favoriteVerse}` : ''}
                    </p>
                  </figcaption>
                </figure>
              </AnimatedGardenCard>
            ))}
          </div>
        </div>
      </section>

      {/* Worship & Songs of the Week */}
      {playlistFlyers.length > 0 && (
        <section className="relative py-20 bg-[#4A1605] border-y border-[#529B6B]/30 overflow-hidden">
          <FloatingGardenParticles count={6} />
          <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8">
            <RevealBlock className="max-w-2xl mb-12">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3] mb-2">
                <Music className="w-4 h-4 text-[#F5A33B] animate-float-slow" aria-hidden="true" />
                <span>Songs of the Week &amp; Worship</span>
              </div>
              <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                T &amp; I Worship Playlists
              </h2>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {playlistFlyers.map((flyer, idx) => (
                <AnimatedGardenCard
                  key={flyer.id}
                  delayMs={idx * 90}
                  className={`rounded-2xl overflow-hidden border grid grid-cols-1 sm:grid-cols-12 items-stretch ${
                    idx % 2 === 0
                      ? 'bg-[#173B2C] border-[#529B6B]/45'
                      : 'bg-[#6B2209] border-[#F07824]/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewFlyer({
                        title: flyer.title,
                        subtitle: flyer.subtitle,
                        imageUrl: flyer.imageUrl,
                        alt: flyer.alt,
                      })
                    }
                    className="sm:col-span-5 relative aspect-[4/5] sm:aspect-auto w-full bg-[#21170F] overflow-hidden group cursor-pointer"
                    aria-label={`Enlarge ${flyer.title}`}
                  >
                    <img
                      src={flyer.imageUrl}
                      alt={flyer.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-[#173B2C]/90 text-white border border-[#529B6B]/45">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#93D3A3]">
                        Curated by @Trinityandibiblestudyclub
                      </p>
                      <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                        {flyer.title}
                      </h3>
                      <p className="text-xs text-[#FCE3C6] leading-relaxed">{flyer.subtitle}</p>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#D7EAD9] pt-3 border-t border-[#529B6B]/30">
                      {flyer.highlights.map((track) => (
                        <li key={track} className="font-medium">
                          {track}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedGardenCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* First-Time Visitors + Friendship Fridays */}
      <section className="relative py-20 bg-[#5E1D07] overflow-hidden">
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <AnimatedGardenCard className="lg:col-span-6 rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-8 space-y-4">
            <Users className="w-6 h-6 text-[#93D3A3]" aria-hidden="true" />
            <p className="eyebrow-label text-[#93D3A3]">First-Time Visitors</p>
            <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
              What to Expect on Your First Evening
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#D7EAD9]">
              Coming into an online faith space for the first time can feel unfamiliar. We welcome first-time guests with warmth, a heartfelt prayer of blessing, and zero pressure to speak before you are ready.
            </p>
            <p className="text-xs text-[#93D3A3] pt-3 border-t border-[#529B6B]/30">
              Our community sign-off tradition closes each meeting in gratitude and encouragement.
            </p>
          </AnimatedGardenCard>

          <AnimatedGardenCard delayMs={90} className="lg:col-span-6 rounded-2xl bg-[#6B2209] border border-[#F07824]/35 p-8 space-y-4">
            <Calendar className="w-6 h-6 text-[#F5A33B]" aria-hidden="true" />
            <p className="eyebrow-label text-[#F9C68D]">Coming in 2027 · Planned Initiative</p>
            <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
              Friendship Fridays
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#FCE3C6]">
              Dedicated Friday fellowship sessions in our 2027 calendar created specifically to help believers build genuine Christian friendships across borders beyond structured study hours.
            </p>
            <Link
              to="/2027"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#93D3A3] hover:text-white pt-2"
            >
              <span>See All 2027 Community Plans (Details TBA)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedGardenCard>
        </div>
      </section>

      {/* Reading Plans Summary + Community Wedding Milestone */}
      <section className="py-20 bg-[#4A1605] border-t border-[#529B6B]/30">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealBlock className="lg:col-span-6 space-y-5">
            <p className="eyebrow-label text-[#93D3A3]">Walking Together in Life &amp; Scripture</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              Shared Milestones &amp; Daily Reading Rhythms
            </h2>
            {readingPlans.slice(0, 1).map((plan) => (
              <div key={plan.id} className="p-6 rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 space-y-2">
                <p className="text-xs font-semibold text-[#93D3A3]">
                  {plan.status} · {plan.duration}
                </p>
                <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                  {plan.title}
                </h3>
                <p className="text-sm text-[#D7EAD9]">{plan.description}</p>
                <Link
                  to="/bible-study"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F9C68D] pt-2 hover:text-white"
                >
                  <span>Explore Full 12-Book Study Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
            {weddingTribute && (
              <p className="text-sm leading-relaxed text-[#FCE3C6]">
                <strong className="text-[#FFF6EC]">{weddingTribute.title} ({weddingTribute.dateLabel}):</strong>{' '}
                {weddingTribute.summary}
              </p>
            )}
          </RevealBlock>

          {weddingTribute && (
            <RevealBlock delayMs={100} className="lg:col-span-6">
              <figure className="rounded-2xl overflow-hidden border border-[#529B6B]/45 bg-[#173B2C] group">
                <img
                  src={weddingTribute.imageUrl}
                  alt={weddingTribute.alt}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/5] max-h-[460px] object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <figcaption className="p-5 text-xs sm:text-sm text-[#D7EAD9] bg-[#122D21]">
                  {weddingTribute.title} — {weddingTribute.dateLabel}. Honoured transparently in brotherhood.
                </figcaption>
              </figure>
            </RevealBlock>
          )}
        </div>
      </section>

      {/* Prominent WhatsApp Community CTA */}
      <section className="py-16 bg-[#173B2C] text-white border-t border-[#529B6B]/35">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
              Step Inside the WhatsApp Community
            </h2>
            <p className="text-sm text-[#D7EAD9]">
              All Wednesday &amp; Saturday gathering links and daily reminders are shared directly inside.
            </p>
          </div>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            href={settings.communityJoinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-bold shrink-0 transition-colors shadow-md"
          >
            <span>Join WhatsApp Group</span>
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatedLightbox
        open={Boolean(previewFlyer)}
        onClose={() => setPreviewFlyer(null)}
        label={previewFlyer?.title ?? 'Community Flyer Preview'}
        maxWidthClass="max-w-xl"
      >
        {previewFlyer && (
          <>
            <img
              src={previewFlyer.imageUrl}
              alt={previewFlyer.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-[#21170F]"
            />
            <div className="p-5">
              <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                {previewFlyer.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#FCE3C6] mt-1">{previewFlyer.subtitle}</p>
            </div>
          </>
        )}
      </AnimatedLightbox>
    </div>
  );
}
