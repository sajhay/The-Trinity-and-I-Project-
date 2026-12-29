import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAILS,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  DEFAULT_ACCOUNTABILITY_RECORDS,
  DEFAULT_ANNUAL_PLANS,
  DEFAULT_PROJECTS,
  DEFAULT_READING_PLANS,
  DEFAULT_RESOURCES,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaultContent';
import type {
  AccountabilityRecord,
  AnnualPlan,
  MediaAsset,
  Project,
  ReadingPlan,
  SiteSettings,
  StudyResource,
} from '../types/cms';

export type ThemeMode = 'light' | 'dark';

interface SiteDataContextValue {
  settings: SiteSettings;
  hasRemoteSettings: boolean;
  projects: Project[];
  mediaGallery: MediaAsset[];
  annualPlans: AnnualPlan[];
  accountabilityRecords: AccountabilityRecord[];
  resources: StudyResource[];
  readingPlans: ReadingPlan[];
  loading: boolean;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  theme: ThemeMode;
  toggleTheme: () => void;
  refreshData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | undefined>(
  undefined
);

const THEME_STORAGE_KEY = 'trinity_orange_garden_theme_v2';

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [hasRemoteSettings, setHasRemoteSettings] = useState(false);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [mediaGallery, setMediaGallery] = useState<MediaAsset[]>([]);
  const [annualPlans, setAnnualPlans] = useState<AnnualPlan[]>(DEFAULT_ANNUAL_PLANS);
  const [accountabilityRecords, setAccountabilityRecords] = useState<
    AccountabilityRecord[]
  >(DEFAULT_ACCOUNTABILITY_RECORDS);
  const [resources, setResources] = useState<StudyResource[]>(DEFAULT_RESOURCES);
  const [readingPlans, setReadingPlans] = useState<ReadingPlan[]>(DEFAULT_READING_PLANS);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.emailVerified) {
        if (
          currentUser.email &&
          BOOTSTRAPPED_ADMIN_EMAILS.includes(currentUser.email.toLowerCase())
        ) {
          setIsAdmin(true);
        } else {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
            setIsAdmin(adminSnap.exists());
          } catch {
            setIsAdmin(false);
          }
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const fetchPublicData = useCallback(async (adminMode: boolean) => {
    setLoading(true);
    try {
      const settingsSnap = await getDoc(doc(db, 'siteSettings', 'main'));
      if (settingsSnap.exists()) {
        const data = settingsSnap.data() as Partial<SiteSettings>;
        // Ensure verified contact/social defaults are never blanked out by older docs
        setSettings({
          ...DEFAULT_SITE_SETTINGS,
          ...data,
          contactEmail: data.contactEmail || DEFAULT_SITE_SETTINGS.contactEmail,
          whatsappHandle: data.whatsappHandle || DEFAULT_SITE_SETTINGS.whatsappHandle,
          communityJoinUrl:
            data.communityJoinUrl || DEFAULT_SITE_SETTINGS.communityJoinUrl,
          instagramUrl: data.instagramUrl || DEFAULT_SITE_SETTINGS.instagramUrl,
          tiktokUrl: data.tiktokUrl || DEFAULT_SITE_SETTINGS.tiktokUrl,
          substackUrl: data.substackUrl || DEFAULT_SITE_SETTINGS.substackUrl,
          wednesdayTime:
            data.wednesdayTime && !data.wednesdayTime.includes('CLIENT TO SUPPLY')
              ? data.wednesdayTime
              : DEFAULT_SITE_SETTINGS.wednesdayTime,
          saturdayTime:
            data.saturdayTime && !data.saturdayTime.includes('CLIENT TO SUPPLY')
              ? data.saturdayTime
              : DEFAULT_SITE_SETTINGS.saturdayTime,
          meetingTimezone: data.meetingTimezone || DEFAULT_SITE_SETTINGS.meetingTimezone,
        });
        setHasRemoteSettings(true);
      } else {
        setSettings(DEFAULT_SITE_SETTINGS);
        setHasRemoteSettings(false);
      }

      const buildQuery = (colName: string) =>
        adminMode
          ? query(collection(db, colName), limit(100))
          : query(
              collection(db, colName),
              where('published', '==', true),
              limit(100)
            );

      const [projSnap, mediaSnap, plansSnap, accSnap, resSnap, rpSnap] =
        await Promise.all([
          getDocs(buildQuery('projects')),
          getDocs(buildQuery('mediaGallery')),
          getDocs(buildQuery('annualPlans')),
          getDocs(buildQuery('accountabilityRecords')),
          getDocs(buildQuery('resources')),
          getDocs(buildQuery('readingPlans')),
        ]);

      if (!projSnap.empty) {
        const loadedProjects = projSnap.docs
          .map((d) => ({ ...(d.data() as Omit<Project, 'id'>), id: d.id }))
          .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
        setProjects(loadedProjects);
      } else {
        setProjects(DEFAULT_PROJECTS);
      }

      setMediaGallery(
        mediaSnap.docs.map((d) => ({
          ...(d.data() as Omit<MediaAsset, 'id'>),
          id: d.id,
        }))
      );

      if (!plansSnap.empty) {
        const loadedPlans = plansSnap.docs
          .map((d) => ({ ...(d.data() as Omit<AnnualPlan, 'id'>), id: d.id }))
          .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
        setAnnualPlans(loadedPlans);
      } else {
        setAnnualPlans(DEFAULT_ANNUAL_PLANS);
      }

      if (!accSnap.empty) {
        setAccountabilityRecords(
          accSnap.docs.map((d) => ({
            ...(d.data() as Omit<AccountabilityRecord, 'id'>),
            id: d.id,
          }))
        );
      } else {
        setAccountabilityRecords(DEFAULT_ACCOUNTABILITY_RECORDS);
      }

      if (!resSnap.empty) {
        setResources(
          resSnap.docs.map((d) => ({
            ...(d.data() as Omit<StudyResource, 'id'>),
            id: d.id,
          }))
        );
      } else {
        setResources(DEFAULT_RESOURCES);
      }

      if (!rpSnap.empty) {
        setReadingPlans(
          rpSnap.docs
            .map((d) => ({ ...(d.data() as Omit<ReadingPlan, 'id'>), id: d.id }))
            .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99))
        );
      } else {
        setReadingPlans(DEFAULT_READING_PLANS);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'siteContent');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    fetchPublicData(isAdmin).catch((err) => {
      console.error('Failed loading site content:', err);
    });
  }, [authReady, isAdmin, fetchPublicData]);

  const refreshData = useCallback(async () => {
    await fetchPublicData(isAdmin);
  }, [fetchPublicData, isAdmin]);

  return (
    <SiteDataContext.Provider
      value={{
        settings,
        hasRemoteSettings,
        projects,
        mediaGallery,
        annualPlans,
        accountabilityRecords,
        resources,
        readingPlans,
        loading,
        user,
        authReady,
        isAdmin,
        theme,
        toggleTheme,
        refreshData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used within SiteDataProvider');
  }
  return ctx;
}
