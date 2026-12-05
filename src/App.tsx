import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { DisruptionConvergencePage } from './components/pages/DisruptionConvergencePage';
import { HomePage } from './components/pages/HomePage';
import { PillarEssayPage } from './components/pages/PillarEssayPage';
import { ReliabilityIndexPage } from './components/pages/ReliabilityIndexPage';
import { SdeWhatPage } from './components/pages/SdeWhatPage';
import { TheoryPage } from './components/pages/TheoryPage';
import { LEGACY_PAGE_TO_PATH, getRouteMeta } from './routes/manifest';
import type { PageId } from './types/discourse';

function TheoryRouteView({
  onInspectAtlasConcept,
}: {
  onInspectAtlasConcept: (keywordId: string) => void;
}) {
  const [searchParams] = useSearchParams();
  const nodeParam = searchParams.get('node');
  return (
    <TheoryPage
      key={nodeParam ?? 'default'}
      initialNodeId={nodeParam}
      onInspectAtlasConcept={onInspectAtlasConcept}
    />
  );
}

export function App() {
  const location = useLocation();
  const routerNavigate = useNavigate();
  const [selectedKeywordId, setSelectedKeywordId] = useState<string | null>(null);

  // Synchronize document title & scroll to top on pathname change (preserve deep-linked hash anchors)
  useEffect(() => {
    const meta = getRouteMeta(location.pathname);
    document.title =
      meta.path === '/'
        ? meta.title
        : `${meta.title} — Self Driving Economy`;
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  const navigateLegacyPage = useCallback(
    (page: PageId) => {
      const targetPath = LEGACY_PAGE_TO_PATH[page] ?? '/';
      routerNavigate(targetPath);
    },
    [routerNavigate],
  );

  const inspectConceptOnSphere = useCallback(
    (keywordId: string) => {
      setSelectedKeywordId(keywordId);
      routerNavigate('/');
    },
    [routerNavigate],
  );

  return (
    <div className="flex min-h-svh flex-col bg-canvas text-ink">
      <Header />

      <main className="flex-1">
        <Routes>
          {/* Pillar 1: Home */}
          <Route
            path="/"
            element={
              <HomePage
                selectedKeywordId={selectedKeywordId}
                onSelectKeyword={setSelectedKeywordId}
                onNavigate={navigateLegacyPage}
              />
            }
          />

          {/* Pillar 2: The Thesis (SDE) */}
          <Route
            path="/thesis"
            element={
              <SdeWhatPage
                onNavigate={navigateLegacyPage}
                onInspectConcept={inspectConceptOnSphere}
              />
            }
          />

          {/* Pillar 3: Disruption and Convergence + Limits Sub-Pages */}
          <Route
            path="/disruption-convergence"
            element={<DisruptionConvergencePage onInspectConcept={inspectConceptOnSphere} />}
          />
          <Route
            path="/disruption-convergence/limits-of-information-processing"
            element={
              <PillarEssayPage
                routePath="/disruption-convergence/limits-of-information-processing"
                onInspectAtlasConcept={inspectConceptOnSphere}
              />
            }
          />
          <Route
            path="/disruption-convergence/limits-of-computation"
            element={
              <PillarEssayPage
                routePath="/disruption-convergence/limits-of-computation"
                onInspectAtlasConcept={inspectConceptOnSphere}
              />
            }
          />

          {/* Pillar 4: Theory: Scholarship Traditions & Thought of Intelligence */}
          <Route
            path="/theory"
            element={<TheoryRouteView onInspectAtlasConcept={inspectConceptOnSphere} />}
          />

          {/* Pillar 5: Future and Progress + Nested Growth vs Progress Sub-Pages */}
          <Route
            path="/future-progress"
            element={
              <PillarEssayPage
                routePath="/future-progress"
                onInspectAtlasConcept={inspectConceptOnSphere}
              />
            }
          />
          <Route
            path="/future-progress/progress-ultimatum"
            element={
              <PillarEssayPage
                routePath="/future-progress/progress-ultimatum"
                onInspectAtlasConcept={inspectConceptOnSphere}
              />
            }
          />
          <Route
            path="/future-progress/growth-vs-progress"
            element={
              <PillarEssayPage
                routePath="/future-progress/growth-vs-progress"
                onInspectAtlasConcept={inspectConceptOnSphere}
              />
            }
          />
          <Route
            path="/future-progress/growth-vs-progress/necessary-or-optional"
            element={
              <PillarEssayPage
                routePath="/future-progress/growth-vs-progress/necessary-or-optional"
                onInspectAtlasConcept={inspectConceptOnSphere}
              />
            }
          />
          <Route
            path="/future-progress/growth-vs-progress/alternatives"
            element={
              <PillarEssayPage
                routePath="/future-progress/growth-vs-progress/alternatives"
                onInspectAtlasConcept={inspectConceptOnSphere}
              />
            }
          />
          <Route
            path="/future-progress/growth-vs-progress/end-or-means"
            element={
              <PillarEssayPage
                routePath="/future-progress/growth-vs-progress/end-or-means"
                onInspectAtlasConcept={inspectConceptOnSphere}
              />
            }
          />

          {/* Pillar 7: About & Supporting Utility Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/reliability-index"
            element={<ReliabilityIndexPage onInspectConcept={inspectConceptOnSphere} />}
          />

          {/* Seamless Redirects from Legacy Route Slugs */}
          <Route path="/sde-what" element={<Navigate to="/thesis" replace />} />
          <Route
            path="/disruption-patterns"
            element={<Navigate to="/disruption-convergence" replace />}
          />
          <Route
            path="/grand-convergence"
            element={<Navigate to="/disruption-convergence" replace />}
          />

          {/* Fallback to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
