import gardenHeroPanorama from '../assets/images/garden_hero_panorama_1797557990692.jpg';
import gardenCanopyArch from '../assets/images/garden_canopy_arch_1797557989332.jpg';
import gardenSideFoliage from '../assets/images/garden_side_foliage_1797557990128.jpg';
import gardenMeadowFloor from '../assets/images/garden_meadow_floor_1797557991306.jpg';

/**
 * Full-bleed realistic painterly Eden garden panorama for the HomePage hero,
 * featuring lush tropical canopy, deer, rabbits, wildflowers, and sunlit beams.
 */
export function GardenHeroPanoramaLayer() {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#3E1304] pointer-events-none"
      aria-hidden="true"
    >
      <img
        src={gardenHeroPanorama}
        alt=""
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-[68%_center] sm:object-center animate-garden-panorama opacity-95"
      />

      {/* Top overarching tropical hibiscus & palm canopy softening the sky */}
      <img
        src={gardenCanopyArch}
        alt=""
        referrerPolicy="no-referrer"
        className="hidden md:block absolute -top-6 inset-x-0 w-full h-56 lg:h-72 object-cover object-top opacity-60 animate-garden-canopy"
        style={{
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* Directional contrast scrim: crisp text readability on the left while letting wildlife & sunbeams glow on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#3D1204]/90 via-[#4D1806]/65 to-[#173B2C]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#491605] via-transparent to-[#2D0D03]/45" />
    </div>
  );
}

/**
 * Sticky full-viewport botanical border that stays locked to 100vh as visitors scroll,
 * enveloping both sides of the entire first page in realistic ferns, banana leaves,
 * trailing vines, and glowing burnt-orange wildflowers without stretching.
 */
export function EnvelopingGardenSideFoliage() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      aria-hidden="true"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Left lush botanical fern & wildflower framing */}
        <div
          className="hidden md:block absolute inset-y-0 left-0 w-40 lg:w-56 xl:w-72 opacity-80"
          style={{
            maskImage:
              'linear-gradient(to right, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0) 100%)',
          }}
        >
          <img
            src={gardenSideFoliage}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-left scale-105 animate-leaf-sway"
          />
        </div>

        {/* Right mirrored botanical fern & wildflower framing */}
        <div
          className="hidden md:block absolute inset-y-0 right-0 w-40 lg:w-56 xl:w-72 opacity-80"
          style={{
            maskImage:
              'linear-gradient(to left, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(to left, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0) 100%)',
          }}
        >
          <img
            src={gardenSideFoliage}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-left -scale-x-105 scale-y-105 animate-leaf-sway-alt"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Ambient overarching botanical canopy or meadow vista visible behind HomePage sections.
 */
export function SectionGardenCanopyBackdrop({
  variant = 'canopy',
  opacityClass = 'opacity-30',
}: {
  variant?: 'canopy' | 'meadow';
  opacityClass?: string;
}) {
  const src = variant === 'meadow' ? gardenMeadowFloor : gardenCanopyArch;
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover scale-[1.07] ${opacityClass}`}
        style={{
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 22%, rgba(0,0,0,0.92) 78%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 22%, rgba(0,0,0,0.92) 78%, rgba(0,0,0,0) 100%)',
        }}
      />
    </div>
  );
}

/**
 * Sunlit Eden meadow clearing & gentle deer/rabbits floor backdrop closing the HomePage.
 */
export function GardenMeadowClosingLayer() {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#122D21] pointer-events-none"
      aria-hidden="true"
    >
      <img
        src={gardenMeadowFloor}
        alt=""
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-center scale-[1.07] opacity-72 animate-garden-panorama"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#4B1705]/90 via-[#173B2C]/62 to-[#122D21]/95" />
    </div>
  );
}
