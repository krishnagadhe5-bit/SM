import { BellRing, CheckCircle2, FileWarning, Navigation } from 'lucide-react';
import { SOLUTION_DATA, type SolutionStep } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SectionHeader } from './SectionHeader';

const STEP_ICONS: Record<SolutionStep['iconKey'], typeof FileWarning> = {
  report: FileWarning,
  notify: BellRing,
  accept: Navigation,
  road: CheckCircle2,
};

export function AboutSolution() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="solution-heading"
      className="w-full scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" id="solution-heading">
            <RevealOnScroll direction="up">
              <SectionHeader
                label={SOLUTION_DATA.label}
                headingLine1={SOLUTION_DATA.headingLine1}
                headingLine2={SOLUTION_DATA.headingLine2}
              />
            </RevealOnScroll>
          </div>
          <div className="lg:col-span-5">
            <RevealOnScroll direction="up" delayMs={80}>
              <div className="space-y-3 text-[16px] leading-[1.7] text-[#52616B]">
                {SOLUTION_DATA.description.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Desktop Horizontal Journey + Mobile Vertical Timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Desktop animated dotted route line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-[12%] left-[12%] hidden lg:block"
          >
            <svg
              className="h-4 w-full overflow-visible"
              viewBox="0 0 900 16"
              fill="none"
              preserveAspectRatio="none"
            >
              <line
                x1="0"
                y1="8"
                x2="900"
                y2="8"
                stroke="#E4EDF3"
                strokeWidth="2"
              />
              <line
                x1="0"
                y1="8"
                x2="900"
                y2="8"
                stroke="#0E6DAA"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="animate-route-flow"
              />
            </svg>
          </div>

          {/* Mobile vertical route line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-8 bottom-8 left-7 w-px border-l-2 border-dashed border-[#0E6DAA]/40 lg:hidden"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {SOLUTION_DATA.steps.map((item, idx) => {
              const Icon = STEP_ICONS[item.iconKey];
              const isOrange = idx % 2 === 1;
              return (
                <RevealOnScroll
                  key={item.step}
                  direction="up"
                  delayMs={idx * 90}
                  className="relative flex gap-5 lg:block"
                >
                  {/* Step Node */}
                  <div className="relative z-10 flex shrink-0 items-center lg:mb-6">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full border-2 bg-white transition-transform duration-300 ${
                        isOrange
                          ? 'border-[#FC8E31] text-[#FC8E31]'
                          : 'border-[#0E6DAA] text-[#0E6DAA]'
                      }`}
                    >
                      <Icon className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="pt-1 lg:pt-0">
                    <span
                      className={`inline-block text-xs font-bold tracking-[0.14em] uppercase ${
                        isOrange ? 'text-[#FC8E31]' : 'text-[#0E6DAA]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-bold text-[#303838]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.7] text-[#52616B]">
                      {item.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>

        {/* Supported Vehicle Scope Strip */}
        <RevealOnScroll direction="up" delayMs={120}>
          <div className="mt-16 rounded-xl border border-[#E4EDF3] bg-[#F0F8FF]/70 px-6 py-6 sm:px-8">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#0E6DAA] uppercase">
                  Supported Vehicle Segments
                </p>
                <p className="mt-1 text-sm text-[#52616B]">
                  {SOLUTION_DATA.exclusionNote}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {SOLUTION_DATA.supportedCategories.map((category) => (
                  <span
                    key={category}
                    className="rounded-md border border-[#E4EDF3] bg-white px-3 py-1.5 text-xs font-semibold text-[#303838]"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
