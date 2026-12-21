import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { QuoteModal, CallModal, ShowreelModal, ProjectModal } from './components/ActionModals';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [callOpen, setCallOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-white text-brand-body">
      <ScrollToTop />
      <Header
        onOpenQuote={() => setQuoteOpen(true)}
        onOpenCall={() => setCallOpen(true)}
      />

      <main className="flex-1">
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
      </main>

      <Footer />

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      <CallModal open={callOpen} onClose={() => setCallOpen(false)} />
      <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestQuote={() => setQuoteOpen(true)}
      />
    </div>
  );
}
