import { ArrowRight, Calendar, HeartHandshake, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import {
  AnimatedGardenCard,
  DistantDeerMotif,
  FloatingGardenParticles,
  RevealBlock,
} from '../components/motion/GardenMotion';
import { useSiteData } from '../context/SiteDataContext';
import { LOVE_BEYOND_BARS_MEDIA } from '../data/defaultContent';

export function ProjectsPage() {
  const { projects } = useSiteData();
  const primaryHeroPhoto = LOVE_BEYOND_BARS_MEDIA[0];
  const fastPoster = LOVE_BEYOND_BARS_MEDIA[1];
  const sentOnesPoster = LOVE_BEYOND_BARS_MEDIA[2];

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-20 lg:py-24 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={10} />
        <TropicalCornerFoliage side="right" className="w-60 h-60 absolute bottom-0 right-0 pointer-events-none" />
        <DistantDeerMotif className="w-36 h-28 absolute bottom-2 right-44 hidden md:block pointer-events-none" />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="eyebrow-label text-[#93D3A3]">
            Our Projects · Faith Expressed in Love
          </p>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC] max-w-3xl">
            Where Scripture Walks Into Real Communities.
          </h1>
          <p className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed max-w-2xl">
            Every outreach begins in prayer, fasting, and generous community planning—designed to honour human dignity and reflect the practical love of Jesus Christ.
          </p>
        </div>
      </section>

      {/* Flagship Project: Love Beyond Bars */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8 space-y-12">
          {projects.map((project) => (
            <RevealBlock
              key={project.id}
              className="rounded-3xl bg-[#173B2C] border border-[#529B6B]/45 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-md"
            >
              <div className="lg:col-span-6 bg-[#122D21] min-h-[320px]">
                <img
                  src={primaryHeroPhoto.imageUrl}
                  alt={primaryHeroPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                    {project.category} · {project.status}
                  </p>
                  <h2 className="font-display-sora font-bold text-3xl text-[#FFF6EC]">
                    {project.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#D7EAD9]">
                    {project.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#FFF6EC]">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#F5A33B] shrink-0" aria-hidden="true" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#93D3A3] shrink-0" aria-hidden="true" />
                      <span>{project.peopleReached || '26 children · 12 volunteers'}</span>
                    </div>
                    <div className="flex items-center gap-2 sm:col-span-2">
                      <Calendar className="w-4 h-4 text-[#F5A33B] shrink-0" aria-hidden="true" />
                      <span>{project.dateLabel}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#529B6B]/30">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Explore Case Study &amp; Photos</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/impact"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#529B6B]/55 bg-[#122D21] hover:bg-[#245C42] text-[#FFF6EC] text-sm font-semibold transition-colors"
                  >
                    <span>Financial Report</span>
                  </Link>
                </div>
              </div>
            </RevealBlock>
          ))}

          {/* Preparation & Prayer Artwork Preview Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedGardenCard className="rounded-2xl bg-[#6B2209] border border-[#F07824]/35 p-6 flex flex-col sm:flex-row gap-5 items-center">
              <img
                src={fastPoster.imageUrl}
                alt={fastPoster.alt}
                referrerPolicy="no-referrer"
                className="w-32 h-40 object-cover rounded-xl shrink-0"
              />
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#F9C68D]">Prayer Foundation</p>
                <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                  {fastPoster.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#FCE3C6] leading-relaxed">
                  {fastPoster.caption}
                </p>
              </div>
            </AnimatedGardenCard>

            <AnimatedGardenCard delayMs={90} className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-6 flex flex-col sm:flex-row gap-5 items-center">
              <img
                src={sentOnesPoster.imageUrl}
                alt={sentOnesPoster.alt}
                referrerPolicy="no-referrer"
                className="w-32 h-40 object-cover rounded-xl shrink-0"
              />
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#93D3A3]">October Outreach Theme</p>
                <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                  {sentOnesPoster.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#D7EAD9] leading-relaxed">
                  {sentOnesPoster.caption}
                </p>
              </div>
            </AnimatedGardenCard>
          </div>

          {/* Partner CTA Banner */}
          <div className="rounded-2xl bg-[#122D21] border border-[#529B6B]/45 text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                <HeartHandshake className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                <span>2027 Physical Outreaches</span>
              </div>
              <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
                Help Carry This Compassion Further
              </h3>
              <p className="text-sm text-[#D7EAD9]">
                Additional physical outreaches and empowerment efforts are being planned for 2027. Join as a prayer partner, volunteer, or project sponsor.
              </p>
            </div>
            <Link
              to="/partner"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-semibold shrink-0 transition-colors"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
