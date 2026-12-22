import { JOURNEY_DATA } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function AboutJourney() {
  return (
    <section
      aria-labelledby="journey-heading"
      className="w-full bg-[#F0F8FF]/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Journey Narrative, Milestones & Maharashtra Map */}
          <div className="lg:col-span-5">
            <RevealOnScroll direction="up">
              <div id="journey-heading">
                <SectionHeader
                  label={JOURNEY_DATA.label}
                  headingLine1={JOURNEY_DATA.headingLine1}
                  headingLine2={JOURNEY_DATA.headingLine2}
                />
              </div>

              <div className="mt-6 space-y-4 text-[16px] leading-[1.75] text-[#52616B]">
                {JOURNEY_DATA.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {/* Verified Milestones */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                {JOURNEY_DATA.milestones.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#E4EDF3] bg-white px-5 py-4"
                  >
                    <div className="font-heading text-2xl font-extrabold text-[#0E6DAA] sm:text-[26px]">
                      {item.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold tracking-wide text-[#52616B] uppercase">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Professional Maharashtra Map with Kolhapur & Sangli */}
              <div className="mt-8 rounded-xl border border-[#E4EDF3] bg-white p-5 sm:p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.12em] text-[#0E6DAA] uppercase">
                    Maharashtra Corridor Focus
                  </span>
                  <span className="rounded bg-[#FFF5EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#FC8E31]">
                    Active Network
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 220"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Map of Maharashtra highlighting the Kolhapur and Sangli initial service corridor"
                >
                  {/* Stylized accurate Maharashtra silhouette */}
                  <path
                    d="M36 52 L68 38 L108 42 L152 36 L204 42 L256 34 L306 46 L332 68 L322 104 L298 118 L270 112 L242 126 L210 132 L180 144 L152 162 L124 174 L98 192 L76 202 L58 192 L50 158 L40 118 L32 82 Z"
                    fill="#F0F8FF"
                    stroke="#0E6DAA"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />

                  {/* Subtle reference highway corridor (Pune -> Satara -> Sangli / Kolhapur) */}
                  <path
                    d="M74 114 Q86 144 96 168 L112 174"
                    fill="none"
                    stroke="#0E6DAA"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M92 176 L114 166"
                    fill="none"
                    stroke="#0E6DAA"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Pune subtle reference dot */}
                  <circle cx="74" cy="114" r="3" fill="#0E6DAA" fillOpacity="0.45" />
                  <text
                    x="82"
                    y="117"
                    fill="#52616B"
                    fontSize="10"
                    fontFamily="Inter, sans-serif"
                  >
                    Pune
                  </text>

                  {/* Sangli Marker */}
                  <g>
                    <circle
                      cx="114"
                      cy="166"
                      r="9"
                      fill="#FC8E31"
                      fillOpacity="0.22"
                    />
                    <circle
                      cx="114"
                      cy="166"
                      r="5"
                      fill="#FC8E31"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <text
                      x="126"
                      y="169"
                      fill="#303838"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="Inter, sans-serif"
                    >
                      Sangli
                    </text>
                  </g>

                  {/* Kolhapur Marker */}
                  <g>
                    <circle
                      cx="92"
                      cy="176"
                      r="10"
                      fill="#FC8E31"
                      className="animate-pin-pulse"
                      style={{ transformOrigin: '92px 176px' }}
                    />
                    <circle
                      cx="92"
                      cy="176"
                      r="5.5"
                      fill="#FC8E31"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <text
                      x="92"
                      y="196"
                      textAnchor="middle"
                      fill="#303838"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="Inter, sans-serif"
                    >
                      Kolhapur
                    </text>
                  </g>

                  {/* Nagpur subtle reference dot */}
                  <circle cx="282" cy="64" r="3" fill="#0E6DAA" fillOpacity="0.4" />
                  <text
                    x="266"
                    y="56"
                    fill="#52616B"
                    fontSize="10"
                    fontFamily="Inter, sans-serif"
                  >
                    Nagpur
                  </text>
                </svg>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right: 5-Phase Roadmap */}
          <div className="lg:col-span-7">
            <div className="relative space-y-5 pl-6 before:absolute before:top-4 before:bottom-4 before:left-2.5 before:w-px before:bg-[#D5E5F2] sm:pl-8 sm:before:left-3">
              {JOURNEY_DATA.phases.map((item, idx) => {
                const isCompleted = item.status === 'completed';
                const isActive = item.status === 'active';

                return (
                  <RevealOnScroll key={item.phase} direction="up" delayMs={idx * 75}>
                    <div
                      className={`relative rounded-xl border bg-white p-6 transition-colors sm:p-7 ${
                        isActive
                          ? 'border-[#FC8E31] ring-1 ring-[#FC8E31]/25'
                          : 'border-[#E4EDF3]'
                      }`}
                    >
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-7 -left-[23px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[29px] ${
                          isActive
                            ? 'border-[#FC8E31] bg-[#FC8E31]'
                            : isCompleted
                              ? 'border-[#0E6DAA] bg-[#0E6DAA]'
                              : 'border-[#0E6DAA]/40 bg-white'
                        }`}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-xs font-bold tracking-[0.14em] uppercase ${
                            isActive
                              ? 'text-[#FC8E31]'
                              : isCompleted
                                ? 'text-[#0E6DAA]'
                                : 'text-[#52616B]'
                          }`}
                        >
                          {item.phase}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            isActive
                              ? 'bg-[#FFF5EB] text-[#FC8E31]'
                              : isCompleted
                                ? 'bg-[#F0F8FF] text-[#0E6DAA]'
                                : 'bg-[#F5F7F9] text-[#52616B]'
                          }`}
                        >
                          {isActive
                            ? 'Current Focus'
                            : isCompleted
                              ? 'Completed'
                              : 'Planned'}
                        </span>
                      </div>

                      <h3 className="mt-2 font-heading text-xl font-bold text-[#303838]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.7] text-[#52616B]">
                        {item.description}
                      </p>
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
