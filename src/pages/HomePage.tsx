import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  ExternalLink,
  HeartHandshake,
  MapPin,
  Music,
  Quote,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AudioGardenPlayer } from '../components/AudioGardenPlayer';
import { NextMeetingBannerWidget } from '../components/ScheduleWidgets';
import {
  AnimatedCounter,
  AnimatedGardenCard,
  HeroScrollCue,
  RevealBlock,
} from '../components/motion/GardenMotion';
import { OrangeGardenHero3D } from '../components/three/OrangeGardenHero3D';
import { useSiteData } from '../context/SiteDataContext';
import {
  BIBLE_STUDY_161_BOOKS,
  CAMPAIGN_POSTERS,
  COMMUNITY_CULTURE_FLYERS,
  COMMUNITY_TRIBUTES,
  LIFE_AT_TRINITY_ITEMS,
  LOVE_BEYOND_BARS_MEDIA,
  MEMBER_SPOTLIGHTS,
  MEMBER_TESTIMONIES,
} from '../data/defaultContent';

const HERO_CURIOSITY_DOORS = [
  {
    id: 'trinity',
    question: 'Why "Trinity and I"?',
    hook: 'It is not a church name. It is a relationship.',
    answer:
      '"Trinity" is God — Father, Son, and Holy Spirit. "And I" is you. Our entire community is built around real, personal intimacy with the Godhead — walked out honestly together.',
    linkTo: '/about',
    linkLabel: 'Uncover our story',
  },
  {
    id: 'eden',
    question: 'What was lost in Eden?',
    hook: 'The Garden of His Presence points somewhere older.',
    answer:
      'Before hiding, fear, or religious noise, humanity walked openly with God in the cool of the day (Genesis 3:8). We exist to step back into that closeness through Scripture and prayer.',
    linkTo: '/about',
    linkLabel: 'Explore the meaning',
  },
  {
    id: 'midnight',
    question: 'Why 10:00 p.m.?',
    hook: 'When the world goes quiet, something different begins.',
    answer:
      'Every Wednesday and Saturday at 10:00 p.m. WAT, believers and curious seekers across borders gather online to read the Bible chapter by chapter and pray together — nobody left to grow alone.',
    linkTo: '/bible-study',
    linkLabel: 'See the 161-day record',
  },
];

export function HomePage() {
  const { settings, annualPlans, accountabilityRecords } = useSiteData();
  const [activeDoorId, setActiveDoorId] = useState<string>(HERO_CURIOSITY_DOORS[0].id);
  const [identityTab, setIdentityTab] = useState<'trinity' | 'eden'>('trinity');

  const activeDoor =
    HERO_CURIOSITY_DOORS.find((d) => d.id === activeDoorId) ?? HERO_CURIOSITY_DOORS[0];

  const lbbGroupPhoto = LOVE_BEYOND_BARS_MEDIA[0];
  const lbbFastPoster = LOVE_BEYOND_BARS_MEDIA[1];
  const weddingPhoto = COMMUNITY_TRIBUTES.find((t) => t.id === 'milestone-dec12-wedding');
  const lbbFinance = accountabilityRecords.find((r) => r.id === 'lbb-financial-provisional');
  const featuredStudyFlyers = [
    CAMPAIGN_POSTERS.find((p) => p.id === 'romans-16-days'),
    CAMPAIGN_POSTERS.find((p) => p.id === 'james-faith-in-action'),
    CAMPAIGN_POSTERS.find((p) => p.id === 'hebrews-ch4'),
    CAMPAIGN_POSTERS.find((p) => p.id === 'acts-28'),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));
  const featuredCulture = COMMUNITY_CULTURE_FLYERS.filter((f) =>
    ['morning-declarations', 'playlist-songs-first-time', 'playlist-ti-cassette'].includes(f.id)
  );
  const featuredTestimonies = [
    MEMBER_TESTIMONIES[2],
    MEMBER_TESTIMONIES[3],
    MEMBER_TESTIMONIES[5],
  ].filter(Boolean);

  return (
    <div className="relative bg-[#561905] text-[#FFF6EC] overflow-x-clip">
      {/* SECTION 1: Plain Dark-Orange Canvas + Realistic 3D Butterflies, Deer & Rabbits */}
      <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden border-b border-[#F07824]/25 bg-[#561905]">
        <OrangeGardenHero3D />

        {/* Subtle plain-color fade only on the far left for maximum headline sharpness without obscuring 3D wildlife */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#451303]/88 via-[#561905]/45 to-transparent pointer-events-none z-[5]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto w-full px-5 sm:px-8 pt-12 pb-8 flex-1 flex flex-col justify-center">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="eyebrow-label text-[#93D3A3] mb-4"
            >
              {settings.organizationName} · {settings.tagline} · Est. {settings.foundedDate}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="font-display-sora font-extrabold type-hero text-[#FFF6EC] mb-5"
            >
              What Happens When God Feels Close Again?
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="font-scripture text-2xl sm:text-3xl text-[#F9C68D] leading-snug mb-4"
            >
              &ldquo;Before distance. Before hiding. Before faith felt like a performance.&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed mb-8"
            >
              200+ strangers across cities chose not to grow alone. One chapter at a time. No masks. No perfection required.
            </motion.p>

            {/* Bold Primary Action + Quiet Secondary Escape */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="flex flex-wrap items-center gap-4 mb-7"
            >
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={settings.communityJoinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm sm:text-base font-bold shadow-lg transition-colors whitespace-nowrap"
              >
                <span>Step Inside the Community</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </motion.a>

              <a
                href="#whats-behind-the-name"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#173B2C] hover:bg-[#1F543D] border border-[#529B6B]/60 text-[#FFF6EC] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Wait — What Is This About?</span>
                <ArrowRight className="w-4 h-4 text-[#93D3A3]" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Optional Welcome Audio (strictly OFF by default) */}
            <AudioGardenPlayer />
          </div>

          {/* Interactive 3-Question Curiosity Deck right inside the first viewport */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-10 max-w-4xl rounded-2xl bg-[#122D21] border border-[#529B6B]/50 p-4 sm:p-5 shadow-xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4" role="tablist" aria-label="Curiosity questions">
              {HERO_CURIOSITY_DOORS.map((door) => {
                const isActive = door.id === activeDoorId;
                return (
                  <button
                    key={door.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDoorId(door.id)}
                    className={`relative min-h-[48px] text-left px-4 py-3 rounded-xl font-display-sora font-bold text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-[#F07824] text-white'
                        : 'bg-[#173B2C] text-[#D7EAD9] hover:bg-[#214E3A] hover:text-white border border-[#529B6B]/30'
                    }`}
                  >
                    <span className="truncate">{door.question}</span>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? 'rotate-90 text-white' : 'text-[#93D3A3]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDoor.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2 py-1"
              >
                <div className="space-y-1 max-w-2xl">
                  <p className="font-scripture text-xl text-[#F9C68D] leading-snug">
                    {activeDoor.hook}
                  </p>
                  <p className="text-sm text-[#E5F2E8] leading-relaxed">
                    {activeDoor.answer}
                  </p>
                </div>
                <Link
                  to={activeDoor.linkTo}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#93D3A3] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>{activeDoor.linkLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Live Next Meeting Countdown & Local Time Converter */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-4 max-w-4xl"
          >
            <NextMeetingBannerWidget compact />
          </motion.div>
        </div>

        <div className="relative z-10 pb-6 flex justify-center">
          <HeroScrollCue href="#whats-behind-the-name" />
        </div>
      </section>

      {/* SECTION 2: What Is Behind the Name? (Interactive Identity Toggle + Plain Clean Surfaces) */}
      <section
        id="whats-behind-the-name"
        className="py-20 lg:py-28 bg-[#4A1605] border-b border-[#F07824]/20"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <RevealBlock className="lg:col-span-7 space-y-6">
            <p className="eyebrow-label text-[#93D3A3]">Start With the Name</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              Wait — What Is This Name Really Telling You?
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#FCE3C6]">
              Most people scroll past names without pausing. Ours carries two truths most hearts quietly hunger for. Tap each half to see why it matters.
            </p>

            {/* Bold Segmented Interactive Switcher */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#381003] border border-[#F07824]/30 w-fit" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={identityTab === 'trinity'}
                onClick={() => setIdentityTab('trinity')}
                className={`min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  identityTab === 'trinity'
                    ? 'bg-[#F07824] text-white'
                    : 'text-[#FCE3C6] hover:text-white'
                }`}
              >
                01. Trinity (God) and I
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={identityTab === 'eden'}
                onClick={() => setIdentityTab('eden')}
                className={`min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  identityTab === 'eden'
                    ? 'bg-[#266044] text-white'
                    : 'text-[#FCE3C6] hover:text-white'
                }`}
              >
                02. The Garden of His Presence
              </button>
            </div>

            <AnimatePresence mode="wait">
              {identityTab === 'trinity' ? (
                <motion.div
                  key="trinity"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-2xl bg-[#6B2209] border border-[#F07824]/45 p-7 space-y-3"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F9C68D]">
                    Intimacy With the Godhead
                  </p>
                  <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
                    Not God at a Distance. God With You.
                  </h3>
                  <p className="text-base leading-relaxed text-[#FCE3C6]">
                    &ldquo;Trinity&rdquo; means God — Father, Son, and Holy Spirit. &ldquo;And I&rdquo; is the invitation for you personally. We gather to know the Godhead up close in Word, prayer, and honest fellowship (2 Corinthians 13:14; 1 John 1:3).
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="eden"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/55 p-7 space-y-3"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#93D3A3]">
                    The Intimacy of Eden
                  </p>
                  <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
                    Remember When Walking With God Felt Natural?
                  </h3>
                  <p className="text-base leading-relaxed text-[#D7EAD9]">
                    &ldquo;The Garden of His Presence&rdquo; echoes the Garden of Eden (Genesis 2:8; 3:8) — before shame built walls, before people hid. Honest questions, unhurried Scripture, and room to breathe.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <blockquote className="p-6 rounded-2xl bg-[#173B2C] border border-[#529B6B]/45">
              <p className="font-scripture text-2xl sm:text-3xl leading-snug text-[#FFF6EC]">
                &ldquo;{settings.philosophyText}&rdquo;
              </p>
              <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                Global Online Bible Study Community · {settings.memberCount} Reference Members
              </footer>
            </blockquote>
          </RevealBlock>

          <RevealBlock delayMs={100} className="lg:col-span-5">
            <div className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/50 p-8 space-y-6 shadow-md">
              <div className="space-y-2">
                <p className="eyebrow-label text-[#93D3A3]">When Do We Actually Meet?</p>
                <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
                  Two Nights That Shift Your Week
                </h3>
              </div>
              <div className="space-y-4">
                <div className="pb-4 border-b border-[#529B6B]/30">
                  <p className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                    Wednesday Bible Study
                  </p>
                  <p className="text-sm text-[#F9C68D] font-semibold mt-0.5">
                    Every Wednesday · {settings.wednesdayTime} ({settings.meetingTimezone})
                  </p>
                </div>
                <div className="pb-4 border-b border-[#529B6B]/30">
                  <p className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                    Saturday Prayer Experience
                  </p>
                  <p className="text-sm text-[#F9C68D] font-semibold mt-0.5">
                    Every Saturday · {settings.saturdayTime} ({settings.meetingTimezone})
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[#D7EAD9]">
                  Joining details are shared directly inside our WhatsApp room. Questions first? Write{' '}
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="font-semibold text-[#F9C68D] underline underline-offset-4"
                  >
                    {settings.contactEmail}
                  </a>{' '}
                  or reach <span className="font-semibold text-white">{settings.whatsappHandle}</span>.
                </p>
                <a
                  href={settings.communityJoinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-bold transition-colors"
                >
                  <span>Reserve Your Seat in WhatsApp</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 3: Two Ancient Questions We Refuse to Ignore */}
      <section className="py-20 lg:py-28 bg-[#561905]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock className="max-w-2xl mb-14 space-y-3">
            <p className="eyebrow-label text-[#93D3A3]">Why Does This Even Exist?</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              Two Questions We Refuse to Ignore
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <AnimatedGardenCard className="lg:col-span-6 rounded-2xl bg-[#6B2209] border border-[#F07824]/40 hover:border-[#F5A33B] p-8 sm:p-10 flex flex-col justify-between transition-colors">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F9C68D]">
                  Question 01 · Who Are We Really Looking For?
                </p>
                <div className="flex items-baseline gap-3">
                  <span className="font-display-sora font-extrabold text-3xl sm:text-4xl text-[#F5A33B] tracking-tight">
                    SEEK
                  </span>
                  <span className="font-scripture text-2xl text-[#93D3A3]">&amp;</span>
                  <span className="font-display-sora font-extrabold text-3xl sm:text-4xl text-[#FFF6EC] tracking-tight">
                    SAVE
                  </span>
                </div>
                <p className="font-scripture text-xl sm:text-2xl text-[#FFF6EC] leading-snug">
                  &ldquo;For the Son of man is come to seek and to save that which was lost.&rdquo;
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                  Luke 19:10 (KJV)
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#FCE3C6]">
                  Not the loud. Not the already-polished. The ones still searching at midnight, doubting in silence, or wondering if God still notices them.
                </p>
              </div>
              <div className="pt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#F9C68D] hover:text-white underline underline-offset-4"
                >
                  <span>Read our full conviction</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimatedGardenCard>

            <AnimatedGardenCard delayMs={100} className="lg:col-span-6 rounded-2xl bg-[#173B2C] border border-[#529B6B]/50 hover:border-[#93D3A3] p-8 sm:p-10 flex flex-col justify-between transition-colors">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#93D3A3]">
                  Question 02 · Why Do So Many Quit in Silence?
                </p>
                <h3 className="font-display-sora font-extrabold text-3xl sm:text-4xl text-[#FFF6EC] tracking-tight">
                  Nobody Grows Alone.
                </h3>
                <p className="font-scripture text-xl sm:text-2xl text-[#FFF6EC] leading-snug">
                  &ldquo;Iron sharpeneth iron; so a man sharpeneth the countenance of his friend.&rdquo;
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F9C68D]">
                  Proverbs 27:17 (KJV)
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#D7EAD9]">
                  Isolation kills consistency. When real believers walk shoulder to shoulder — asking honest questions without pretending — quiet sparks turn into steady roots.
                </p>
              </div>
              <div className="pt-8">
                <Link
                  to="/community"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#93D3A3] hover:text-white underline underline-offset-4"
                >
                  <span>Meet the people inside</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimatedGardenCard>
          </div>
        </div>
      </section>

      {/* SECTION 4: Mission & Vision */}
      <section className="py-20 bg-[#4A1605] border-y border-[#F07824]/20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <RevealBlock className="max-w-2xl space-y-2">
            <p className="eyebrow-label text-[#93D3A3]">Bigger Than a Group Chat</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              What Are We Actually Trying to Start?
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <AnimatedGardenCard className="rounded-2xl bg-[#B94F1D] border border-[#F5A33B]/45 text-white p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="eyebrow-label text-[#FFF6EC]/85 mb-3">Our Mission</p>
                <h3 className="font-display-sora font-bold text-2xl sm:text-3xl mb-4">
                  Walking Together in Word &amp; Compassion
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-white/95">
                  {settings.missionStatement}
                </p>
              </div>
              <div className="pt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-white underline underline-offset-4 hover:text-[#F9C68D]"
                >
                  <span>See Our 12 Core Values</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimatedGardenCard>

            <AnimatedGardenCard delayMs={90} className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/50 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="eyebrow-label text-[#93D3A3] mb-3">
                  Our Vision (Prayerful Aspiration)
                </p>
                <h3 className="font-display-sora font-bold text-2xl sm:text-3xl text-[#FFF6EC] mb-4">
                  A Global Spiritual Home
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-[#D7EAD9]">
                  {settings.visionStatement}
                </p>
              </div>
              <div className="pt-8">
                <Link
                  to="/2027"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#F9C68D] underline underline-offset-4 hover:text-white"
                >
                  <span>Peek Into What Comes Next</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimatedGardenCard>
          </div>
        </div>
      </section>

      {/* SECTION 5: Life at Trinity and I */}
      <section className="py-20 lg:py-28 bg-[#561905]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="eyebrow-label text-[#93D3A3] mb-3">Seven Rhythms</p>
              <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                What Actually Happens Here Every Week?
              </h2>
            </div>
            <Link
              to="/community"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#173B2C] border border-[#529B6B]/50 hover:bg-[#1F543D] text-sm font-bold text-[#FFF6EC] whitespace-nowrap transition-colors"
            >
              <span>Explore Community Life</span>
              <ArrowRight className="w-4 h-4 text-[#93D3A3]" />
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {LIFE_AT_TRINITY_ITEMS.slice(0, 4).map((item, idx) => (
                <AnimatedGardenCard
                  key={item.id}
                  delayMs={idx * 65}
                  className={`rounded-2xl p-6 border ${
                    idx % 2 === 1
                      ? 'bg-[#173B2C] border-[#529B6B]/45'
                      : 'bg-[#6B2209] border-[#F07824]/35'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.12em] mb-2 ${
                      idx % 2 === 1 ? 'text-[#93D3A3]' : 'text-[#F9C68D]'
                    }`}
                  >
                    {item.schedule}
                  </p>
                  <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC] mb-2">
                    {item.title}
                  </h3>
                  {item.metric && (
                    <p className="font-display-sora font-extrabold text-3xl text-[#F5A33B] mb-2 tabular-nums">
                      {item.metric}
                    </p>
                  )}
                  <p
                    className={`text-sm leading-relaxed ${
                      idx % 2 === 1 ? 'text-[#D7EAD9]' : 'text-[#FCE3C6]'
                    }`}
                  >
                    {item.summary}
                  </p>
                </AnimatedGardenCard>
              ))}
            </div>

            <AnimatedGardenCard delayMs={160} className="lg:col-span-5 rounded-2xl bg-[#6B2209] border border-[#F07824]/35 overflow-hidden flex flex-col">
              {weddingPhoto && (
                <div className="aspect-[4/3] overflow-hidden bg-[#4A1605] group">
                  <img
                    src={weddingPhoto.imageUrl}
                    alt={weddingPhoto.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#93D3A3] mb-1">
                    {LIFE_AT_TRINITY_ITEMS[4].schedule}
                  </p>
                  <h3 className="font-display-sora font-bold text-xl text-[#FFF6EC] mb-2">
                    {LIFE_AT_TRINITY_ITEMS[4].title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#FCE3C6]">
                    {LIFE_AT_TRINITY_ITEMS[4].summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#529B6B]/30 space-y-3">
                  <div>
                    <h4 className="font-display-sora font-semibold text-sm text-[#F9C68D]">
                      06. {LIFE_AT_TRINITY_ITEMS[5].title}
                    </h4>
                    <p className="text-xs text-[#FCE3C6] mt-0.5">
                      {LIFE_AT_TRINITY_ITEMS[5].summary}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-display-sora font-semibold text-sm text-[#93D3A3]">
                      07. {LIFE_AT_TRINITY_ITEMS[6].title}
                    </h4>
                    <p className="text-xs text-[#FCE3C6] mt-0.5">
                      {LIFE_AT_TRINITY_ITEMS[6].summary}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedGardenCard>
          </div>
        </div>
      </section>

      {/* SECTION 6: 161 Days in the Word */}
      <section className="py-20 lg:py-28 bg-[#4A1605] border-y border-[#F07824]/20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock className="max-w-3xl mb-12 space-y-4">
            <p className="eyebrow-label text-[#93D3A3]">
              29 January 2026 – 8 July 2026
            </p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              161 Days. 12 Books. Zero Shortcuts. What Changed?
            </h2>
            <p className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed">
              We walked consecutively from Romans to 2 Corinthians — pausing three unhurried days after every finished book before turning the page.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
            {[
              { value: 161, label: 'Consecutive Days' },
              { value: 12, label: 'Books Completed' },
              { value: 128, label: 'Chapters Studied' },
              { value: 33, label: 'Summary Interval Days' },
              { value: 322, label: 'Estimated Study Hours' },
            ].map((stat, idx) => (
              <AnimatedGardenCard
                key={stat.label}
                delayMs={idx * 55}
                className={`rounded-2xl p-5 sm:p-6 border ${
                  idx % 2 === 0
                    ? 'bg-[#173B2C] border-[#529B6B]/45'
                    : 'bg-[#6B2209] border-[#F07824]/35'
                }`}
              >
                <div className="font-display-sora font-extrabold text-3xl sm:text-4xl text-[#F5A33B]">
                  <AnimatedCounter value={stat.value} />
                </div>
                <p className="mt-2 text-xs sm:text-sm font-medium text-[#FFF6EC]">
                  {stat.label}
                </p>
              </AnimatedGardenCard>
            ))}
          </div>

          <RevealBlock className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 mb-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#D7EAD9]">
              {BIBLE_STUDY_161_BOOKS.map((b, i) => (
                <span key={b.order}>
                  <strong className="text-[#FFF6EC]">{b.book}</strong> ({b.chapters})
                  {i < BIBLE_STUDY_161_BOOKS.length - 1 ? ' ·' : ''}
                </span>
              ))}
            </div>
            <Link
              to="/bible-study"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span>Inspect All {CAMPAIGN_POSTERS.length} Book Flyers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealBlock>

          {featuredStudyFlyers.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {featuredStudyFlyers.map((poster, idx) => (
                <AnimatedGardenCard key={poster.id} delayMs={idx * 65}>
                  <Link
                    to="/bible-study"
                    className="block rounded-xl overflow-hidden bg-[#6B2209] border border-[#F07824]/35 group hover:border-[#93D3A3] transition-colors shadow-sm"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-[#21170F]">
                      <img
                        src={poster.imageUrl}
                        alt={poster.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-[11px] font-semibold text-[#93D3A3]">{poster.series}</p>
                      <p className="text-xs font-bold text-[#FFF6EC] line-clamp-1 mt-0.5">
                        {poster.title}
                      </p>
                    </div>
                  </Link>
                </AnimatedGardenCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 7: Love Beyond Bars */}
      <section className="py-20 lg:py-28 bg-[#561905]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealBlock className="lg:col-span-7 space-y-5">
            <p className="eyebrow-label text-[#93D3A3]">Beyond Our Screens</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              What Happened When We Took Faith Outside?
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#FCE3C6]">
              Online devotion became tangible presence at Young People&apos;s Home in Laranto / Katako, Jos, Plateau State, Nigeria. Prepared by seven days of prayer and fasting (27 September – 3 October 2026) and carried out alongside The Favored Lady, 12 volunteers spent the day with 26 children sharing the Word, meals, soap-making supplies, snacks, and joyful fellowship.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#173B2C] rounded-xl p-4 border border-[#529B6B]/45">
                <Users className="w-4 h-4 text-[#93D3A3] mb-1.5" aria-hidden="true" />
                <p className="font-display-sora font-bold text-2xl text-[#FFF6EC] tabular-nums">26</p>
                <p className="text-xs text-[#D7EAD9]">Children reached</p>
              </div>
              <div className="bg-[#6B2209] rounded-xl p-4 border border-[#F07824]/35">
                <HeartHandshake className="w-4 h-4 text-[#F5A33B] mb-1.5" aria-hidden="true" />
                <p className="font-display-sora font-bold text-2xl text-[#FFF6EC] tabular-nums">12</p>
                <p className="text-xs text-[#FCE3C6]">Dedicated volunteers</p>
              </div>
              <div className="bg-[#173B2C] rounded-xl p-4 border border-[#529B6B]/45 col-span-2 sm:col-span-1">
                <MapPin className="w-4 h-4 text-[#93D3A3] mb-1.5" aria-hidden="true" />
                <p className="font-display-sora font-bold text-base text-[#FFF6EC]">Katako, Jos</p>
                <p className="text-xs text-[#D7EAD9]">Plateau State, Nigeria</p>
              </div>
            </div>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                to="/projects/love-beyond-bars"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-bold transition-colors"
              >
                <span>Open Full Documentary Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/partner"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-xl border border-[#529B6B]/60 bg-[#173B2C] hover:bg-[#1F543D] text-[#FFF6EC] text-sm font-bold transition-colors"
              >
                <span>Back the Next Outreach</span>
              </Link>
            </div>
          </RevealBlock>

          <RevealBlock delayMs={100} className="lg:col-span-5 space-y-4">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl overflow-hidden border border-[#529B6B]/45 bg-[#173B2C] shadow-md group"
            >
              <img
                src={lbbGroupPhoto.imageUrl}
                alt={lbbGroupPhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <p className="p-4 text-xs text-[#D7EAD9]">{lbbGroupPhoto.caption}</p>
            </motion.div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#6B2209] border border-[#F07824]/35">
              <img
                src={lbbFastPoster.imageUrl}
                alt={lbbFastPoster.alt}
                referrerPolicy="no-referrer"
                className="w-16 h-20 object-cover rounded-lg shrink-0"
              />
              <div>
                <p className="text-xs font-semibold text-[#93D3A3]">Prayer Preparation</p>
                <p className="font-display-sora font-bold text-sm text-[#FFF6EC]">
                  7 Days to Fast (27 Sept – 3 Oct 2026)
                </p>
                <p className="text-xs text-[#FCE3C6]">Daily WhatsApp Call intercession ahead of outreach</p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 8: Impact & Financial Stewardship */}
      <section className="py-20 bg-[#4A1605] border-y border-[#F07824]/20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock className="rounded-2xl border border-[#529B6B]/50 bg-[#173B2C] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                <ShieldCheck className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                <span>Stewardship &amp; Accountability</span>
              </div>
              <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                Where Does Every Single Naira Actually Go?
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#D7EAD9]">
                Summarised project budgets and receipts stay open for anyone to examine — while individual giver names and personal amounts remain strictly private.
              </p>
              <Link
                to="/impact"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#F9C68D] underline underline-offset-4 hover:text-white"
              >
                <span>Inspect Every Itemised Report</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-5 bg-[#4A1605] rounded-xl border border-[#F07824]/35 p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#FFF6EC]">Love Beyond Bars Ledger</span>
                <span className="font-semibold text-[#93D3A3]">
                  {lbbFinance?.verified ? 'Verified' : 'Provisional, awaiting verification'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center border-y border-[#529B6B]/30 py-4">
                <div>
                  <p className="text-[11px] text-[#F3CFA9]">Contributions</p>
                  <p className="font-display-sora font-bold text-base sm:text-lg text-[#FFF6EC] tabular-nums">
                    ₦122,000
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#F3CFA9]">Expenditure</p>
                  <p className="font-display-sora font-bold text-base sm:text-lg text-[#F5A33B] tabular-nums">
                    ₦114,000
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#F3CFA9]">Balance</p>
                  <p className="font-display-sora font-bold text-base sm:text-lg text-[#93D3A3] tabular-nums">
                    ₦8,000
                  </p>
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-[#FCE3C6]">
                Plus Community Wedding Fellowship (12 Dec 2026): ₦20,000 received · ₦18,800 expended · ₦1,200 balance.
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 9: Looking Ahead to 2027 */}
      <section className="py-20 bg-[#561905]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow-label text-[#93D3A3] mb-2">Looking Ahead</p>
              <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                What Is Being Planted for 2027?
              </h2>
            </div>
            <Link
              to="/2027"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#F9C68D] hover:text-white underline underline-offset-4"
            >
              <span>Unlock Full 2027 Blueprint</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {annualPlans.slice(0, 4).map((plan, idx) => (
              <AnimatedGardenCard
                key={plan.id}
                delayMs={idx * 65}
                className={`rounded-2xl p-6 flex flex-col justify-between border ${
                  idx % 2 === 1
                    ? 'bg-[#173B2C] border-[#529B6B]/45'
                    : 'bg-[#6B2209] border-[#F07824]/35'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold mb-2 ${
                      idx % 2 === 1 ? 'text-[#93D3A3]' : 'text-[#F9C68D]'
                    }`}
                  >
                    {plan.status} · {plan.expectedDate}
                  </p>
                  <h3 className="font-display-sora font-bold text-base text-[#FFF6EC] mb-2">
                    {plan.projectName}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#FCE3C6]">
                    {plan.description}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#529B6B]/25 flex items-center gap-1.5 text-xs text-[#D7EAD9]">
                  <Calendar className="w-3.5 h-3.5 text-[#93D3A3]" aria-hidden="true" />
                  <span>{plan.location}</span>
                </div>
              </AnimatedGardenCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9B: Culture, Worship & Real Voices */}
      <section className="py-20 bg-[#4A1605] border-t border-[#F07824]/20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
          <div>
            <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3] mb-2">
                  <Music className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                  <span>Daily Culture, Worship &amp; TAI-FAM</span>
                </div>
                <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                  Declarations, Songs &amp; the Faces Behind Them
                </h2>
              </div>
              <Link
                to="/community"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#F9C68D] hover:text-white underline underline-offset-4"
              >
                <span>See All {MEMBER_SPOTLIGHTS.length} Spotlights &amp; Playlists</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredCulture.map((item, idx) => (
                <AnimatedGardenCard key={item.id} delayMs={idx * 75}>
                  <Link
                    to="/community"
                    className={`rounded-2xl overflow-hidden border flex flex-col justify-between group h-full ${
                      idx === 1
                        ? 'bg-[#173B2C] border-[#529B6B]/45'
                        : 'bg-[#6B2209] border-[#F07824]/35'
                    }`}
                  >
                    <div className="aspect-[4/4] overflow-hidden bg-[#21170F]">
                      <img
                        src={item.imageUrl}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="p-5 space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#93D3A3]">
                        {item.category}
                      </p>
                      <h3 className="font-display-sora font-bold text-base text-[#FFF6EC]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#FCE3C6] line-clamp-2">{item.subtitle}</p>
                    </div>
                  </Link>
                </AnimatedGardenCard>
              ))}
            </div>
          </div>

          <div>
            <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="eyebrow-label text-[#93D3A3] mb-2">
                  200+ Members Milestone · Real Testimonies
                </p>
                <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                  What Do Real Members Say When Nobody Is Watching?
                </h2>
              </div>
              <Link
                to="/stories"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#F9C68D] hover:text-white underline underline-offset-4"
              >
                <span>Read All {MEMBER_TESTIMONIES.length} Testimonies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredTestimonies.map((t, idx) => (
                <AnimatedGardenCard
                  key={t.id}
                  delayMs={idx * 75}
                  className={`rounded-2xl p-6 border flex flex-col justify-between gap-4 ${
                    idx === 1
                      ? 'bg-[#173B2C] border-[#529B6B]/45'
                      : 'bg-[#6B2209] border-[#F07824]/35'
                  }`}
                >
                  <blockquote className="flex flex-col justify-between gap-4 h-full">
                    <div className="space-y-2.5">
                      <Quote className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                      <p className="text-sm leading-relaxed text-[#FFF6EC] line-clamp-5">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="pt-3 border-t border-[#529B6B]/30 flex items-center justify-between">
                      <cite className="not-italic font-display-sora font-bold text-sm text-[#F9C68D]">
                        ~ {t.author}
                      </cite>
                      <Link
                        to="/stories"
                        className="text-xs font-semibold text-[#93D3A3] hover:text-white"
                      >
                        Read full →
                      </Link>
                    </footer>
                  </blockquote>
                </AnimatedGardenCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Bold Closing Suspense CTA */}
      <section className="py-24 lg:py-28 bg-[#173B2C] text-white border-t border-[#529B6B]/40">
        <RevealBlock className="max-w-[920px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <p className="eyebrow-label text-[#93D3A3]">One Question Left</p>
          <h2 className="font-display-sora font-extrabold type-h2 text-[#FFF6EC]">
            Still Wondering What It Feels Like? Come Find Out.
          </h2>
          <p className="font-scripture text-2xl sm:text-3xl text-[#F9C68D] max-w-2xl mx-auto">
            &ldquo;A place to find God, find community, and grow together.&rdquo;
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href={settings.communityJoinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[52px] px-8 py-4 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm sm:text-base font-bold shadow-md transition-colors"
            >
              <span>Join the WhatsApp Community</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </motion.a>
            <Link
              to="/partner"
              className="inline-flex items-center gap-2 min-h-[52px] px-6 py-4 rounded-xl border-2 border-[#93D3A3]/70 text-[#FFF6EC] hover:bg-[#245C42] text-sm font-bold transition-colors"
            >
              <span>Partner With Us</span>
            </Link>
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 px-5 py-4 text-[#F9C68D] hover:text-white underline underline-offset-4 text-sm font-semibold"
            >
              <span>Stories &amp; Substack</span>
            </Link>
          </div>
        </RevealBlock>
      </section>
    </div>
  );
}
