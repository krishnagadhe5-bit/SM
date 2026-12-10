import { useEffect, useRef, useState } from 'react';
import { HandPhoneShowcase } from './components/HandPhoneShowcase';
import { ImpactStatsSection } from './components/ImpactStatsSection';
import { Navbar, type NavId } from './components/Navbar';
import { SolutionsSection } from './components/SolutionsSection';
import { TechnologySection } from './components/TechnologySection';

const TRACKED_SECTIONS: NavId[] = [
  'home',
  'solutions',
  'technology',
  'about',
  'contact',
];

export function App() {
  const [activeNav, setActiveNav] = useState<NavId>('home');
  const lockTimerRef = useRef<number | null>(null);
  const isManualScrollRef = useRef(false);

  useEffect(() => {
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
  }, []);

  const handleSelectSection = (id: NavId) => {
    setActiveNav(id);
    isManualScrollRef.current = true;
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
    }, 750);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F0]">
      <Navbar activeId={activeNav} onSelectSection={handleSelectSection} />
      <main className="pt-[60px]">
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
      </main>
    </div>
  );
}

export default App;
