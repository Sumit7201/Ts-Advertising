import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Route-based code splitting so each page loads only the JS it needs
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const QuoteModal = lazy(() =>
  import('./components/ActionModals').then((m) => ({ default: m.QuoteModal }))
);
const CallModal = lazy(() =>
  import('./components/ActionModals').then((m) => ({ default: m.CallModal }))
);
const ShowreelModal = lazy(() =>
  import('./components/ActionModals').then((m) => ({ default: m.ShowreelModal }))
);
const ProjectModal = lazy(() =>
  import('./components/ActionModals').then((m) => ({ default: m.ProjectModal }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function PageFallback() {
  return <div className="min-h-[60vh] bg-white" aria-busy="true" />;
}

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [callOpen, setCallOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-brand-body">
      <ScrollToTop />
      <Header
        onOpenQuote={() => setQuoteOpen(true)}
        onOpenCall={() => setCallOpen(true)}
      />

      <main className="flex-1 w-full min-w-0">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenQuote={() => setQuoteOpen(true)}
                  onOpenShowreel={() => setShowreelOpen(true)}
                  onOpenProject={setActiveProject}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onOpenQuote={() => setQuoteOpen(true)} />}
            />
            <Route
              path="/services"
              element={<ServicesPage onOpenQuote={() => setQuoteOpen(true)} />}
            />
            <Route
              path="/portfolio"
              element={
                <PortfolioPage
                  onOpenProject={setActiveProject}
                  onOpenQuote={() => setQuoteOpen(true)}
                />
              }
            />
            <Route
              path="/contact"
              element={<ContactPage onOpenQuote={() => setQuoteOpen(true)} />}
            />
            <Route
              path="*"
              element={
                <HomePage
                  onOpenQuote={() => setQuoteOpen(true)}
                  onOpenShowreel={() => setShowreelOpen(true)}
                  onOpenProject={setActiveProject}
                />
              }
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {quoteOpen && (
        <Suspense fallback={null}>
          <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
        </Suspense>
      )}
      {callOpen && (
        <Suspense fallback={null}>
          <CallModal open={callOpen} onClose={() => setCallOpen(false)} />
        </Suspense>
      )}
      {showreelOpen && (
        <Suspense fallback={null}>
          <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
        </Suspense>
      )}
      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
            onRequestQuote={() => setQuoteOpen(true)}
          />
        </Suspense>
      )}
    </div>
  );
}
