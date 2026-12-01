/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AppDashboardPlaceholder } from './components/AppDashboardPlaceholder';
import { ContactSection } from './components/ContactSection';
import { DifferenceSection } from './components/DifferenceSection';
import { FaqSection } from './components/FaqSection';
import { FindBuyersSection } from './components/FindBuyersSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalPage } from './components/LegalPage';
import { LoginPage } from './components/LoginPage';
import { Navbar } from './components/Navbar';
import { PlatformSection } from './components/PlatformSection';
import { ProblemSection } from './components/ProblemSection';
import { SampleDataSection } from './components/SampleDataSection';
import { ServicesSection } from './components/ServicesSection';
import { SourcingAfricaSection } from './components/SourcingAfricaSection';
import { WhoItsForSection } from './components/WhoItsForSection';
import { getStoredSession } from './services/authService';

function normalizePath(pathname: string): string {
  if (pathname === '/login' || pathname === '/app' || pathname === '/privacy' || pathname === '/terms') {
    return pathname;
  }
  return '/';
}

export default function App() {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));

  const navigate = useCallback((nextPath: string) => {
    const clean = normalizePath(nextPath);
    if (window.location.pathname !== clean) {
      window.history.pushState({}, '', clean);
    }
    setPath(clean);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (path !== '/') {
        window.history.pushState({}, '', `/#${sectionId}`);
        setPath('/');
        requestAnimationFrame(() => {
          setTimeout(() => {
            const target = document.getElementById(sectionId);
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 50);
        });
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [path]
  );

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (path === '/app' && !getStoredSession()) {
      navigate('/login');
    }
  }, [path, navigate]);

  useEffect(() => {
    if (path === '/' && window.location.hash) {
      const id = window.location.hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }, [path]);

  if (path === '/login') {
    return (
      <LoginPage
        onNavigate={navigate}
        onRequestAccess={() => scrollToSection('contact')}
      />
    );
  }

  if (path === '/app') {
    return <AppDashboardPlaceholder onNavigate={navigate} />;
  }

  if (path === '/privacy') {
    return <LegalPage type="privacy" onNavigate={navigate} />;
  }

  if (path === '/terms') {
    return <LegalPage type="terms" onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4A5160]">
      <Navbar onNavigate={navigate} onScrollToSection={scrollToSection} />
      <main className="flex-1">
        <HeroSection onNavigate={navigate} onScrollToSection={scrollToSection} />
        <ProblemSection />
        <ServicesSection />
        <PlatformSection />
        <SampleDataSection />
        <DifferenceSection />
        <FindBuyersSection />
        <SourcingAfricaSection />
        <WhoItsForSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer onNavigate={navigate} onScrollToSection={scrollToSection} />
    </div>
  );
}
