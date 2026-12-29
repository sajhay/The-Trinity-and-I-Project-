import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ValueSeedIcon } from '../components/icons/ValueSeedIcons';
import {
  NobodyGrowsAloneIllustration,
  SeekAndSaveIllustration,
  TropicalCornerFoliage,
} from '../components/IllustrativeArt';
import {
  AnimatedGardenCard,
  BotanicalLeafDivider,
  DistantDeerMotif,
  FloatingGardenParticles,
  GardenRabbitMotif,
  RevealBlock,
} from '../components/motion/GardenMotion';
import { useSiteData } from '../context/SiteDataContext';
import { COMMUNITY_TRIBUTES, TWELVE_CORE_VALUES } from '../data/defaultContent';

export function AboutPage() {
  const { settings } = useSiteData();
  const tributes = COMMUNITY_TRIBUTES.filter(
    (t) => t.id === 'tribute-michael-jubilee' || t.id === 'tribute-onyedikachi-faithful'
  );

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      {/* Section 1: Opening Editorial Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-20 lg:py-28 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={10} />
        <TropicalCornerFoliage side="right" className="w-72 h-72 absolute bottom-0 right-0 pointer-events-none" />
        <DistantDeerMotif className="w-40 h-32 absolute bottom-2 right-52 hidden md:block pointer-events-none" />
        <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-8">
          <p className="eyebrow-label text-[#93D3A3] mb-3">
            About Trinity and I · Founded {settings.foundedDate}
          </p>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC] max-w-3xl mb-6">
            The Garden of His Presence.
          </h1>
          <p className="font-scripture text-2xl sm:text-3xl text-[#F9C68D] max-w-2xl leading-snug mb-6">
            &ldquo;{settings.heroIntro}&rdquo;
          </p>
          <p className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed max-w-2xl">
            {settings.whoWeAreBody}
          </p>
        </div>
      </section>

      {/* Section 2: Meaning of "The Garden of His Presence" */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealBlock className="lg:col-span-7 space-y-5">
            <p className="eyebrow-label text-[#93D3A3]">Our Metaphor &amp; Identity</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              Intimacy with the Godhead &amp; the Garden of Eden
            </h2>
            <p className="text-base leading-relaxed text-[#FCE3C6]">
              Our name and tagline are not poetic decoration—they express the exact kind of walk with God we gather to nurture every week.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="rounded-xl bg-[#173B2C] border border-[#529B6B]/45 p-5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#93D3A3]">
                  Trinity (God) and I
                </p>
                <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                  Intimacy with the Godhead
                </h3>
                <p className="text-sm leading-relaxed text-[#D7EAD9]">
                  &ldquo;Trinity&rdquo; is God—Father, Son, and Holy Spirit—and &ldquo;I&rdquo; is the believer drawn into personal, living communion with the Godhead (2 Corinthians 13:14; 1 John 1:3), walked out in community so nobody grows alone.
                </p>
              </div>
              <div className="rounded-xl bg-[#6B2209] border border-[#F07824]/40 p-5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F9C68D]">
                  The Garden of His Presence
                </p>
                <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                  The Intimacy of Eden
                </h3>
                <p className="text-sm leading-relaxed text-[#FCE3C6]">
                  A call back to the Garden of Eden (Genesis 2:8; 3:8)—unhurried, unashamed closeness where humanity walked openly with God in the cool of the day, rooted in Scripture, honesty, and prayer.
                </p>
              </div>
            </div>
            <p className="text-base leading-relaxed text-[#FCE3C6]">
              At the heart of our culture sits radical honesty: nobody has to pretend to have every verse or life question solved. Even those stewarding sessions come to the Bible as learners alongside everyone else.
            </p>
          </RevealBlock>

          <RevealBlock delayMs={100} className="lg:col-span-5">
            <div className="relative rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-8 space-y-4 overflow-hidden">
              <GardenRabbitMotif className="w-24 h-20 absolute bottom-1 right-2 opacity-85 pointer-events-none" />
              <Sparkles className="w-6 h-6 text-[#F5A33B]" aria-hidden="true" />
              <p className="eyebrow-label text-[#93D3A3]">Origin Story</p>
              <div className="relative z-10 space-y-3">
                {settings.originStory.split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm sm:text-base leading-relaxed text-[#D7EAD9]">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Section 3: Mission, Vision (Aspiration), and Two Core Pillars */}
      <section className="py-20 bg-[#4A1605] border-y border-[#529B6B]/30">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-[#6B2209] border border-[#F07824]/35 p-8">
              <p className="eyebrow-label text-[#F9C68D] mb-2">Mission Statement</p>
              <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC] mb-3">
                What We Are Committed to Do
              </h3>
              <p className="text-base leading-relaxed text-[#FCE3C6]">
                {settings.missionStatement}
              </p>
            </div>
            <div className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-8">
              <p className="eyebrow-label text-[#93D3A3] mb-2">
                Vision Statement (Prayerful Aspiration)
              </p>
              <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC] mb-3">
                What We Pray God Builds
              </h3>
              <p className="text-base leading-relaxed text-[#D7EAD9]">
                {settings.visionStatement}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-[#6B2209] border border-[#F07824]/35 p-8 space-y-4">
              <p className="font-display-sora font-extrabold text-2xl text-[#F5A33B]">
                Pillar 1 · SEEK &amp; SAVE
              </p>
              <p className="font-scripture text-xl text-[#FFF6EC]">
                &ldquo;For the Son of man is come to seek and to save that which was lost.&rdquo; — Luke 19:10 (KJV)
              </p>
              <SeekAndSaveIllustration className="w-full h-32" />
            </div>

            <div className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-8 space-y-4">
              <p className="font-display-sora font-extrabold text-2xl text-[#93D3A3]">
                Pillar 2 · Nobody Has to Grow Alone
              </p>
              <p className="font-scripture text-xl text-[#FFF6EC]">
                &ldquo;Iron sharpeneth iron; so a man sharpeneth the countenance of his friend.&rdquo; — Proverbs 27:17 (KJV)
              </p>
              <NobodyGrowsAloneIllustration className="w-full h-32" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Twelve Illustrated Core Values */}
      <section className="py-20 lg:py-28 bg-[#5E1D07]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock className="max-w-2xl mb-14">
            <p className="eyebrow-label text-[#93D3A3] mb-3">How We Walk Together</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC] mb-3">
              Twelve Core Values Shaping Our Fellowship
            </h2>
            <p className="text-base text-[#FCE3C6]">
              Every gathering, conversation, and outreach is anchored in these twelve shared commitments.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TWELVE_CORE_VALUES.map((val, idx) => (
              <AnimatedGardenCard
                key={val.id}
                delayMs={(idx % 3) * 60}
                className={`rounded-2xl p-6 flex flex-col justify-between gap-4 border transition-colors ${
                  idx % 2 === 1
                    ? 'bg-[#173B2C] border-[#529B6B]/45 hover:bg-[#1D4936]'
                    : 'bg-[#6B2209] border-[#F07824]/30 hover:bg-[#7A280A]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <ValueSeedIcon index={idx} className="w-11 h-11 shrink-0" />
                  <span className="font-display-sora font-bold text-xs text-[#F9C68D] tabular-nums">
                    {String(val.number).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC] mb-1.5">
                    {val.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${
                    idx % 2 === 1 ? 'text-[#D7EAD9]' : 'text-[#FCE3C6]'
                  }`}>
                    {val.reflection}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#93D3A3] pt-2 border-t border-[#529B6B]/25">
                  {val.scriptureRef}
                </p>
              </AnimatedGardenCard>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <BotanicalLeafDivider />
      </div>

      {/* Section 5: Community Voices & Honoured Leadership Tributes */}
      <section className="py-20 bg-[#4A1605]">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <RevealBlock className="max-w-2xl mb-12">
            <p className="eyebrow-label text-[#93D3A3] mb-3">
              Servant Leadership &amp; Appreciation
            </p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC] mb-3">
              Voices &amp; Mentors Honoured Across Our Journey
            </h2>
            <p className="text-sm sm:text-base text-[#FCE3C6]">
              {settings.founderBio}
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tributes.map((t) => (
              <figure
                key={t.id}
                className="rounded-2xl overflow-hidden bg-[#173B2C] border border-[#529B6B]/45 shadow-md"
              >
                <div className="aspect-[4/3] bg-[#122D21] overflow-hidden">
                  <img
                    src={t.imageUrl}
                    alt={t.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-[#122D21]"
                  />
                </div>
                <figcaption className="p-6 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#93D3A3]">
                    {t.roleLabel} · {t.dateLabel}
                  </p>
                  <h3 className="font-display-sora font-bold text-xl text-[#FFF6EC]">
                    {t.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D7EAD9]">{t.summary}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Warm Invitation CTA */}
      <section className="relative py-20 bg-[#173B2C] border-t border-[#529B6B]/35 overflow-hidden">
        <TropicalCornerFoliage side="left" className="w-52 h-52 absolute bottom-0 left-0 opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-[900px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
            Come Walk With Us This Week
          </h2>
          <p className="text-base text-[#D7EAD9] max-w-xl mx-auto">
            Join our Wednesday Bible Study or Saturday Prayer Experience at {settings.wednesdayTime} ({settings.meetingTimezone}).
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={settings.communityJoinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-semibold transition-colors"
            >
              <span>Join on WhatsApp</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              to="/community"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#93D3A3]/55 hover:bg-[#245C42] text-[#FFF6EC] text-sm font-semibold transition-colors"
            >
              <span>Explore Our Community</span>
              <ArrowRight className="w-4 h-4 text-[#93D3A3]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
