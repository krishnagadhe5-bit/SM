import { useEffect, useState } from 'react';
import { FeaturesSection } from './components/FeaturesSection';
import { HandPhoneShowcase } from './components/HandPhoneShowcase';
import { ImpactStatsSection } from './components/ImpactStatsSection';
import { Navbar, type NavId } from './components/Navbar';
import { PromiseSection } from './components/PromiseSection';
import { TeamSection } from './components/TeamSection';

const TRACKED_SECTIONS: NavId[] = [
  'home',
  'about',
  
  'features',
  'safety',
  'mechanics',
  'contact',
];

export function App() {
  const [activeNav, setActiveNav] = useState<NavId>('home');

  useEffect(() => {
    const updateActiveSection = () => {
      const triggerLine = window.innerHeight * 0.42;
      let current: NavId = 'home';

      for (const sectionId of TRACKED_SECTIONS) {
        const el = document.getElementById(sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = sectionId;
        }
      }

      // If scrolled near the bottom of the page, activate the last visible section
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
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
    };
  }, []);

  const handleSelectSection = (id: NavId) => {
    setActiveNav(id);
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
      <main>
        <div id="home" className="scroll-mt-24">
          <HandPhoneShowcase />
        </div>
        <div id="about" className="scroll-mt-24">
          <ImpactStatsSection />
          <PromiseSection />
          <TeamSection />
        </div>
        <div id="features" className="scroll-mt-24">
          <FeaturesSection />
        </div>
      </main>
    </div>
  );
}

export default App;
