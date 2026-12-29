import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { motion } from 'motion/react';
import { CheckCircle2, ExternalLink, HeartHandshake, Lock, Mail, Maximize2, Users } from 'lucide-react';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import {
  AnimatedGardenCard,
  AnimatedLightbox,
  DistantDeerMotif,
  FloatingGardenParticles,
  RevealBlock,
} from '../components/motion/GardenMotion';
import { useSiteData } from '../context/SiteDataContext';
import { COMMUNITY_CULTURE_FLYERS } from '../data/defaultContent';
import { db } from '../lib/firebase';
import type { PartnershipCategory } from '../types/cms';

const SEVEN_PARTNERSHIP_PATHWAYS: {
  title: PartnershipCategory;
  description: string;
}[] = [
  {
    title: 'Financial support',
    description:
      'Contributing resources toward active ministry initiatives, outreach logistics, and community care.',
  },
  {
    title: 'Material donations',
    description:
      'Providing food, clothing, hygiene essentials, Bibles, stationery, or practical project supplies.',
  },
  {
    title: 'Volunteering',
    description:
      'Giving your time, hospitality, teaching, media craft, or hands-on presence during outreaches and hangouts.',
  },
  {
    title: 'Prayer support',
    description:
      'Standing with Trinity and I regularly in intercession for seekers, members, and physical outreaches.',
  },
  {
    title: 'Event sponsorship',
    description:
      'Underwriting community hangouts, fellowship milestones, or upcoming 2027 Symposium / Conference gatherings.',
  },
  {
    title: 'Project partnerships',
    description:
      'Co-hosting focused ministry projects such as Love Beyond Bars or regional 52 Projects expressions.',
  },
  {
    title: 'Organisational partnerships',
    description:
      'Faith-aligned ministries, fellowship groups, and community organisations collaborating cleanly with shared accountability.',
  },
];

const FORM_INPUT =
  'w-full px-4 py-3 rounded-xl border border-[#F07824]/35 bg-[#431304] text-sm text-[#FFF6EC] placeholder:text-[#F3CFA9]/55 focus:border-[#529B6B] outline-none';

export function PartnerPage() {
  const { settings } = useSiteData();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<PartnershipCategory>('Financial support');
  const [projectOfInterest, setProjectOfInterest] = useState('Love Beyond Bars & 2027 Outreaches');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState(''); // Honeypot

  const volunteerFlyer = COMMUNITY_CULTURE_FLYERS.find((f) => f.id === 'call-for-volunteers');
  const [showVolunteerLightbox, setShowVolunteerLightbox] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (websiteTrap.trim()) return; // Silent honeypot drop

    setErrorMsg('');
    if (fullName.trim().length < 2 || !email.includes('@') || !phone.trim() || !location.trim()) {
      setErrorMsg('Please complete your name, valid email address, phone number, and city/country.');
      return;
    }
    if (!consent) {
      setErrorMsg('Please confirm permission for Trinity and I to contact you regarding partnership.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'partnershipApplications'), {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        organisation: organisation.trim(),
        location: location.trim(),
        category,
        projectOfInterest: projectOfInterest.trim(),
        supportType: category,
        message: message.trim() || 'Interested in partnering with Trinity and I.',
        consent: true,
        status: 'New',
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setOrganisation('');
      setLocation('');
      setMessage('');
      setConsent(false);
    } catch {
      setErrorMsg(
        `Could not submit form automatically. Please reach us directly at ${settings.contactEmail}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-20 lg:py-24 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={10} />
        <TropicalCornerFoliage side="right" className="w-60 h-60 absolute bottom-0 right-0 pointer-events-none" />
        <DistantDeerMotif className="w-36 h-28 absolute bottom-2 right-44 hidden md:block pointer-events-none" />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
            <HeartHandshake className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
            <span>Partner With Us</span>
          </div>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC] max-w-3xl">
            Help Us Grow What God Has Planted.
          </h1>
          <p className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed max-w-2xl">
            Everything we do—from Wednesday Bible Studies and Saturday Prayer Experiences to reaching children at Young People&apos;s Home in Katako, Jos—happens because believers pray, volunteer, give, and build together with integrity.
          </p>
        </div>
      </section>

      {/* Seven Ways to Partner */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <RevealBlock className="max-w-2xl mb-12">
            <p className="eyebrow-label text-[#93D3A3] mb-2">Seven Pathways</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              Ways You Can Walk Alongside Trinity and I
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {SEVEN_PARTNERSHIP_PATHWAYS.map((item, idx) => (
              <AnimatedGardenCard key={item.title} delayMs={(idx % 3) * 65}>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCategory(item.title)}
                  className={`w-full h-full rounded-2xl p-6 text-left border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                    category === item.title
                      ? 'bg-[#173B2C] border-[#93D3A3] shadow-md'
                      : 'bg-[#6B2209] border-[#F07824]/30 hover:bg-[#173B2C]/75 hover:border-[#529B6B]/45'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold text-[#93D3A3]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#FCE3C6] leading-relaxed mt-1.5">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#F9C68D]">
                    {category === item.title ? 'Selected in form below' : 'Select this pathway →'}
                  </span>
                </motion.button>
              </AnimatedGardenCard>
            ))}
          </div>

          {/* Enquiry Form + Privacy Note */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 rounded-2xl bg-[#6B2209] border border-[#F07824]/35 p-7 sm:p-9 shadow-md">
              <h2 className="font-display-sora font-bold text-2xl text-[#FFF6EC] mb-2">
                Partnership Enquiry Form
              </h2>
              <p className="text-sm text-[#FCE3C6] mb-6">
                Share how you would like to partner, and leadership will follow up thoughtfully.
              </p>

              {submitted ? (
                <div className="rounded-xl bg-[#173B2C] border border-[#529B6B]/45 p-6 flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#93D3A3] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                      Thank you for your heart to partner!
                    </h3>
                    <p className="text-sm text-[#D7EAD9] mt-1">
                      Your partnership enquiry has been received safely. Our team will reach out via email or phone shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteTrap}
                    onChange={(e) => setWebsiteTrap(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="p-name" className="block text-xs font-semibold mb-1.5 text-[#FFF6EC]">
                        Full Name *
                      </label>
                      <input
                        id="p-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={FORM_INPUT}
                      />
                    </div>
                    <div>
                      <label htmlFor="p-email" className="block text-xs font-semibold mb-1.5 text-[#FFF6EC]">
                        Email Address *
                      </label>
                      <input
                        id="p-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={FORM_INPUT}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="p-phone" className="block text-xs font-semibold mb-1.5 text-[#FFF6EC]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="p-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={FORM_INPUT}
                      />
                    </div>
                    <div>
                      <label htmlFor="p-loc" className="block text-xs font-semibold mb-1.5 text-[#FFF6EC]">
                        City / Country *
                      </label>
                      <input
                        id="p-loc"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className={FORM_INPUT}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="p-cat" className="block text-xs font-semibold mb-1.5 text-[#FFF6EC]">
                        Partnership Pathway *
                      </label>
                      <select
                        id="p-cat"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as PartnershipCategory)}
                        className={FORM_INPUT}
                      >
                        {SEVEN_PARTNERSHIP_PATHWAYS.map((p) => (
                          <option key={p.title} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="p-org" className="block text-xs font-semibold mb-1.5 text-[#FFF6EC]">
                        Organisation (Optional)
                      </label>
                      <input
                        id="p-org"
                        type="text"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        className={FORM_INPUT}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="p-proj" className="block text-xs font-semibold mb-1.5 text-[#FFF6EC]">
                      Project / Area of Interest
                    </label>
                    <input
                      id="p-proj"
                      type="text"
                      value={projectOfInterest}
                      onChange={(e) => setProjectOfInterest(e.target.value)}
                      className={FORM_INPUT}
                    />
                  </div>

                  <div>
                    <label htmlFor="p-msg" className="block text-xs font-semibold mb-1.5 text-[#FFF6EC]">
                      How Would You Like to Help?
                    </label>
                    <textarea
                      id="p-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your thoughts, questions, or ideas..."
                      className={FORM_INPUT}
                    />
                  </div>

                  <label className="flex items-start gap-3 text-xs text-[#FCE3C6] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 accent-[#529B6B]"
                    />
                    <span>
                      I consent to Trinity and I reviewing and replying to my partnership enquiry via the contact details provided.
                    </span>
                  </label>

                  {errorMsg && <p className="text-xs font-semibold text-[#F9C68D]">{errorMsg}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full px-6 py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {submitting ? 'Sending Partnership Enquiry...' : 'Submit Partnership Enquiry'}
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              {volunteerFlyer && (
                <div className="rounded-2xl bg-[#6B2209] border border-[#F07824]/40 overflow-hidden shadow-md">
                  <button
                    type="button"
                    onClick={() => setShowVolunteerLightbox(true)}
                    className="relative aspect-[4/5] max-h-[340px] w-full overflow-hidden bg-[#431304] group cursor-pointer block"
                    aria-label="Enlarge Call for Volunteers flyer"
                  >
                    <img
                      src={volunteerFlyer.imageUrl}
                      alt={volunteerFlyer.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#173B2C]/90 text-white border border-[#529B6B]/45">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                      <Users className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                      <span>Active Ministry Teams</span>
                    </div>
                    <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                      {volunteerFlyer.title}
                    </h3>
                    <p className="text-xs text-[#FCE3C6] leading-relaxed">
                      {volunteerFlyer.subtitle}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-[#D7EAD9] pt-1">
                      {volunteerFlyer.highlights.map((team) => (
                        <li key={team} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#93D3A3] shrink-0" />
                          <span>{team}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => {
                        setCategory('Volunteering');
                        setProjectOfInterest('Volunteer Ministry Team Application');
                      }}
                      className="w-full mt-2 px-4 py-2.5 rounded-xl bg-[#173B2C] border border-[#529B6B]/55 hover:bg-[#1F543D] text-[#FFF6EC] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Select Volunteering in Form
                    </button>
                  </div>
                </div>
              )}

              <div className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-7 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                  <Lock className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                  <span>Verified Stewardship Channels Only</span>
                </div>
                <h3 className="font-display-sora font-bold text-xl text-[#FFF6EC]">
                  No Public Bank Account Numbers
                </h3>
                <p className="text-sm text-[#D7EAD9] leading-relaxed">
                  For stewardship security, receiving details are never displayed publicly on this website. When your financial or material partnership enquiry is reviewed, official instructions are shared directly through verified Trinity and I channels.
                </p>
              </div>

              <div className="rounded-2xl bg-[#4A1605] border border-[#F07824]/30 p-7 space-y-4">
                <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                  Prefer Direct Contact?
                </h3>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-center gap-2 text-sm font-semibold text-[#F9C68D] hover:text-white"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{settings.contactEmail}</span>
                </a>
                <a
                  href={settings.communityJoinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#173B2C] border border-[#529B6B]/50 hover:bg-[#245C42] text-white text-xs font-semibold transition-colors"
                >
                  <span>Connect in WhatsApp Community</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatedLightbox
        open={Boolean(showVolunteerLightbox && volunteerFlyer)}
        onClose={() => setShowVolunteerLightbox(false)}
        label={volunteerFlyer?.title ?? 'Call for Volunteers'}
        maxWidthClass="max-w-xl"
      >
        {volunteerFlyer && (
          <>
            <img
              src={volunteerFlyer.imageUrl}
              alt={volunteerFlyer.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-[#21170F]"
            />
            <div className="p-5">
              <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                {volunteerFlyer.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#FCE3C6] mt-1">{volunteerFlyer.subtitle}</p>
            </div>
          </>
        )}
      </AnimatedLightbox>
    </div>
  );
}
