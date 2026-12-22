import missionMechanicImg from '../../assets/about-mission-mechanic.jpg';
import { MISSION_DATA } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function AboutMission() {
  return (
    <section
      aria-labelledby="mission-heading"
      className="w-full border-t border-[#E4EDF3] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Mission Narrative & Highlighted Statement */}
          <div className="lg:col-span-6">
            <RevealOnScroll direction="up">
              <div id="mission-heading">
                <SectionHeader
                  label={MISSION_DATA.label}
                  headingLine1={MISSION_DATA.headingLine1}
                  headingLine2={MISSION_DATA.headingLine2}
                />
              </div>

              <div className="mt-7 space-y-5 text-[16px] leading-[1.78] text-[#52616B] sm:text-[17px]">
                {MISSION_DATA.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 border-l-2 border-[#0E6DAA] pl-5">
                <p className="font-heading text-2xl leading-[1.35] font-extrabold tracking-tight sm:text-[28px]">
                  {MISSION_DATA.highlights.map((item) => {
                    const colorClass =
                      item.tone === 'blue'
                        ? 'text-[#0E6DAA]'
                        : item.tone === 'orange'
                          ? 'text-[#FC8E31]'
                          : 'text-[#303838]';
                    return (
                      <span key={item.text} className={`block ${colorClass}`}>
                        {item.text}
                      </span>
                    );
                  })}
                </p>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right: Authentic Photograph of Mechanic Working on a Vehicle */}
          <div className="lg:col-span-6">
            <RevealOnScroll direction="right" delayMs={100}>
              <div className="overflow-hidden rounded-2xl border border-[#E4EDF3] bg-[#F0F8FF]">
                <img
                  src={missionMechanicImg}
                  alt="Indian automobile mechanic inspecting and repairing a vehicle engine on a roadside call"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
