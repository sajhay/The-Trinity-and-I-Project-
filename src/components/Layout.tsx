import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Mail, Menu, Phone, X } from 'lucide-react';
import { OFFICIAL_LOGO_PATH } from '../data/defaultContent';
import { useSiteData } from '../context/SiteDataContext';
import { GardenButterflyPointer, ScrollGrowthLine } from './motion/GardenMotion';

// Clean single-line 5-item primary top nav following Top Bar Contract
const PRIMARY_NAV = [
  { to: '/about', label: 'About' },
  { to: '/community', label: 'Community' },
  { to: '/bible-study', label: 'Bible Study' },
  { to: '/projects', label: 'Projects' },
  { to: '/impact', label: 'Impact' },
];

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [scrolledPastTop, setScrolledPastTop] = useState(false);
  const { settings } = useSiteData();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledPastTop(y > 32);
      if (y > 150 && y > lastY + 8) {
        setHiddenOnScroll(true);
      } else if (y < lastY - 6 || y < 80) {
        setHiddenOnScroll(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHomeHeroAtTop = location.pathname === '/' && !scrolledPastTop;
  const telDigits = settings.whatsappHandle.replace(/\s+/g, '');
  const intlPhone = telDigits.startsWith('0')
    ? `+234${telDigits.slice(1)}`
    : telDigits.startsWith('+')
    ? telDigits
    : `+${telDigits}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#5E1D07] text-[#FFF6EC]">
      <GardenButterflyPointer />
      <ScrollGrowthLine />

      {/* Top Navigation: Strict 3-zone header (Logo — 5 Nav Links — Primary CTA) */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          hiddenOnScroll && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
        } ${
          isHomeHeroAtTop
            ? 'bg-[#461505]/85 backdrop-blur-md border-b border-[#529B6B]/30'
            : 'bg-[#461505]/95 backdrop-blur-md border-b border-[#529B6B]/35 shadow-md'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Uploaded Official Logo */}
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="shrink-0">
            <Link
              to="/"
              className="inline-flex items-center bg-[#21170F] px-2.5 py-1 rounded-lg shrink-0 border border-[#F07824]/30 hover:border-[#93D3A3]/60 transition-colors"
              aria-label="Trinity and I Home"
            >
              <img
                src={OFFICIAL_LOGO_PATH}
                alt="Trinity and I Bible Study Club"
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </Link>
          </motion.div>

          {/* Zone 2: Primary Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#93D3A3]'
                      : 'text-[#FFF6EC]/85 hover:text-[#F9C68D]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="primary-nav-underline"
                        className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#529B6B]"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="hidden sm:block">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1F543D] hover:bg-[#2B6E4B] border border-[#529B6B]/45 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-xs"
              >
                Join Trinity and I
              </Link>
            </motion.div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#529B6B]/40 text-[#FFF6EC] hover:bg-[#173B2C] transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Dark Orange & Lush Green Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#4A1705] pt-24 pb-10 px-6 overflow-y-auto md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="max-w-md mx-auto flex flex-col gap-1.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/community', label: 'Our Community' },
                { to: '/bible-study', label: 'Bible Study & 161-Day Journey' },
                { to: '/projects', label: 'Our Projects (Love Beyond Bars)' },
                { to: '/impact', label: 'Impact & Accountability' },
                { to: '/2027', label: '2027 Plans & Events' },
                { to: '/partner', label: 'Partner With Us' },
                { to: '/stories', label: 'Stories & Resources' },
                { to: '/contact', label: 'Contact & Join' },
              ].map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.22 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block font-display-sora text-lg font-semibold py-3 border-b border-[#529B6B]/25 transition-colors ${
                        isActive ? 'text-[#93D3A3]' : 'text-[#FFF6EC] hover:text-[#F9C68D]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}

              <div className="pt-6 space-y-3">
                <a
                  href={settings.communityJoinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-lg bg-[#1F543D] hover:bg-[#2B6E4B] text-white text-sm font-semibold"
                >
                  <span>Join on WhatsApp</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <p className="text-center text-xs text-[#F3CFA9]">
                  Wednesdays &amp; Saturdays · {settings.wednesdayTime} {settings.meetingTimezone}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content with smooth route entrance transition */}
      <main className="flex-1 pt-16 lg:pt-20">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Complete 4-Column Footer */}
      <footer className="relative z-30 bg-[#122D21] text-[#FFF6EC]/85 border-t-4 border-[#F07824]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#529B6B]/25">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-block bg-[#21170F] px-3 py-1.5 rounded-lg">
                <img
                  src={OFFICIAL_LOGO_PATH}
                  alt="Trinity and I Bible Study Club"
                  className="h-12 w-auto object-contain"
                />
              </Link>
              <p className="font-scripture text-xl text-[#F9C68D]">
                {settings.tagline}
              </p>
              <p className="text-sm leading-relaxed text-[#FFF6EC]/80 max-w-sm">
                {settings.heroSubheadline} Founded {settings.foundedDate}.
              </p>
              <div className="pt-1">
                <a
                  href={settings.communityJoinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F07824] hover:bg-[#B94F1D] text-white text-xs font-semibold transition-colors"
                >
                  <span>Join Our WhatsApp Community</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Explore Column */}
            <div className="lg:col-span-3 space-y-3.5">
              <h2 className="eyebrow-label text-[#93D3A3]">Explore</h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="hover:text-[#F9C68D] transition-colors">
                    About Trinity and I
                  </Link>
                </li>
                <li>
                  <Link to="/community" className="hover:text-[#F9C68D] transition-colors">
                    Our Community
                  </Link>
                </li>
                <li>
                  <Link to="/bible-study" className="hover:text-[#F9C68D] transition-colors">
                    Bible Study &amp; 161-Day Journey
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-[#F9C68D] transition-colors">
                    Projects (Love Beyond Bars)
                  </Link>
                </li>
                <li>
                  <Link to="/impact" className="hover:text-[#F9C68D] transition-colors">
                    Impact &amp; Accountability
                  </Link>
                </li>
              </ul>
            </div>

            {/* Engage Column */}
            <div className="lg:col-span-2 space-y-3.5">
              <h2 className="eyebrow-label text-[#93D3A3]">Engage</h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/2027" className="hover:text-[#F9C68D] transition-colors">
                    2027 Plans &amp; Events
                  </Link>
                </li>
                <li>
                  <Link to="/partner" className="hover:text-[#F9C68D] transition-colors">
                    Partner With Us
                  </Link>
                </li>
                <li>
                  <Link to="/stories" className="hover:text-[#F9C68D] transition-colors">
                    Stories &amp; Resources
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#F9C68D] transition-colors">
                    Contact &amp; Join
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="text-white/65 hover:text-white transition-colors">
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Gatherings & Direct Contact */}
            <div className="lg:col-span-3 space-y-3.5">
              <h2 className="eyebrow-label text-[#93D3A3]">Gatherings &amp; Contact</h2>
              <div className="text-sm space-y-2 text-[#FFF6EC]/85">
                <p>
                  <strong className="text-white">Bible Study:</strong> Wednesdays, {settings.wednesdayTime} ({settings.meetingTimezone})
                </p>
                <p>
                  <strong className="text-white">Prayer:</strong> Saturdays, {settings.saturdayTime} ({settings.meetingTimezone})
                </p>
                <p className="text-xs text-[#F9C68D]">
                  Joining details are shared in the WhatsApp community
                </p>
              </div>
              <div className="pt-2 space-y-1.5 text-sm">
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-center gap-2 hover:text-[#F9C68D] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#F5A33B] shrink-0" aria-hidden="true" />
                  <span>{settings.contactEmail}</span>
                </a>
                <a
                  href={`tel:${intlPhone}`}
                  className="flex items-center gap-2 hover:text-[#F9C68D] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F5A33B] shrink-0" aria-hidden="true" />
                  <span>{settings.whatsappHandle}</span>
                </a>
              </div>
              <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#93D3A3] underline underline-offset-4"
                >
                  Instagram
                </a>
                <a
                  href={settings.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#93D3A3] underline underline-offset-4"
                >
                  TikTok
                </a>
                <a
                  href={settings.substackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#93D3A3] underline underline-offset-4"
                >
                  Substack
                </a>
                {settings.facebookUrl ? (
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#93D3A3] underline underline-offset-4"
                  >
                    Facebook
                  </a>
                ) : (
                  <span className="text-white/55" title="Facebook link to be confirmed by leadership">
                    Facebook (TBA)
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
            <p>
              &copy; {new Date().getFullYear()} Trinity and I · Global Online Bible Study Community
            </p>
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms &amp; Safeguarding
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
