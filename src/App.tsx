import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { DisruptionPatternsPage } from './components/pages/DisruptionPatternsPage';
import { GrandConvergencePage } from './components/pages/GrandConvergencePage';
import { HomePage } from './components/pages/HomePage';
import { ReliabilityIndexPage } from './components/pages/ReliabilityIndexPage';
import { SdeWhatPage } from './components/pages/SdeWhatPage';
import { TheoryPage } from './components/pages/TheoryPage';
import { PAGE_LABELS } from './data/keywords';
import type { PageId } from './types/discourse';

const VALID_PAGES: PageId[] = [
  'home',
  'sde-what',
  'disruption-patterns',
  'grand-convergence',
  'theory',
  'reliability-index',
  'about',
  'contact',
];

function getPageFromLocation(): PageId {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '') as PageId;
  if (!path) return 'home';
  return VALID_PAGES.includes(path) ? path : 'home';
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromLocation());
  const [selectedKeywordId, setSelectedKeywordId] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title =
      activePage === 'home'
        ? 'Self Driving Economy — Autonomous & Hybrid Agentic Discourse'
        : `${PAGE_LABELS[activePage]} — Self Driving Economy`;
  }, [activePage]);

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    const targetPath = page === 'home' ? '/' : `/${page}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const inspectConceptOnSphere = useCallback(
    (keywordId: string) => {
      setSelectedKeywordId(keywordId);
      navigate('home');
    },
    [navigate],
  );

  return (
    <div className="flex min-h-svh flex-col bg-canvas text-ink">
      <Navbar activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            selectedKeywordId={selectedKeywordId}
            onSelectKeyword={setSelectedKeywordId}
            onNavigate={navigate}
          />
        )}
        {activePage === 'sde-what' && (
          <SdeWhatPage onNavigate={navigate} onInspectConcept={inspectConceptOnSphere} />
        )}
        {activePage === 'disruption-patterns' && (
          <DisruptionPatternsPage
            onNavigate={navigate}
            onInspectConcept={inspectConceptOnSphere}
          />
        )}
        {activePage === 'grand-convergence' && (
          <GrandConvergencePage
            onNavigate={navigate}
            onInspectConcept={inspectConceptOnSphere}
          />
        )}
        {activePage === 'theory' && (
          <TheoryPage onInspectAtlasConcept={inspectConceptOnSphere} />
        )}
        {activePage === 'reliability-index' && (
          <ReliabilityIndexPage onInspectConcept={inspectConceptOnSphere} />
        )}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
