import React, { useCallback, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Clock,
  Download,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  DEFAULT_ACCOUNTABILITY_RECORDS,
  DEFAULT_ANNUAL_PLANS,
  DEFAULT_PROJECTS,
  DEFAULT_READING_PLANS,
  DEFAULT_RESOURCES,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaultContent';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutAdmin,
} from '../lib/firebase';
import type {
  AccountabilityRecord,
  AnnualPlan,
  ContactMessage,
  JoinInterest,
  NewsletterSubscriber,
  PartnershipApplication,
  PlanStatus,
  Project,
  ReadingPlan,
  ReadingPlanStatus,
  ReadingPlanType,
  SiteSettings,
} from '../types/cms';

type AdminTab =
  | 'site'
  | 'readingPlans'
  | 'plans2027'
  | 'transparency'
  | 'media'
  | 'inbox'
  | 'verification';

const SETUP_VERIFICATION_ITEMS = [
  {
    id: 1,
    item: 'Official Facebook Page URL',
    detail:
      'Currently listed as "TBA" in the site footer and Connect cards. Paste the live Facebook page link under Site & Gatherings once created.',
    priority: 'Optional',
  },
  {
    id: 2,
    item: 'Exact Community Goodnight Wording',
    detail:
      'Confirm or refine the signature closing blessing shown on Community & Home ("Goodnight, beloved — stay rooted in Christ...").',
    priority: 'Content',
  },
  {
    id: 3,
    item: 'Love Beyond Bars Financial Verification',
    detail:
      'Marked Provisional, awaiting verification (₦122,000 received / ₦114,000 spent / ₦8,000 balance). Use the Toggle Verified button in Transparency & Testimonies once receipts are signed off.',
    priority: 'Stewardship',
  },
  {
    id: 4,
    item: 'December 12th Wedding Celebration Accounting',
    detail:
      'Marked Provisional, awaiting verification (₦20,000 received / ₦18,800 spent / ₦1,200 balance). Confirm final sign-off in Transparency & Testimonies.',
    priority: 'Stewardship',
  },
  {
    id: 5,
    item: 'Additional Reading Plans & Written Testimonies',
    detail:
      'Stories currently shows only verified tributes while member stories are gathered with written consent. Add approved stories via Transparency & Testimonies.',
    priority: 'Ongoing',
  },
];

function makeSlug(text: string): string {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return cleaned || `item-${Date.now()}`;
}

function downloadCsv(filename: string, rows: Record<string, unknown>[]) {
  if (rows.length === 0) return;
  const headers = Array.from(
    new Set(rows.flatMap((row) => Object.keys(row)))
  );
  const escapeCell = (val: unknown) => {
    const str = val == null ? '' : String(val);
    return `"${str.replace(/"/g, '""')}"`;
  };
  const csv = [
    headers.join(','),
    ...rows.map((row) => headers.map((h) => escapeCell(row[h])).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1280;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        let quality = 0.82;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > 210000 && quality > 0.4) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Invalid image'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Read failed'));
    reader.readAsDataURL(file);
  });
}

const INPUT_CLS =
  'w-full px-3.5 py-2.5 rounded-xl bg-[#431304] border border-[#F07824]/35 text-sm text-[#FFF6EC] placeholder:text-[#F3CFA9]/55 focus:outline-none focus:border-[#529B6B]';

export function AdminPage() {
  const {
    settings,
    hasRemoteSettings,
    mediaGallery,
    annualPlans,
    accountabilityRecords,
    readingPlans,
    user,
    authReady,
    isAdmin,
    refreshData,
  } = useSiteData();

  usePageMeta(
    'Admin Console — Trinity and I',
    'Manage community counters, gathering links, reading plans, 2027 roadmap, financial verification, and enquiries.'
  );

  const [tab, setTab] = useState<AdminTab>('site');
  const [notice, setNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const [siteForm, setSiteForm] = useState<SiteSettings>(settings);
  useEffect(() => {
    setSiteForm(settings);
  }, [settings]);

  // Reading Plan Form
  const [rpForm, setRpForm] = useState<{
    id?: string;
    title: string;
    planType: ReadingPlanType;
    book: string;
    duration: string;
    status: ReadingPlanStatus;
    description: string;
    scheduleText: string;
    questionsText: string;
    published: boolean;
  }>({
    title: '',
    planType: 'Book Study',
    book: '',
    duration: '30 Days',
    status: 'Upcoming',
    description: '',
    scheduleText: '',
    questionsText: '',
    published: true,
  });

  // 2027 Plan Form
  const [planForm, setPlanForm] = useState<{
    id?: string;
    projectName: string;
    description: string;
    purpose: string;
    expectedDate: string;
    location: string;
    status: PlanStatus;
    year: number;
    published: boolean;
  }>({
    projectName: '',
    description: '',
    purpose: '',
    expectedDate: '2027',
    location: 'Global Online Community',
    status: 'Planned',
    year: 2027,
    published: true,
  });

  // Accountability / Testimony Form
  const [accForm, setAccForm] = useState<{
    projectTitle: string;
    period: string;
    year: number;
    recordType: 'Financial Summary' | 'Project Report' | 'Testimony';
    fundsReceived: string;
    expenditure: string;
    outstandingFunds: string;
    summary: string;
    testimonyQuote: string;
    testimonyAuthor: string;
    testimonyRole: string;
    verified: boolean;
  }>({
    projectTitle: 'Love Beyond Bars',
    period: '2026',
    year: 2026,
    recordType: 'Testimony',
    fundsReceived: '0',
    expenditure: '0',
    outstandingFunds: '0',
    summary: '',
    testimonyQuote: '',
    testimonyAuthor: '',
    testimonyRole: '',
    verified: true,
  });

  // Media Form
  const [mediaForm, setMediaForm] = useState({
    title: '',
    caption: '',
    imageUrl: '',
    section: 'outreach' as 'hero' | 'community' | 'outreach' | 'project',
    dateLabel: '',
    location: "Young People's Home, Katako, Jos",
  });

  // Submissions Inbox
  const [applications, setApplications] = useState<PartnershipApplication[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [joinInterests, setJoinInterests] = useState<JoinInterest[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);

  const loadInbox = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    try {
      const [appSnap, msgSnap, joinSnap, subSnap] = await Promise.all([
        getDocs(query(collection(db, 'partnershipApplications'), limit(100))),
        getDocs(query(collection(db, 'contactMessages'), limit(100))),
        getDocs(query(collection(db, 'joinInterests'), limit(100))),
        getDocs(query(collection(db, 'newsletterSubscribers'), limit(200))),
      ]);
      setApplications(
        appSnap.docs.map((d) => ({
          ...(d.data() as Omit<PartnershipApplication, 'id'>),
          id: d.id,
        }))
      );
      setMessages(
        msgSnap.docs.map((d) => ({
          ...(d.data() as Omit<ContactMessage, 'id'>),
          id: d.id,
        }))
      );
      setJoinInterests(
        joinSnap.docs.map((d) => ({
          ...(d.data() as Omit<JoinInterest, 'id'>),
          id: d.id,
        }))
      );
      setSubscribers(
        subSnap.docs.map((d) => ({
          ...(d.data() as Omit<NewsletterSubscriber, 'id'>),
          id: d.id,
        }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'inbox');
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (isAdmin && tab === 'inbox') {
      loadInbox().catch((e) => setErrorMsg(String(e)));
    }
  }, [isAdmin, tab, loadInbox]);

  const handleSeedAll = async () => {
    setBusy(true);
    setErrorMsg('');
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'siteSettings', 'main'), {
        ...DEFAULT_SITE_SETTINGS,
        donationDetailsEnabled: false,
        updatedAt: serverTimestamp(),
      });
      for (const proj of DEFAULT_PROJECTS) {
        const { id, ...rest } = proj as Project;
        batch.set(doc(db, 'projects', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const plan of DEFAULT_ANNUAL_PLANS) {
        const { id, ...rest } = plan as AnnualPlan;
        batch.set(doc(db, 'annualPlans', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const rec of DEFAULT_ACCOUNTABILITY_RECORDS) {
        const { id, ...rest } = rec as AccountabilityRecord;
        batch.set(doc(db, 'accountabilityRecords', id), {
          ...rest,
          createdAt: serverTimestamp(),
        });
      }
      for (const rp of DEFAULT_READING_PLANS) {
        const { id, ...rest } = rp as ReadingPlan;
        batch.set(doc(db, 'readingPlans', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const res of DEFAULT_RESOURCES) {
        const { id, ...rest } = res;
        batch.set(doc(db, 'resources', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      await refreshData();
      setNotice('All default Garden of His Presence content seeded to Firestore.');
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrorMsg('');
    try {
      await setDoc(doc(db, 'siteSettings', 'main'), {
        ...siteForm,
        memberCount: Number(siteForm.memberCount) || 185,
        consecutiveStudyDays: Number(siteForm.consecutiveStudyDays) || 161,
        childrenReached: Number(siteForm.childrenReached) || 26,
        volunteersCount: Number(siteForm.volunteersCount) || 12,
        donationDetailsEnabled: false,
        updatedAt: serverTimestamp(),
      });
      await refreshData();
      setNotice('Site settings, social URLs & community counters saved.');
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSaveReadingPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rpForm.title.trim()) return;
    setBusy(true);
    setErrorMsg('');
    try {
      const id = rpForm.id || makeSlug(rpForm.title);
      await setDoc(doc(db, 'readingPlans', id), {
        title: rpForm.title.trim(),
        planType: rpForm.planType,
        book: rpForm.book.trim() || 'Scripture',
        duration: rpForm.duration.trim(),
        status: rpForm.status,
        description: rpForm.description.trim(),
        scheduleLines: rpForm.scheduleText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        discussionQuestions: rpForm.questionsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        published: rpForm.published,
        sortOrder: readingPlans.length + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setRpForm({
        title: '',
        planType: 'Book Study',
        book: '',
        duration: '30 Days',
        status: 'Upcoming',
        description: '',
        scheduleText: '',
        questionsText: '',
        published: true,
      });
      await refreshData();
      setNotice('Reading plan saved.');
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSave2027Plan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!planForm.projectName.trim()) return;
    setBusy(true);
    setErrorMsg('');
    try {
      const id = planForm.id || makeSlug(planForm.projectName);
      await setDoc(doc(db, 'annualPlans', id), {
        projectName: planForm.projectName.trim(),
        description: planForm.description.trim(),
        purpose: planForm.purpose.trim() || 'Community fellowship & outreach',
        expectedDate: planForm.expectedDate.trim(),
        location: planForm.location.trim(),
        status: planForm.status,
        year: Number(planForm.year) || 2027,
        published: planForm.published,
        sortOrder: annualPlans.length + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setPlanForm({
        projectName: '',
        description: '',
        purpose: '',
        expectedDate: '2027',
        location: 'Global Online Community',
        status: 'Planned',
        year: 2027,
        published: true,
      });
      await refreshData();
      setNotice('2027 roadmap initiative saved.');
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSaveAccountability = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrorMsg('');
    try {
      const id = makeSlug(`${accForm.projectTitle}-${Date.now()}`);
      await setDoc(doc(db, 'accountabilityRecords', id), {
        projectTitle: accForm.projectTitle.trim(),
        period: accForm.period.trim(),
        year: Number(accForm.year) || 2026,
        recordType: accForm.recordType,
        fundsReceived: Number(accForm.fundsReceived) || 0,
        expenditure: Number(accForm.expenditure) || 0,
        outstandingFunds: Number(accForm.outstandingFunds) || 0,
        currency: 'NGN',
        summary: accForm.summary.trim() || accForm.testimonyQuote.trim() || 'Record',
        testimonyQuote: accForm.testimonyQuote.trim(),
        testimonyAuthor: accForm.testimonyAuthor.trim(),
        testimonyRole: accForm.testimonyRole.trim(),
        verified: accForm.verified,
        published: true,
        createdAt: serverTimestamp(),
      });
      setAccForm((prev) => ({
        ...prev,
        summary: '',
        testimonyQuote: '',
        testimonyAuthor: '',
      }));
      await refreshData();
      setNotice('Transparency / testimony record published.');
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleToggleAccountabilityVerified = async (rec: AccountabilityRecord) => {
    setBusy(true);
    setErrorMsg('');
    try {
      const nextVal = !rec.verified;
      const { id, ...rest } = rec;
      await setDoc(doc(db, 'accountabilityRecords', id), {
        ...rest,
        verified: nextVal,
        createdAt: serverTimestamp(),
      });
      await refreshData();
      setNotice(
        `Updated "${rec.projectTitle}" to ${
          nextVal ? 'Verified Report' : 'Provisional, awaiting verification'
        }.`
      );
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSaveMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaForm.title.trim() || !mediaForm.imageUrl.trim()) return;
    setBusy(true);
    setErrorMsg('');
    try {
      const id = makeSlug(`${mediaForm.title}-${Date.now()}`);
      await setDoc(doc(db, 'mediaGallery', id), {
        title: mediaForm.title.trim(),
        caption: mediaForm.caption.trim(),
        imageUrl: mediaForm.imageUrl.trim(),
        mediaType: 'image',
        projectId: 'love-beyond-bars',
        section: mediaForm.section,
        dateLabel: mediaForm.dateLabel.trim(),
        location: mediaForm.location.trim(),
        published: true,
        createdAt: serverTimestamp(),
      });
      setMediaForm({
        title: '',
        caption: '',
        imageUrl: '',
        section: 'outreach',
        dateLabel: '',
        location: "Young People's Home, Katako, Jos",
      });
      await refreshData();
      setNotice('Safeguarded media asset published.');
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteDoc = async (colName: string, id: string) => {
    setBusy(true);
    setErrorMsg('');
    try {
      await deleteDoc(doc(db, colName, id));
      await refreshData();
      if (tab === 'inbox') await loadInbox();
      setNotice('Item removed.');
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleStatusUpdate = async (
    colName: string,
    id: string,
    status: string
  ) => {
    try {
      await updateDoc(doc(db, colName, id), { status });
      await loadInbox();
    } catch (err) {
      setErrorMsg(String(err));
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[75vh] bg-[#5E1D07] text-[#FFF6EC] flex items-center justify-center pt-20">
        <p className="text-sm text-[#FCE3C6]">Checking administrator access...</p>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-[82vh] bg-[#5E1D07] text-[#FFF6EC] flex items-center justify-center px-6 pt-24">
        <div className="max-w-md w-full rounded-3xl bg-[#173B2C] border border-[#529B6B]/45 shadow-md p-8 text-center space-y-5">
          <span className="eyebrow-label text-[#93D3A3]">
            Stewardship Dashboard
          </span>
          <h1 className="font-display type-h3 text-[#FFF6EC]">
            Trinity and I Admin Console
          </h1>
          <p className="text-sm text-[#D7EAD9]">
            Sign in with an authorised administrator Google account to manage
            live member counts, gatherings, reading plans, financial report
            verification badges, and form enquiries.
          </p>
          {user && !isAdmin && (
            <p className="text-xs text-[#F9C68D] font-medium">
              Signed in as {user.email}, which is not listed as an admin.
            </p>
          )}
          <button
            type="button"
            onClick={() => signInWithGoogle().catch((e) => setErrorMsg(String(e)))}
            className="w-full py-3.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-xs font-bold uppercase tracking-[0.14em] cursor-pointer transition-colors"
          >
            Sign In with Google
          </button>
          {errorMsg && <p className="text-xs text-[#F9C68D]">{errorMsg}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#5E1D07] text-[#FFF6EC] pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#529B6B]/30 pb-6">
          <div>
            <span className="eyebrow-label text-[#93D3A3]">
              Trinity and I CMS
            </span>
            <h1 className="font-display type-h2 text-[#FFF6EC]">
              Community Stewardship Console
            </h1>
            <p className="text-xs text-[#D7EAD9] mt-1">
              Signed in as {user.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!hasRemoteSettings && (
              <button
                type="button"
                disabled={busy}
                onClick={handleSeedAll}
                className="px-5 py-2.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-xs font-bold uppercase tracking-[0.12em] cursor-pointer transition-colors"
              >
                Seed Initial Content to Firestore
              </button>
            )}
            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#529B6B]/45 bg-[#173B2C] text-xs font-semibold uppercase tracking-[0.12em] text-[#FFF6EC] cursor-pointer hover:bg-[#245C42]"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {notice && (
          <div className="rounded-xl bg-[#173B2C] border border-[#529B6B]/55 px-4 py-3 text-sm text-[#93D3A3] font-medium">
            {notice}
          </div>
        )}
        {errorMsg && (
          <div className="rounded-xl bg-[#4A1605] border border-[#F07824]/60 px-4 py-3 text-sm text-[#F9C68D]">
            {errorMsg}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['site', 'Site & Gatherings'],
              ['readingPlans', 'Reading Plans'],
              ['plans2027', '2027 Roadmap'],
              ['transparency', 'Transparency & Testimonies'],
              ['media', 'Safeguarded Media'],
              ['inbox', 'Submissions & CSV Export'],
              ['verification', 'Verification Checklist'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors ${
                tab === id
                  ? 'bg-[#F07824] text-white shadow-sm'
                  : 'bg-[#173B2C] border border-[#529B6B]/40 text-[#FFF6EC] hover:bg-[#245C42]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* TAB 1: SITE SETTINGS & LIVE COUNTERS */}
        {tab === 'site' && (
          <form
            onSubmit={handleSaveSiteSettings}
            className="rounded-3xl bg-[#6B2209] border border-[#F07824]/30 p-8 space-y-6 shadow-sm"
          >
            <h2 className="font-display text-2xl text-[#FFF6EC]">
              Counters, Gatherings &amp; Core Links
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Members Count
                </label>
                <input
                  type="number"
                  value={siteForm.memberCount}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, memberCount: Number(e.target.value) })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Study Days Counter
                </label>
                <input
                  type="number"
                  value={siteForm.consecutiveStudyDays}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      consecutiveStudyDays: Number(e.target.value),
                    })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Children Reached
                </label>
                <input
                  type="number"
                  value={siteForm.childrenReached}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      childrenReached: Number(e.target.value),
                    })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Volunteers
                </label>
                <input
                  type="number"
                  value={siteForm.volunteersCount}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      volunteersCount: Number(e.target.value),
                    })
                  }
                  className={INPUT_CLS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Wednesday Bible Study Time
                </label>
                <input
                  type="text"
                  value={siteForm.wednesdayTime}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, wednesdayTime: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Saturday Prayer Time
                </label>
                <input
                  type="text"
                  value={siteForm.saturdayTime}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, saturdayTime: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Meeting Timezone
                </label>
                <input
                  type="text"
                  value={siteForm.meetingTimezone}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, meetingTimezone: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Online Platform Name
                </label>
                <input
                  type="text"
                  value={siteForm.gatheringPlatform}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, gatheringPlatform: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  WhatsApp Community Invite URL
                </label>
                <input
                  type="url"
                  value={siteForm.communityJoinUrl}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, communityJoinUrl: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Call Link URL (Optional)
                </label>
                <input
                  type="url"
                  value={siteForm.gatheringLink}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, gatheringLink: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                Exact Community Goodnight Wording
              </label>
              <input
                type="text"
                value={siteForm.goodnightWording}
                onChange={(e) =>
                  setSiteForm({ ...siteForm, goodnightWording: e.target.value })
                }
                className={INPUT_CLS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={siteForm.contactEmail}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, contactEmail: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  WhatsApp / Phone Number
                </label>
                <input
                  type="text"
                  value={siteForm.whatsappHandle}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, whatsappHandle: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={siteForm.instagramUrl}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, instagramUrl: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  TikTok URL
                </label>
                <input
                  type="url"
                  value={siteForm.tiktokUrl}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, tiktokUrl: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Substack URL
                </label>
                <input
                  type="url"
                  value={siteForm.substackUrl}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, substackUrl: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                  Facebook URL (Currently TBA)
                </label>
                <input
                  type="url"
                  placeholder="https://facebook.com/..."
                  value={siteForm.facebookUrl}
                  onChange={(e) =>
                    setSiteForm({ ...siteForm, facebookUrl: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1 text-[#D7EAD9]">
                Founder Introduction / Bio
              </label>
              <textarea
                rows={3}
                value={siteForm.founderBio}
                onChange={(e) =>
                  setSiteForm({ ...siteForm, founderBio: e.target.value })
                }
                className={INPUT_CLS}
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#F07824] hover:bg-[#B94F1D] text-white text-xs font-bold uppercase tracking-[0.12em] cursor-pointer transition-colors"
            >
              <Save className="w-4 h-4" /> Save Settings
            </button>
          </form>
        )}

        {/* TAB 2: READING PLANS */}
        {tab === 'readingPlans' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveReadingPlan}
              className="lg:col-span-6 rounded-3xl bg-[#6B2209] border border-[#F07824]/30 p-7 space-y-4 shadow-sm"
            >
              <h2 className="font-display text-xl text-[#FFF6EC]">Add / Update Reading Plan</h2>
              <input
                type="text"
                required
                placeholder="Plan Title (e.g. Gospel of John — 21 Days)"
                value={rpForm.title}
                onChange={(e) => setRpForm({ ...rpForm, title: e.target.value })}
                className={INPUT_CLS}
              />
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={rpForm.planType}
                  onChange={(e) =>
                    setRpForm({ ...rpForm, planType: e.target.value as ReadingPlanType })
                  }
                  className={INPUT_CLS}
                >
                  <option value="Book Study">Book Study</option>
                  <option value="Topical">Topical</option>
                  <option value="Devotional">Devotional</option>
                  <option value="Series">Series</option>
                </select>
                <input
                  type="text"
                  placeholder="Book(s)"
                  value={rpForm.book}
                  onChange={(e) => setRpForm({ ...rpForm, book: e.target.value })}
                  className={INPUT_CLS}
                />
                <select
                  value={rpForm.status}
                  onChange={(e) =>
                    setRpForm({ ...rpForm, status: e.target.value as ReadingPlanStatus })
                  }
                  className={INPUT_CLS}
                >
                  <option value="Current">Current</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <textarea
                rows={3}
                placeholder="Plan description"
                value={rpForm.description}
                onChange={(e) => setRpForm({ ...rpForm, description: e.target.value })}
                className={INPUT_CLS}
              />
              <textarea
                rows={4}
                placeholder="Schedule steps (one per line: Day 1 | John 1 | Focus)"
                value={rpForm.scheduleText}
                onChange={(e) => setRpForm({ ...rpForm, scheduleText: e.target.value })}
                className={INPUT_CLS}
              />
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Save Reading Plan
              </button>
            </form>

            <div className="lg:col-span-6 space-y-3">
              {readingPlans.map((rp) => (
                <div
                  key={rp.id}
                  className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/40 p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs text-[#93D3A3] font-semibold">
                      {rp.status} · {rp.duration}
                    </span>
                    <h3 className="font-display text-lg text-[#FFF6EC]">{rp.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteDoc('readingPlans', rp.id)}
                    className="p-2 text-[#F9C68D] hover:bg-[#4A1605] rounded-lg cursor-pointer"
                    aria-label="Delete reading plan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: 2027 ROADMAP */}
        {tab === 'plans2027' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSave2027Plan}
              className="lg:col-span-6 rounded-3xl bg-[#6B2209] border border-[#F07824]/30 p-7 space-y-4 shadow-sm"
            >
              <h2 className="font-display text-xl text-[#FFF6EC]">Add 2027 Seed / Plan</h2>
              <input
                type="text"
                required
                placeholder="Initiative Name"
                value={planForm.projectName}
                onChange={(e) =>
                  setPlanForm({ ...planForm, projectName: e.target.value })
                }
                className={INPUT_CLS}
              />
              <select
                value={planForm.status}
                onChange={(e) =>
                  setPlanForm({ ...planForm, status: e.target.value as PlanStatus })
                }
                className={INPUT_CLS}
              >
                <option value="Confirmed">Confirmed</option>
                <option value="Planned">Planned</option>
                <option value="Aspiration">Aspiration</option>
                <option value="Fundraising">Fundraising</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              <textarea
                rows={3}
                placeholder="Description"
                value={planForm.description}
                onChange={(e) =>
                  setPlanForm({ ...planForm, description: e.target.value })
                }
                className={INPUT_CLS}
              />
              <button
                type="submit"
                disabled={busy}
                className="px-6 py-2.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
              >
                Save 2027 Plan
              </button>
            </form>

            <div className="lg:col-span-6 space-y-3">
              {annualPlans.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/40 p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs text-[#93D3A3] font-semibold">
                      {p.status} · {p.year}
                    </span>
                    <h3 className="font-display text-lg text-[#FFF6EC]">{p.projectName}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteDoc('annualPlans', p.id)}
                    className="p-2 text-[#F9C68D] hover:bg-[#4A1605] rounded-lg cursor-pointer"
                    aria-label="Delete 2027 plan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TRANSPARENCY & TESTIMONIES */}
        {tab === 'transparency' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveAccountability}
              className="lg:col-span-6 rounded-3xl bg-[#6B2209] border border-[#F07824]/30 p-7 space-y-4 shadow-sm"
            >
              <h2 className="font-display text-xl text-[#FFF6EC]">
                Add Financial Report or Consented Testimony
              </h2>
              <select
                value={accForm.recordType}
                onChange={(e) =>
                  setAccForm({
                    ...accForm,
                    recordType: e.target.value as
                      | 'Financial Summary'
                      | 'Project Report'
                      | 'Testimony',
                  })
                }
                className={INPUT_CLS}
              >
                <option value="Testimony">Consented Member Testimony</option>
                <option value="Financial Summary">Financial Summary</option>
                <option value="Project Report">Project Report</option>
              </select>
              <input
                type="text"
                placeholder="Project / Fellowship Area"
                value={accForm.projectTitle}
                onChange={(e) =>
                  setAccForm({ ...accForm, projectTitle: e.target.value })
                }
                className={INPUT_CLS}
              />
              {accForm.recordType === 'Financial Summary' && (
                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="number"
                    placeholder="Received (NGN)"
                    value={accForm.fundsReceived}
                    onChange={(e) =>
                      setAccForm({ ...accForm, fundsReceived: e.target.value })
                    }
                    className={INPUT_CLS}
                  />
                  <input
                    type="number"
                    placeholder="Spent (NGN)"
                    value={accForm.expenditure}
                    onChange={(e) =>
                      setAccForm({ ...accForm, expenditure: e.target.value })
                    }
                    className={INPUT_CLS}
                  />
                  <input
                    type="number"
                    placeholder="Balance (NGN)"
                    value={accForm.outstandingFunds}
                    onChange={(e) =>
                      setAccForm({ ...accForm, outstandingFunds: e.target.value })
                    }
                    className={INPUT_CLS}
                  />
                </div>
              )}
              {accForm.recordType === 'Testimony' ? (
                <>
                  <textarea
                    rows={3}
                    placeholder="Consented Testimony Quote"
                    value={accForm.testimonyQuote}
                    onChange={(e) =>
                      setAccForm({ ...accForm, testimonyQuote: e.target.value })
                    }
                    className={INPUT_CLS}
                  />
                  <input
                    type="text"
                    placeholder="Author (written consent confirmed)"
                    value={accForm.testimonyAuthor}
                    onChange={(e) =>
                      setAccForm({ ...accForm, testimonyAuthor: e.target.value })
                    }
                    className={INPUT_CLS}
                  />
                </>
              ) : (
                <textarea
                  rows={3}
                  placeholder="Summary & reconciled notes"
                  value={accForm.summary}
                  onChange={(e) =>
                    setAccForm({ ...accForm, summary: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              )}
              <label className="inline-flex items-center gap-2 text-xs text-[#FCE3C6]">
                <input
                  type="checkbox"
                  checked={accForm.verified}
                  onChange={(e) =>
                    setAccForm({ ...accForm, verified: e.target.checked })
                  }
                  className="accent-[#529B6B]"
                />
                Receipts reconciled &amp; marked Verified
              </label>
              <div>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-6 py-2.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
                >
                  Publish Record
                </button>
              </div>
            </form>

            <div className="lg:col-span-6 space-y-3">
              {accountabilityRecords.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/40 p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-[#93D3A3] font-semibold">
                        {rec.recordType} · {rec.period}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold ${
                          rec.verified
                            ? 'bg-[#245C42] text-white'
                            : 'bg-[#4A1605] text-[#F9C68D]'
                        }`}
                      >
                        {rec.verified ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        {rec.verified
                          ? 'Verified Report'
                          : 'Provisional, awaiting verification'}
                      </span>
                    </div>
                    <h3 className="font-display text-lg text-[#FFF6EC] mt-1">{rec.projectTitle}</h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleToggleAccountabilityVerified(rec)}
                      className="px-3 py-1.5 rounded-lg border border-[#529B6B]/45 bg-[#122D21] text-xs font-semibold text-[#93D3A3] hover:bg-[#245C42] cursor-pointer"
                    >
                      {rec.verified ? 'Mark Provisional' : 'Mark Verified'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteDoc('accountabilityRecords', rec.id)}
                      className="p-2 text-[#F9C68D] hover:bg-[#4A1605] rounded-lg cursor-pointer"
                      aria-label="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SAFEGUARDED MEDIA */}
        {tab === 'media' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveMedia}
              className="lg:col-span-6 rounded-3xl bg-[#6B2209] border border-[#F07824]/30 p-7 space-y-4 shadow-sm"
            >
              <h2 className="font-display text-xl text-[#FFF6EC]">
                Upload Consented Outreach Image
              </h2>
              <input
                type="text"
                required
                placeholder="Image Title"
                value={mediaForm.title}
                onChange={(e) => setMediaForm({ ...mediaForm, title: e.target.value })}
                className={INPUT_CLS}
              />
              <input
                type="text"
                placeholder="Caption"
                value={mediaForm.caption}
                onChange={(e) =>
                  setMediaForm({ ...mediaForm, caption: e.target.value })
                }
                className={INPUT_CLS}
              />
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#173B2C] border border-[#529B6B]/45 text-xs font-semibold text-[#FFF6EC] cursor-pointer">
                <Upload className="w-4 h-4 text-[#93D3A3]" /> Select &amp; Compress Image
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    try {
                      const compressed = await compressImageFile(file);
                      setMediaForm((prev) => ({ ...prev, imageUrl: compressed }));
                    } catch (err) {
                      setErrorMsg(String(err));
                    }
                  }}
                />
              </label>
              <input
                type="text"
                placeholder="Or paste HTTPS image URL"
                value={mediaForm.imageUrl}
                onChange={(e) =>
                  setMediaForm({ ...mediaForm, imageUrl: e.target.value })
                }
                className={INPUT_CLS}
              />
              <button
                type="submit"
                disabled={busy}
                className="px-6 py-2.5 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
              >
                Publish Photo
              </button>
            </form>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {mediaGallery.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/40 overflow-hidden"
                >
                  <img
                    src={m.imageUrl}
                    alt={m.title}
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="p-3 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#FFF6EC] truncate">{m.title}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteDoc('mediaGallery', m.id)}
                      className="text-[#F9C68D] cursor-pointer"
                      aria-label="Delete photo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: INBOX & CSV EXPORT */}
        {tab === 'inbox' && (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  downloadCsv(
                    'trinity-join-interests.csv',
                    joinInterests as unknown as Record<string, unknown>[]
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F07824] text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export Join Interests (
                {joinInterests.length})
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadCsv(
                    'trinity-partnerships.csv',
                    applications as unknown as Record<string, unknown>[]
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F07824] text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export Partnerships (
                {applications.length})
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadCsv(
                    'trinity-subscribers.csv',
                    subscribers as unknown as Record<string, unknown>[]
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#173B2C] border border-[#529B6B]/50 text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export Newsletter/Notify (
                {subscribers.length})
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#6B2209] border border-[#F07824]/30 p-6 space-y-4">
                <h3 className="font-display text-xl text-[#FFF6EC]">
                  Join Interests ({joinInterests.length})
                </h3>
                {joinInterests.map((j) => (
                  <div
                    key={j.id}
                    className="rounded-xl bg-[#4A1605] border border-[#F07824]/25 p-4 space-y-1 text-sm"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-[#FFF6EC]">{j.fullName}</strong>
                      <select
                        value={j.status}
                        onChange={(e) =>
                          handleStatusUpdate('joinInterests', j.id, e.target.value)
                        }
                        className="text-xs px-2 py-1 rounded bg-[#173B2C] text-[#FFF6EC] border border-[#529B6B]/45"
                      >
                        <option value="New">New</option>
                        <option value="Welcomed">Welcomed</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </div>
                    <p className="text-xs text-[#D7EAD9]">
                      {j.email} · {j.phone} · {j.location}
                    </p>
                    {j.hopingToFind && (
                      <p className="text-xs italic text-[#FCE3C6]">{j.hopingToFind}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#173B2C] border border-[#529B6B]/40 p-6 space-y-4">
                <h3 className="font-display text-xl text-[#FFF6EC]">
                  Partnership Enquiries ({applications.length}) &amp; Messages (
                  {messages.length})
                </h3>
                {applications.map((a) => (
                  <div
                    key={a.id}
                    className="rounded-xl bg-[#122D21] border border-[#529B6B]/30 p-4 space-y-1 text-sm"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-[#FFF6EC]">{a.fullName}</strong>
                      <span className="text-xs text-[#93D3A3] font-semibold">
                        {a.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#D7EAD9]">
                      {a.email} · {a.phone} · {a.location}
                    </p>
                    <p className="text-xs text-[#FCE3C6]">{a.message}</p>
                  </div>
                ))}
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-xl bg-[#122D21] border border-[#529B6B]/30 p-4 space-y-1 text-sm"
                  >
                    <strong className="text-[#FFF6EC]">
                      {m.fullName} ({m.inquiryType})
                    </strong>
                    <p className="text-xs text-[#D7EAD9]">{m.email}</p>
                    <p className="text-xs text-[#FCE3C6]">{m.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: VERIFICATION CHECKLIST */}
        {tab === 'verification' && (
          <div className="rounded-3xl bg-[#173B2C] border border-[#529B6B]/45 p-8 space-y-4 shadow-sm">
            <h2 className="font-display text-2xl text-[#FFF6EC]">
              Stewardship &amp; Client Verification Checklist
            </h2>
            <div className="divide-y divide-[#529B6B]/30">
              {SETUP_VERIFICATION_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="py-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <h3 className="font-semibold text-sm text-[#FFF6EC]">
                      {item.id}. {item.item}
                    </h3>
                    <p className="text-xs text-[#D7EAD9] mt-1">{item.detail}</p>
                  </div>
                  <span className="shrink-0 rounded-md bg-[#4A1605] border border-[#F07824]/35 text-[#F9C68D] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em]">
                    {item.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
