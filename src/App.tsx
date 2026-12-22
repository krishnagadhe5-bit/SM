import { useEffect, useRef, useState } from 'react';
import { AboutUsPage } from './components/about/AboutUsPage';
import { Footer } from './components/Footer';
import { HandPhoneShowcase } from './components/HandPhoneShowcase';
import { ImpactStatsSection } from './components/ImpactStatsSection';
import { Navbar, type NavId } from './components/Navbar';
import { SolutionsSection } from './components/SolutionsSection';
import { TechnologySection } from './components/TechnologySection';
import { ABOUT_SEO } from './data/aboutData';

const TRACKED_SECTIONS: NavId[] = [
  'home',
  'solutions',
  'technology',
  'about',
  'contact',
];

const DEFAULT_SEO = {
  title: 'SaarthiMitra — 24/7 Roadside Assistance, Highway SOS & Mechanic Help',
  description:
    'SaarthiMitra provides 24/7 roadside assistance, instant highway SOS, verified mechanic locator, mobile tyre puncture repair, and towing help across India.',
};

function isAboutRoute(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === '/about-us';
}

export function App() {
  const [standaloneAbout, setStandaloneAbout] = useState<boolean>(() =>
    isAboutRoute(window.location.pathname),
  );
  const [activeNav, setActiveNav] = useState<NavId>(() =>
    isAboutRoute(window.location.pathname) ? 'about' : 'home',
  );
  const lockTimerRef = useRef<number | null>(null);
  const isManualScrollRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      const aboutOnly = isAboutRoute(window.location.pathname);
      setStandaloneAbout(aboutOnly);
      setActiveNav(aboutOnly ? 'about' : 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update SEO title and meta description dynamically for About Us
  useEffect(() => {
    const isAboutActive =
      standaloneAbout || activeNav === 'about' || activeNav === 'contact';
    document.title = isAboutActive ? ABOUT_SEO.title : DEFAULT_SEO.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        isAboutActive ? ABOUT_SEO.description : DEFAULT_SEO.description,
      );
    }
  }, [standaloneAbout, activeNav]);

  useEffect(() => {
    if (standaloneAbout) return;

    const updateActiveSection = () => {
      if (isManualScrollRef.current) return;

      const triggerLine = window.innerHeight * 0.55;
      let current: NavId = 'home';

      for (const sectionId of TRACKED_SECTIONS) {
        const el = document.getElementById(sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = sectionId;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        for (let i = TRACKED_SECTIONS.length - 1; i >= 0; i--) {
          if (document.getElementById(TRACKED_SECTIONS[i])) {
            current = TRACKED_SECTIONS[i];
            break;
          }
        }
      }

      setActiveNav(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, [standaloneAbout]);

  const scrollToElement = (id: NavId | 'how-it-works' | 'our-vision') => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSection = (id: NavId) => {
    setActiveNav(id);
    isManualScrollRef.current = true;
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
    }, 750);

    if (standaloneAbout && (id === 'home' || id === 'solutions' || id === 'technology')) {
      window.history.pushState({}, '', '/');
      setStandaloneAbout(false);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          scrollToElement(id);
        });
      });
      return;
    }

    if (standaloneAbout && id === 'about') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    scrollToElement(id);
  };

  const handleCtaAction = (action: 'driver' | 'mechanic' | 'partner') => {
    if (action === 'driver') {
      handleSelectSection('solutions');
      return;
    }
    if (action === 'mechanic') {
      handleSelectSection('technology');
      return;
    }
    window.location.href =
      'mailto:support@saarthimitra.in?subject=Partnership%20Inquiry%20-%20SaarthiMitra';
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F0]">
      <Navbar activeId={activeNav} onSelectSection={handleSelectSection} />
      <main className="pt-[60px]">
        {!standaloneAbout && (
          <>
            <div id="home" className="scroll-mt-24">
              <HandPhoneShowcase />
              <ImpactStatsSection />
            </div>
            <div id="solutions" className="scroll-mt-24">
              <SolutionsSection />
            </div>
            <div id="technology" className="scroll-mt-24">
              <TechnologySection />
            </div>
          </>
        )}
        <div id="about" className="scroll-mt-[60px]">
          <AboutUsPage onSelectCtaAction={handleCtaAction} />
        </div>
      </main>
      <Footer onSelectSection={handleSelectSection} />
    </div>
  );
}

export default App;
