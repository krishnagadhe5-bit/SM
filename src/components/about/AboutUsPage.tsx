import { AboutFaq } from './AboutFaq';
import { AboutFinalCta } from './AboutFinalCta';
import { AboutFounders } from './AboutFounders';
import { AboutHero } from './AboutHero';
import { AboutJourney } from './AboutJourney';
import { AboutMission } from './AboutMission';
import { AboutSolution } from './AboutSolution';
import { AboutTrustStandard } from './AboutTrustStandard';
import { AboutVision } from './AboutVision';
import { AboutWhoWeAre } from './AboutWhoWeAre';
import { AboutWhyWeStarted } from './AboutWhyWeStarted';

interface AboutUsPageProps {
  onSelectCtaAction: (action: 'driver' | 'mechanic' | 'partner') => void;
}

export function AboutUsPage({ onSelectCtaAction }: AboutUsPageProps) {
  return (
    <div className="w-full bg-white text-[#303838]">
      <AboutHero />
      <AboutWhoWeAre />
      <AboutWhyWeStarted />
      <AboutSolution />
      <AboutTrustStandard />
      <AboutMission />
      <AboutVision />
      <AboutJourney />
      <AboutFounders />
      <AboutFaq />
      <AboutFinalCta onSelectAction={onSelectCtaAction} />
    </div>
  );
}
