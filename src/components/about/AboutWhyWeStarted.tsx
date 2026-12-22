import { Clock, MapPinOff, MessageSquareWarning, ShieldAlert } from 'lucide-react';
import { WHY_WE_STARTED_DATA, type ProblemItem } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SectionHeader } from './SectionHeader';

const PROBLEM_ICONS: Record<ProblemItem['iconKey'], typeof MapPinOff> = {
  search: MapPinOff,
  shield: ShieldAlert,
  clock: Clock,
  message: MessageSquareWarning,
};

export function AboutWhyWeStarted() {
  return (
    <section
      aria-labelledby="why-we-started-heading"
      className="w-full border-y border-[#E4EDF3] bg-[#F0F8FF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Problem Narrative */}
          <div className="lg:col-span-5">
            <RevealOnScroll direction="up">
              <div id="why-we-started-heading">
                <SectionHeader
                  label={WHY_WE_STARTED_DATA.label}
                  headingLine1={WHY_WE_STARTED_DATA.headingLine1}
                  headingLine2={WHY_WE_STARTED_DATA.headingLine2}
                />
              </div>
              <div className="mt-7 space-y-5 text-[16px] leading-[1.75] text-[#52616B] sm:text-[17px]">
                {WHY_WE_STARTED_DATA.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p className="font-semibold text-[#303838]">
                  {WHY_WE_STARTED_DATA.leadIn}
                </p>
              </div>

              <div className="mt-8 border-l-2 border-[#FC8E31] pl-5">
                <p className="font-heading text-xl font-bold text-[#084B78] sm:text-[22px]">
                  {WHY_WE_STARTED_DATA.closingStatement}
                </p>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: Structured 01-04 Editorial List (No generic cards) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#D5E5F2] border-y border-[#D5E5F2]">
              {WHY_WE_STARTED_DATA.problems.map((item, idx) => {
                const Icon = PROBLEM_ICONS[item.iconKey];
                return (
                  <RevealOnScroll key={item.number} direction="up" delayMs={idx * 70}>
                    <div className="group flex items-start gap-5 py-7 transition-colors sm:gap-7 sm:py-8">
                      <div className="flex shrink-0 items-center gap-4 pt-0.5">
                        <span className="font-heading text-sm font-bold tracking-wider text-[#FC8E31] tabular-nums">
                          {item.number}
                        </span>
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D5E5F2] bg-white text-[#0E6DAA] transition-colors duration-300 group-hover:border-[#0E6DAA] group-hover:bg-[#0E6DAA] group-hover:text-white">
                          <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-heading text-lg font-bold text-[#303838] sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-[1.7] text-[#52616B] sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
