import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Bell, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import { NextMeetingBannerWidget } from '../components/ScheduleWidgets';
import {
  AnimatedGardenCard,
  FloatingGardenParticles,
  GardenRabbitMotif,
  RevealBlock,
} from '../components/motion/GardenMotion';
import { useSiteData } from '../context/SiteDataContext';
import { db } from '../lib/firebase';

export function Plans2027Page() {
  const { annualPlans, settings } = useSiteData();
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyTopic, setNotifyTopic] = useState('All 2027 Initiatives & Events');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmed = notifyEmail.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'newsletterSubscribers'), {
        email: trimmed,
        source: '2027-notify',
        topic: notifyTopic,
        consent: true,
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
      setNotifyEmail('');
    } catch {
      setErrorMsg('Unable to save your request right now. Please try emailing us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const badgeTone = (status: string) => {
    if (status.includes('Confirmed')) return 'bg-[#245C42] text-white border border-[#529B6B]/50';
    if (status === 'Planned' || status.includes('development'))
      return 'bg-[#F07824] text-white';
    return 'bg-[#4A1605] text-[#F9C68D] border border-[#F07824]/40';
  };

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      {/* Opening */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-20 lg:py-24 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={10} />
        <TropicalCornerFoliage side="right" className="w-60 h-60 absolute bottom-0 right-0 opacity-75 pointer-events-none" />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="eyebrow-label text-[#93D3A3]">
            2027 Vision &amp; Calendar · Looking Forward With Faithfulness
          </p>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC] max-w-3xl">
            2027 Plans and Community Events
          </h1>
          <p className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed max-w-2xl">
            Seven key initiatives are on our heart for 2027. Where dates, venues, or speakers have not yet been finalised, they are marked honestly as <strong className="text-[#FFF6EC]">TBA</strong> until confirmed.
          </p>
          <div className="pt-3 max-w-4xl">
            <NextMeetingBannerWidget />
          </div>
        </div>
      </section>

      {/* Seven Numbered 2027 Initiatives */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-12">
            <RevealBlock className="max-w-2xl">
              <p className="eyebrow-label text-[#93D3A3] mb-2">Seven Core Initiatives</p>
              <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
                What We Are Building Toward in 2027
              </h2>
            </RevealBlock>
            <GardenRabbitMotif className="w-24 h-20 hidden sm:block shrink-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {annualPlans.map((plan, idx) => (
              <AnimatedGardenCard
                key={plan.id}
                delayMs={(idx % 2) * 75}
                className={`rounded-2xl p-7 flex flex-col justify-between gap-5 border ${
                  idx % 2 === 1
                    ? 'bg-[#173B2C] border-[#529B6B]/45'
                    : 'bg-[#6B2209] border-[#F07824]/35'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-block px-3 py-1 rounded-md text-xs font-semibold ${badgeTone(
                        plan.status
                      )}`}
                    >
                      {plan.status}
                    </span>
                    <span className="text-xs font-medium text-[#F3CFA9]">
                      Year {plan.year}
                    </span>
                  </div>
                  <h3 className="font-display-sora font-bold text-xl text-[#FFF6EC]">
                    {plan.projectName}
                  </h3>
                  <p className={`text-sm leading-relaxed ${
                    idx % 2 === 1 ? 'text-[#D7EAD9]' : 'text-[#FCE3C6]'
                  }`}>
                    {plan.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#529B6B]/25 space-y-1.5 text-xs text-[#F3CFA9]">
                  <p className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#93D3A3] shrink-0" aria-hidden="true" />
                    <span>{plan.expectedDate}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#F5A33B] shrink-0" aria-hidden="true" />
                    <span>{plan.location}</span>
                  </p>
                </div>
              </AnimatedGardenCard>
            ))}
          </div>
        </div>
      </section>

      {/* Recurring Weekly Calendar + Notify Me Signup */}
      <section className="py-20 bg-[#4A1605] border-t border-[#529B6B]/30">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="eyebrow-label text-[#93D3A3]">Upcoming &amp; Recurring Calendar</p>
            <h2 className="font-display-sora font-bold type-h2 text-[#FFF6EC]">
              Confirmed Weekly Rhythm Alongside Future Dates
            </h2>
            <div className="space-y-4">
              <div className="rounded-xl bg-[#173B2C] border border-[#529B6B]/45 p-5">
                <p className="text-xs font-semibold text-[#93D3A3]">Confirmed · Recurring Weekly</p>
                <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC] mt-0.5">
                  Wednesday Bible Study
                </h3>
                <p className="text-sm text-[#D7EAD9] mt-1">
                  Every Wednesday at {settings.wednesdayTime} ({settings.meetingTimezone}) · WhatsApp Community
                </p>
              </div>
              <div className="rounded-xl bg-[#173B2C] border border-[#529B6B]/45 p-5">
                <p className="text-xs font-semibold text-[#93D3A3]">Confirmed · Recurring Weekly</p>
                <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC] mt-0.5">
                  Saturday Prayer Experience
                </h3>
                <p className="text-sm text-[#D7EAD9] mt-1">
                  Every Saturday at {settings.saturdayTime} ({settings.meetingTimezone}) · WhatsApp Community
                </p>
              </div>
              <div className="rounded-xl bg-[#6B2209] border border-[#F07824]/35 p-5">
                <p className="text-xs font-semibold text-[#F9C68D]">TBA · Announced First Inside WhatsApp</p>
                <h3 className="font-display-sora font-bold text-lg text-[#FFF6EC] mt-0.5">
                  Physical Hangout, Outreaches &amp; Conference / Symposium
                </h3>
                <p className="text-sm text-[#FCE3C6] mt-1">
                  Official dates, venues, and speaker details will be published here once confirmed by leadership.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-[#173B2C] border border-[#529B6B]/45 p-8 shadow-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3] mb-2">
              <Bell className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
              <span>Stay Updated</span>
            </div>
            <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC] mb-2">
              Get Notified When 2027 Dates Launch
            </h3>
            <p className="text-sm text-[#D7EAD9] mb-6">
              Leave your email and we will notify you as dates, locations, and volunteering openings for 2027 are confirmed.
            </p>

            {submitted ? (
              <div className="rounded-xl bg-[#122D21] border border-[#529B6B]/50 p-5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#93D3A3] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-[#FFF6EC]">
                    You are on the 2027 update list.
                  </p>
                  <p className="text-xs text-[#D7EAD9] mt-1">
                    Thank you! We will send verified announcements as plans unlock.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNotifySubmit} className="space-y-4">
                <div>
                  <label htmlFor="notify-email" className="block text-xs font-semibold text-[#FFF6EC] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="notify-email"
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#529B6B]/45 bg-[#122D21] text-sm text-[#FFF6EC] placeholder:text-[#D7EAD9]/55 focus:border-[#F07824] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="notify-topic" className="block text-xs font-semibold text-[#FFF6EC] mb-1.5">
                    Which Initiative Interests You Most?
                  </label>
                  <select
                    id="notify-topic"
                    value={notifyTopic}
                    onChange={(e) => setNotifyTopic(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#529B6B]/45 bg-[#122D21] text-sm text-[#FFF6EC] focus:border-[#F07824] outline-none"
                  >
                    <option value="All 2027 Initiatives & Events">All 2027 Initiatives &amp; Events</option>
                    <option value="52 Projects Initiative">52 Projects Initiative</option>
                    <option value="Friendship Fridays">Friendship Fridays</option>
                    <option value="Physical Outreaches">Physical Outreaches</option>
                    <option value="Physical Hangout & Conference">Hangout &amp; Conference / Symposium</option>
                  </select>
                </div>
                {errorMsg && <p className="text-xs font-semibold text-[#F9C68D]">{errorMsg}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-6 py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {submitting ? 'Saving...' : 'Notify Me When Confirmed'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
