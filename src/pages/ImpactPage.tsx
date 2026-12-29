import { AlertCircle, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import {
  AnimatedCounter,
  AnimatedGardenCard,
  DistantDeerMotif,
  FloatingGardenParticles,
  RevealBlock,
} from '../components/motion/GardenMotion';
import { useSiteData } from '../context/SiteDataContext';
import {
  COMMUNITY_TRIBUTES,
  DONATION_DETAILS_ENABLED,
  VERIFIED_FINANCIAL_REPORTS,
} from '../data/defaultContent';

export function ImpactPage() {
  const { settings, accountabilityRecords } = useSiteData();
  const weddingPhoto = COMMUNITY_TRIBUTES.find((t) => t.id === 'milestone-dec12-wedding');

  const lbbCmsRecord = accountabilityRecords.find(
    (r) => r.id === 'lbb-financial-provisional'
  );
  const weddingCmsRecord = accountabilityRecords.find(
    (r) => r.id === 'wedding-celebration-2026'
  );

  const isLbbVerified = Boolean(lbbCmsRecord?.verified);

  return (
    <div className="bg-[#5E1D07] text-[#FFF6EC]">
      {/* Opening Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4A1605] via-[#5E1D07] to-[#173B2C]/55 py-20 lg:py-24 border-b border-[#529B6B]/30">
        <FloatingGardenParticles count={10} />
        <TropicalCornerFoliage side="right" className="w-60 h-60 absolute bottom-0 right-0 pointer-events-none" />
        <DistantDeerMotif className="w-36 h-28 absolute bottom-2 right-44 hidden md:block pointer-events-none" />
        <div className="relative z-10 max-w-[1150px] mx-auto px-5 sm:px-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
            <ShieldCheck className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
            <span>Impact &amp; Accountability</span>
          </div>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC] max-w-3xl">
            Transparency in Stewardship. Privacy in Honour.
          </h1>
          <p className="text-base sm:text-lg text-[#FCE3C6] leading-relaxed max-w-2xl">
            We present our documented reach and summarised financial reports clearly while upholding strict protection over personal giver data and unverified figures.
          </p>

          {/* Confirmed Metric Counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            {[
              { value: settings.consecutiveStudyDays || 161, label: 'Consecutive Bible Study Days' },
              { value: settings.childrenReached || 26, label: 'Children Reached (Katako, Jos)' },
              { value: settings.volunteersCount || 12, label: 'Outreach Volunteers' },
              { value: settings.memberCount || 185, label: 'Reference Community Size' },
            ].map((stat, idx) => (
              <AnimatedGardenCard
                key={stat.label}
                delayMs={idx * 65}
                className={`rounded-2xl p-6 border shadow-sm ${
                  idx % 2 === 0
                    ? 'bg-[#173B2C] border-[#529B6B]/45'
                    : 'bg-[#6B2209] border-[#F07824]/35'
                }`}
              >
                <div className="font-display-sora font-extrabold text-3xl sm:text-4xl text-[#F5A33B]">
                  <AnimatedCounter value={stat.value} />
                </div>
                <p className="text-xs font-medium text-[#FCE3C6] mt-1">{stat.label}</p>
              </AnimatedGardenCard>
            ))}
          </div>
        </div>
      </section>

      {/* Itemised Financial Ledgers */}
      <section className="py-20 bg-[#5E1D07]">
        <div className="max-w-[1150px] mx-auto px-5 sm:px-8 space-y-12">
          {VERIFIED_FINANCIAL_REPORTS.map((report) => {
            const isLbb = report.id === 'love-beyond-bars-report';
            const verifiedNow = isLbb ? isLbbVerified : Boolean(weddingCmsRecord?.verified ?? true);

            return (
              <RevealBlock
                key={report.id}
                className="rounded-3xl border border-[#529B6B]/45 bg-[#173B2C] overflow-hidden shadow-md"
              >
                <div className="p-6 sm:p-8 bg-[#122D21] border-b border-[#529B6B]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#93D3A3]">
                      {report.subtitle}
                    </p>
                    <h2 className="font-display-sora font-bold text-2xl text-[#FFF6EC] mt-1">
                      {report.title}
                    </h2>
                    <p className="text-sm text-[#D7EAD9] mt-1">{report.purpose}</p>
                  </div>

                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold shrink-0 ${
                      verifiedNow
                        ? 'bg-[#245C42] border border-[#529B6B]/50 text-white'
                        : 'bg-[#4A1605] border border-[#F07824] text-[#F9C68D]'
                    }`}
                  >
                    {verifiedNow ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#93D3A3]" aria-hidden="true" />
                        <span>Verified Report</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                        <span>Provisional, awaiting verification</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Totals Summary */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                      <div className="rounded-xl bg-[#4A1605] border border-[#F07824]/30 p-4">
                        <p className="text-xs text-[#F3CFA9]">Total Contributions Received</p>
                        <p className="font-display-sora font-bold text-2xl text-[#FFF6EC] tabular-nums">
                          ₦{report.contributionsReceived.toLocaleString()}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#4A1605] border border-[#F07824]/30 p-4">
                        <p className="text-xs text-[#F3CFA9]">Itemised Expenditure</p>
                        <p className="font-display-sora font-bold text-2xl text-[#F5A33B] tabular-nums">
                          ₦{report.totalExpenditure.toLocaleString()}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#122D21] border border-[#529B6B]/45 p-4">
                        <p className="text-xs text-[#93D3A3]">Remaining Balance</p>
                        <p className="font-display-sora font-bold text-2xl text-[#FFF6EC] tabular-nums">
                          ₦{report.remainingBalance.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {report.disclaimer && !verifiedNow && (
                      <div className="rounded-xl bg-[#4A1605] border border-[#F07824]/45 p-4 text-xs leading-relaxed text-[#FCE3C6]">
                        <strong className="text-[#F9C68D] block mb-1">
                          Verification Notice
                        </strong>
                        {report.disclaimer}
                      </div>
                    )}

                    {!isLbb && weddingPhoto && (
                      <figure className="rounded-xl overflow-hidden border border-[#529B6B]/40 bg-[#122D21]">
                        <img
                          src={weddingPhoto.imageUrl}
                          alt={weddingPhoto.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-56 object-cover object-top"
                        />
                        <figcaption className="p-3 text-xs text-[#D7EAD9]">
                          12 December 2026 Community Wedding Celebration Fellowship
                        </figcaption>
                      </figure>
                    )}
                  </div>

                  {/* Line-item Breakdown Table */}
                  <div className="lg:col-span-7 bg-[#4A1605] rounded-2xl border border-[#F07824]/30 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#F07824]/25 bg-[#6B2209]">
                          <th className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-[#FFF6EC]">
                            Expenditure Item
                          </th>
                          <th className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-[#FFF6EC] text-right">
                            Amount (NGN)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F07824]/20 text-sm">
                        {report.lineItems.map((row) => (
                          <tr key={row.item}>
                            <td className="py-3.5 px-5 text-[#FCE3C6]">{row.item}</td>
                            <td className="py-3.5 px-5 text-right font-medium text-[#FFF6EC] tabular-nums">
                              ₦{row.amount.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-[#122D21] font-bold">
                          <td className="py-3.5 px-5 text-[#FFF6EC]">Total Expended</td>
                          <td className="py-3.5 px-5 text-right text-[#93D3A3] tabular-nums">
                            ₦{report.totalExpenditure.toLocaleString()}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </RevealBlock>
            );
          })}

          {/* Non-Negotiable Privacy & Giving Policy */}
          <div className="rounded-2xl bg-[#122D21] border border-[#529B6B]/45 text-white p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
                <Lock className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
                <span>Stewardship &amp; Privacy Commitment</span>
              </div>
              <h3 className="font-display-sora font-bold text-2xl text-[#FFF6EC]">
                Protected Giver Privacy &amp; Verified Channels
              </h3>
              <p className="text-sm text-[#D7EAD9] leading-relaxed">
                Trinity and I publishes summarised totals and category breakdowns only. We never disclose individual donor names, personal gift amounts, or private banking numbers publicly on this website (
                {DONATION_DETAILS_ENABLED ? 'Active' : 'Public bank numbers intentionally disabled'}
                ).
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <Link
                to="/partner"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Partner With Us Safely
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
