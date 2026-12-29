import { MotionConfig } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { SiteDataProvider } from './context/SiteDataContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BibleStudyPage } from './pages/BibleStudyPage';
import { CommunityPage } from './pages/CommunityPage';
import { ContactJoinPage } from './pages/ContactJoinPage';
import { HomePage } from './pages/HomePage';
import { ImpactPage } from './pages/ImpactPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';
import { LoveBeyondBarsPage } from './pages/LoveBeyondBarsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PartnerPage } from './pages/PartnerPage';
import { Plans2027Page } from './pages/Plans2027Page';
import { ProjectsPage } from './pages/ProjectsPage';
import { StoriesResourcesPage } from './pages/StoriesResourcesPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <SiteDataProvider>
          <BrowserRouter>
            <Routes>
            <Route path="/" element={<Layout />}>
              {/* Primary 10 Master Website Brief Routes */}
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="community" element={<CommunityPage />} />
              <Route path="bible-study" element={<BibleStudyPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route
                path="projects/love-beyond-bars"
                element={<LoveBeyondBarsPage />}
              />
              <Route path="impact" element={<ImpactPage />} />
              <Route path="2027" element={<Plans2027Page />} />
              <Route path="partner" element={<PartnerPage />} />
              <Route path="stories" element={<StoriesResourcesPage />} />
              <Route path="contact" element={<ContactJoinPage />} />

              {/* Legal & Stewardship Console */}
              <Route path="privacy" element={<PrivacyPage />} />
              <Route path="terms" element={<TermsPage />} />
              <Route path="admin" element={<AdminPage />} />

              {/* Clean redirects from legacy URLs so bookmarks never break */}
              <Route
                path="gatherings"
                element={<Navigate to="/community" replace />}
              />
              <Route
                path="journey"
                element={<Navigate to="/bible-study" replace />}
              />
              <Route
                path="reading-plans"
                element={<Navigate to="/bible-study" replace />}
              />
              <Route
                path="love-beyond-bars"
                element={<Navigate to="/projects/love-beyond-bars" replace />}
              />
              <Route
                path="transparency"
                element={<Navigate to="/impact" replace />}
              />
              <Route
                path="accountability"
                element={<Navigate to="/impact" replace />}
              />
              <Route
                path="connect"
                element={<Navigate to="/stories" replace />}
              />
              <Route
                path="resources"
                element={<Navigate to="/stories" replace />}
              />
              <Route
                path="join"
                element={<Navigate to="/contact" replace />}
              />
              <Route
                path="purpose"
                element={<Navigate to="/about" replace />}
              />
              <Route
                path="values"
                element={<Navigate to="/about" replace />}
              />
              <Route
                path="annual-plans"
                element={<Navigate to="/2027" replace />}
              />
              <Route
                path="merch"
                element={<Navigate to="/2027" replace />}
              />

              <Route path="*" element={<NotFoundPage />} />
            </Route>
            </Routes>
          </BrowserRouter>
        </SiteDataProvider>
      </ErrorBoundary>
    </MotionConfig>
  );
}
