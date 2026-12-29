import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ExternalLink, Mail, MessageCircle, Phone } from 'lucide-react';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import { NextMeetingBannerWidget } from '../components/ScheduleWidgets';
import {
  AnimatedGardenCard,
  DistantDeerMotif,
  FloatingGardenParticles,
} from '../components/motion/GardenMotion';
import { useSiteData } from '../context/SiteDataContext';
import { COMMUNITY_CULTURE_FLYERS } from '../data/defaultContent';
import { db } from '../lib/firebase';
import type { InquiryType } from '../types/cms';

const FIELD_INPUT =
  'w-full px-4 py-2.5 rounded-xl border border-[#F07824]/35 bg-[#431304] text-sm text-[#FFF6EC] placeholder:text-[#F3CFA9]/55 outline-none focus:border-[#529B6B]';

export function ContactJoinPage() {
  const { settings } = useSiteData();
  const [activeForm, setActiveForm] = useState<'join' | 'contact'>('join');
  const welcomeFlyer = COMMUNITY_CULTURE_FLYERS.find((f) => f.id === 'welcome-tai');

  // Join Interest State
  const [jName, setJName] = useState('');
  const [jEmail, setJEmail] = useState('');
  const [jPhone, setJPhone] = useState('');
  const [jLocation, setJLocation] = useState('');
  const [jHeard, setJHeard] = useState('Friend / Member Invitation');
  const [jHoping, setJHoping] = useState('');
  const [jConsent, setJConsent] = useState(false);
  const [jDone, setJDone] = useState(false);

  // Contact Message State
  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cType, setCType] = useState<InquiryType>('General Enquiry');
  const [cSubject, setCSubject] = useState('');
  const [cMsg, setCMsg] = useState('');
  const [cDone, setCDone] = useState(false);

  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const telClean = settings.whatsappHandle.replace(/\s+/g, '');
  const intlTel = telClean.startsWith('0')
    ? `+234${telClean.slice(1)}`
    : telClean.startsWith('+')
    ? telClean
    : `+${telClean}`;

  const submitJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) return;
    setErrorMsg('');
    if (!jConsent) {
      setErrorMsg('Please tick the permission checkbox so leadership can welcome you.');
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, 'joinInterests'), {
        fullName: jName.trim(),
        email: jEmail.trim(),
        phone: jPhone.trim(),
        location: jLocation.trim() || 'Online Global',
        howHeard: jHeard,
        hopingToFind: jHoping.trim(),
        consent: true,
        status: 'New',
        createdAt: serverTimestamp(),
      });
      setJDone(true);
      setJName('');
      setJEmail('');
      setJPhone('');
      setJLocation('');
      setJHoping('');
      setJConsent(false);
    } catch {
      setErrorMsg(
        `Could not send form automatically. Please join WhatsApp directly or email ${settings.contactEmail}.`
      );
    } finally {
      setLoading(false);
    }
  };

  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) return;
    setErrorMsg('');
    setLoading(true);
    try {
      await addDoc(collection(db, 'contactMessages'), {
        fullName: cName.trim(),
        email: cEmail.trim(),
        inquiryType: cType,
        subject: cSubject.trim(),
        message: cMsg.trim(),
        status: 'Unread',
        createdAt: serverTimestamp(),
      });
      setCDone(true);
      setCName('');
      setCEmail('');
      setCSubject('');
      setCMsg('');
    } catch {
      setErrorMsg(
        `Could not send automatically. Please email ${settings.contactEmail} directly.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      {/* Opening */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-20 lg:py-24 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={10} />
        <TropicalCornerFoliage side="right" className="w-60 h-60 absolute bottom-0 right-0 opacity-75 pointer-events-none" />
        <DistantDeerMotif className="w-36 h-28 absolute bottom-2 right-44 hidden md:block pointer-events-none" />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 space-y-6">
          <p className="eyebrow-label text-[#93D3A3]">Contact &amp; Join</p>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC] max-w-3xl">
            Step Into Trinity and I
          </h1>
          <p className="font-scripture text-2xl sm:text-3xl text-[#F9C68D] max-w-2xl">
            &ldquo;{settings.heroIntro}&rdquo;
          </p>

          {/* Prominent WhatsApp Community Box */}
          <div className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 text-white p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Fastest Way to Join</span>
              </div>
              <h2 className="font-display-sora font-bold text-2xl sm:text-3xl text-[#FFF6EC]">
                Join Our Official WhatsApp Community
              </h2>
              <p className="text-sm text-[#D7EAD9]">
                Weekly Wednesday Bible Study &amp; Saturday Prayer joining links, reading reminders, and community announcements are shared right here.
              </p>
            </div>
            <a
              href={settings.communityJoinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-bold shrink-0 transition-colors"
            >
              <span>Open WhatsApp Invite</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <NextMeetingBannerWidget />
        </div>
      </section>

      {/* Direct Channels + Interactive Forms */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Direct Channels + Official Welcome Flyer */}
          <div className="lg:col-span-5 space-y-6">
            {welcomeFlyer && (
              <AnimatedGardenCard className="rounded-2xl overflow-hidden border border-[#529B6B]/45 bg-[#173B2C] shadow-md group">
                <figure>
                  <div className="overflow-hidden">
                    <img
                      src={welcomeFlyer.imageUrl}
                      alt={welcomeFlyer.alt}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                <figcaption className="p-5 space-y-1 bg-[#122D21]">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                    You Are Always Welcome
                  </p>
                  <p className="font-display-sora font-bold text-base text-[#FFF6EC]">
                    {welcomeFlyer.title}
                  </p>
                  <p className="text-xs text-[#D7EAD9] leading-relaxed">
                    {welcomeFlyer.subtitle}
                  </p>
                </figcaption>
                </figure>
              </AnimatedGardenCard>
            )}

            <div className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-7 space-y-5">
              <h2 className="font-display-sora font-bold text-xl text-[#FFF6EC]">
                Official Contact &amp; Social Handles
              </h2>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#122D21] border border-[#529B6B]/35 hover:border-[#F07824] text-[#FFF6EC] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F5A33B] shrink-0" />
                  <span className="font-medium break-all">{settings.contactEmail}</span>
                </a>
                <a
                  href={`tel:${intlTel}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#122D21] border border-[#529B6B]/35 hover:border-[#F07824] text-[#FFF6EC] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#93D3A3] shrink-0" />
                  <span className="font-medium">{settings.whatsappHandle}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-[#529B6B]/30 space-y-2 text-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                  Social Channels
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#122D21] border border-[#529B6B]/35 hover:border-[#F07824] text-[#FFF6EC] font-medium text-xs flex items-center justify-between"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#F5A33B]" />
                  </a>
                  <a
                    href={settings.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#122D21] border border-[#529B6B]/35 hover:border-[#F07824] text-[#FFF6EC] font-medium text-xs flex items-center justify-between"
                  >
                    <span>TikTok</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#F5A33B]" />
                  </a>
                  <a
                    href={settings.substackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#122D21] border border-[#529B6B]/35 hover:border-[#F07824] text-[#FFF6EC] font-medium text-xs flex items-center justify-between"
                  >
                    <span>Substack</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#F5A33B]" />
                  </a>
                  {settings.facebookUrl ? (
                    <a
                      href={settings.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-[#122D21] border border-[#529B6B]/35 hover:border-[#F07824] text-[#FFF6EC] font-medium text-xs flex items-center justify-between"
                    >
                      <span>Facebook</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#F5A33B]" />
                    </a>
                  ) : (
                    <div className="p-3 rounded-xl bg-[#122D21]/65 border border-[#529B6B]/25 text-xs text-[#D7EAD9]">
                      Facebook (TBA)
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Switcher */}
          <div className="lg:col-span-7 rounded-2xl bg-[#6B2209] border border-[#F07824]/35 p-7 sm:p-9 shadow-md">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#4A1605] border border-[#529B6B]/35 mb-6">
              <button
                type="button"
                onClick={() => {
                  setActiveForm('join');
                  setErrorMsg('');
                }}
                className={`relative px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  activeForm === 'join' ? 'text-white' : 'text-[#FCE3C6] hover:text-white'
                }`}
              >
                {activeForm === 'join' && (
                  <motion.span
                    layoutId="contact-form-tab"
                    className="absolute inset-0 rounded-lg bg-[#245C42]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">Join Fellowship Form</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveForm('contact');
                  setErrorMsg('');
                }}
                className={`relative px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  activeForm === 'contact' ? 'text-white' : 'text-[#FCE3C6] hover:text-white'
                }`}
              >
                {activeForm === 'contact' && (
                  <motion.span
                    layoutId="contact-form-tab"
                    className="absolute inset-0 rounded-lg bg-[#245C42]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">General Message</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeForm}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
            {activeForm === 'join' ? (
              jDone ? (
                <div className="rounded-xl bg-[#173B2C] border border-[#529B6B]/45 p-6 flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#93D3A3] shrink-0" />
                  <div>
                    <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
                      Welcome to Trinity and I!
                    </h3>
                    <p className="text-sm text-[#D7EAD9] mt-1">
                      We received your introduction. Feel free to jump straight into the WhatsApp group above right away too!
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={submitJoin} className="space-y-4">
                  <input
                    type="text"
                    name="hp"
                    tabIndex={-1}
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="j-name" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                        Full Name *
                      </label>
                      <input
                        id="j-name"
                        type="text"
                        required
                        value={jName}
                        onChange={(e) => setJName(e.target.value)}
                        className={FIELD_INPUT}
                      />
                    </div>
                    <div>
                      <label htmlFor="j-email" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                        Email *
                      </label>
                      <input
                        id="j-email"
                        type="email"
                        required
                        value={jEmail}
                        onChange={(e) => setJEmail(e.target.value)}
                        className={FIELD_INPUT}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="j-phone" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                        WhatsApp Number *
                      </label>
                      <input
                        id="j-phone"
                        type="tel"
                        required
                        value={jPhone}
                        onChange={(e) => setJPhone(e.target.value)}
                        className={FIELD_INPUT}
                      />
                    </div>
                    <div>
                      <label htmlFor="j-loc" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                        City / Timezone
                      </label>
                      <input
                        id="j-loc"
                        type="text"
                        value={jLocation}
                        onChange={(e) => setJLocation(e.target.value)}
                        className={FIELD_INPUT}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="j-heard" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                      How Did You Hear About Us?
                    </label>
                    <select
                      id="j-heard"
                      value={jHeard}
                      onChange={(e) => setJHeard(e.target.value)}
                      className={FIELD_INPUT}
                    >
                      <option value="Friend / Member Invitation">Friend / Member Invitation</option>
                      <option value="Instagram (@trinity_and_i)">Instagram (@trinity_and_i)</option>
                      <option value="TikTok (@trinity.and.i)">TikTok (@trinity.and.i)</option>
                      <option value="Substack">Substack</option>
                      <option value="Love Beyond Bars Outreach">Love Beyond Bars Outreach</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="j-hope" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                      Anything You Are Praying For or Hoping to Find? (Optional)
                    </label>
                    <textarea
                      id="j-hope"
                      rows={3}
                      value={jHoping}
                      onChange={(e) => setJHoping(e.target.value)}
                      className={FIELD_INPUT}
                    />
                  </div>
                  <label className="flex items-start gap-2.5 text-xs text-[#FCE3C6] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={jConsent}
                      onChange={(e) => setJConsent(e.target.checked)}
                      className="mt-0.5 accent-[#529B6B]"
                    />
                    <span>I would love someone from Trinity and I to welcome me warmly.</span>
                  </label>
                  {errorMsg && <p className="text-xs font-semibold text-[#F9C68D]">{errorMsg}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-semibold cursor-pointer"
                  >
                    {loading ? 'Submitting...' : 'Introduce Myself & Join'}
                  </button>
                </form>
              )
            ) : cDone ? (
              <div className="rounded-xl bg-[#173B2C] border border-[#529B6B]/45 p-6 flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#93D3A3] shrink-0" />
                <div>
                  <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC]">Message Received!</h3>
                  <p className="text-sm text-[#D7EAD9] mt-1">
                    Thank you for writing to us. Leadership will respond via email shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={submitContact} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                      className={FIELD_INPUT}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={cEmail}
                      onChange={(e) => setCEmail(e.target.value)}
                      className={FIELD_INPUT}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-type" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                      Enquiry Type
                    </label>
                    <select
                      id="c-type"
                      value={cType}
                      onChange={(e) => setCType(e.target.value as InquiryType)}
                      className={FIELD_INPUT}
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Bible Study & Joining">Bible Study &amp; Joining</option>
                      <option value="Partnership Enquiry">Partnership Enquiry</option>
                      <option value="Media & Press">Media &amp; Press</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-subj" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                      Subject *
                    </label>
                    <input
                      id="c-subj"
                      type="text"
                      required
                      value={cSubject}
                      onChange={(e) => setCSubject(e.target.value)}
                      className={FIELD_INPUT}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold mb-1 text-[#FFF6EC]">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={cMsg}
                    onChange={(e) => setCMsg(e.target.value)}
                    className={FIELD_INPUT}
                  />
                </div>
                {errorMsg && <p className="text-xs font-semibold text-[#F9C68D]">{errorMsg}</p>}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-semibold cursor-pointer"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
