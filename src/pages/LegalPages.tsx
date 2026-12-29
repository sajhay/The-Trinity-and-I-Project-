import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import { useSiteData } from '../context/SiteDataContext';

export function PrivacyPage() {
  const { settings } = useSiteData();

  return (
    <div className="relative overflow-hidden bg-[#5E1D07] text-[#FFF6EC] py-20 lg:py-24">
      <TropicalCornerFoliage side="right" className="w-60 h-60 absolute bottom-0 right-0 opacity-60 pointer-events-none" />
      <div className="relative z-10 max-w-[820px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="space-y-3 border-b border-[#529B6B]/30 pb-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
            <ShieldCheck className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
            <span>Community Governance</span>
          </div>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#D7EAD9]">
            Last updated: 2026 · {settings.organizationName} Global Online Bible Study Community
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#FCE3C6]">
          <section className="space-y-2">
            <h2 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
              1. Information We Collect Voluntarily
            </h2>
            <p>
              When you introduce yourself through the Join Form, submit a Partnership Enquiry, subscribe to study updates, or send a general message, we collect only the details you enter—typically your name, email address, phone/WhatsApp number, location, and message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
              2. Giver &amp; Donor Privacy
            </h2>
            <p>
              Trinity and I never publishes donor names, individual giving amounts, personal banking details, or private financial correspondence. Public transparency reports show only aggregate, category-level stewardship figures.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
              3. Testimony &amp; Photography Consent
            </h2>
            <p>
              We publish personal stories or member photographs only with clear consent. Documentary outreach photography featuring minors at Young People&apos;s Home (Katako, Jos) uses intentional face masking to safeguard every young person&apos;s identity and future.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
              4. External Platforms
            </h2>
            <p>
              Clicking links to WhatsApp, Instagram, TikTok, or Substack opens third-party platforms governed by their own privacy terms. We never sell or share member contact records with external marketers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
              5. Data Removal Requests
            </h2>
            <p>
              To update or remove any contact details submitted to us, email{' '}
              <a
                href={`mailto:${settings.contactEmail}`}
                className="font-semibold text-[#F9C68D] underline underline-offset-4"
              >
                {settings.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="pt-4">
          <Link to="/" className="text-sm font-semibold text-[#93D3A3] underline underline-offset-4 hover:text-white">
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  const { settings } = useSiteData();

  return (
    <div className="relative overflow-hidden bg-[#5E1D07] text-[#FFF6EC] py-20 lg:py-24">
      <TropicalCornerFoliage side="right" className="w-60 h-60 absolute bottom-0 right-0 opacity-60 pointer-events-none" />
      <div className="relative z-10 max-w-[820px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="space-y-3 border-b border-[#529B6B]/30 pb-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#93D3A3]">
            <ShieldCheck className="w-4 h-4 text-[#F5A33B]" aria-hidden="true" />
            <span>Community Standards</span>
          </div>
          <h1 className="font-display-sora font-extrabold type-page-h1 text-[#FFF6EC]">
            Terms &amp; Child Safeguarding
          </h1>
          <p className="text-sm text-[#D7EAD9]">
            Last updated: 2026 · {settings.organizationName}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#FCE3C6]">
          <section className="space-y-2">
            <h2 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
              1. Community Conduct
            </h2>
            <p>
              Trinity and I exists as a respectful Christian space for Bible study, prayer, and mutual encouragement. Participants agree to honour fellow members, avoid harassment or unsolicited solicitation, and keep fellowship conversations constructive and loving.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
              2. Safeguarding &amp; Outreach Photography
            </h2>
            <p>
              We maintain strict safeguarding standards across physical outreaches such as Love Beyond Bars. Children&apos;s identities are protected in published visuals, and visits are conducted strictly in partnership with verified facility leadership and caretakers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
              3. Provisional vs. Verified Financial Records
            </h2>
            <p>
              Outreach budgets marked &ldquo;Provisional, awaiting verification&rdquo; reflect leadership&apos;s best open accounting pending final invoice reconciliation and are updated cleanly through our Governance portal once verified.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display-sora font-bold text-lg text-[#FFF6EC]">
              4. Questions
            </h2>
            <p>
              For questions about community guidelines or safeguarding, contact{' '}
              <a
                href={`mailto:${settings.contactEmail}`}
                className="font-semibold text-[#F9C68D] underline underline-offset-4"
              >
                {settings.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="pt-4">
          <Link to="/" className="text-sm font-semibold text-[#93D3A3] underline underline-offset-4 hover:text-white">
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
