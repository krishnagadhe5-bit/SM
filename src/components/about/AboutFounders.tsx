import { useState } from 'react';
import { User } from 'lucide-react';
import { FOUNDERS_DATA } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';

export function AboutFounders() {
  const visibleFounders = FOUNDERS_DATA.members.filter(
    (member) => member.isComplete && member.name && member.designation,
  );

  // Default active card is the center member (Soham Kishor Zade), matching the reference layout
  const [activeId, setActiveId] = useState<string>(
    visibleFounders[2]?.id ?? visibleFounders[0]?.id ?? '',
  );

  if (visibleFounders.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="founders-heading"
      className="w-full border-t border-[#E4EDF3] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Centered Pill Badge + Multi-tone Heading */}
        <RevealOnScroll direction="up">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center rounded-full border border-[#D4E6F8] bg-[#F0F8FF] px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#0E6DAA] uppercase">
              {FOUNDERS_DATA.label}
            </div>

            <h2
              id="founders-heading"
              className="mt-5 font-heading text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#303838] sm:text-[42px] lg:text-[48px]"
            >
              {FOUNDERS_DATA.headingPrefix}{' '}
              <span className="text-[#0E6DAA]">{FOUNDERS_DATA.headingBlue}</span>{' '}
              <span className="text-[#FC8E31]">{FOUNDERS_DATA.headingOrange}</span>
            </h2>
          </div>
        </RevealOnScroll>

        {/* 5-Card Interactive Spotlight Row */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 sm:mt-14 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:items-center lg:gap-4 xl:gap-5">
          {visibleFounders.map((member, idx) => {
            const isActive = activeId === member.id;
            const isOrange = member.accent === 'orange';

            return (
              <RevealOnScroll
                key={member.id}
                direction="up"
                delayMs={idx * 65}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => setActiveId(member.id)}
                  aria-pressed={isActive}
                  className={`group flex h-full w-full cursor-pointer flex-col rounded-2xl border bg-white p-3.5 text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6DAA] ${
                    isActive
                      ? `z-10 -translate-y-1 shadow-[0_20px_44px_rgba(8,75,120,0.14)] lg:-translate-y-1.5 lg:scale-[1.03] ${
                          isOrange ? 'border-[#FC8E31]' : 'border-[#0E6DAA]/60'
                        }`
                      : 'border-[#E4EDF3] shadow-[0_6px_20px_rgba(8,75,120,0.05)] hover:-translate-y-1 hover:border-[#0E6DAA]/35 hover:shadow-[0_12px_28px_rgba(8,75,120,0.10)]'
                  }`}
                >
                  {/* Top Accent Pill Bar */}
                  <div className="mb-3 flex items-center justify-start px-0.5">
                    <span
                      aria-hidden="true"
                      className={`h-1 rounded-full transition-all duration-300 ${
                        isActive ? 'w-12' : 'w-8 group-hover:w-10'
                      } ${isOrange ? 'bg-[#FC8E31]' : 'bg-[#0E6DAA]'}`}
                    />
                  </div>

                  {/* Portrait or Empty Placeholder Frame */}
                  <div
                    className={`relative flex aspect-[3/4] w-full items-end justify-center overflow-hidden rounded-xl border transition-colors duration-300 ${
                      member.portraitUrl
                        ? 'border-[#E4EDF3] bg-white'
                        : isOrange
                          ? 'items-center border-[#FC8E31]/15 bg-[#FFF5EB]/80'
                          : 'items-center border-[#0E6DAA]/15 bg-[#F0F8FF]/90'
                    }`}
                  >
                    {member.portraitUrl ? (
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                        <img
                          src={member.portraitUrl}
                          alt={`${member.name} — ${member.designation}`}
                          loading="lazy"
                          className={`h-full w-full ${
                            member.portraitClassName ?? 'object-contain object-bottom'
                          }`}
                        />
                      </div>
                    ) : (
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border bg-white/90 shadow-xs transition-transform duration-300 group-hover:scale-105 ${
                          isOrange
                            ? 'border-[#FC8E31]/25 text-[#FC8E31]'
                            : 'border-[#0E6DAA]/25 text-[#0E6DAA]'
                        }`}
                      >
                        <User className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  {/* Name & Designation */}
                  <div className="flex min-h-[72px] flex-1 flex-col justify-center px-1 pt-4 pb-2">
                    <h3 className="font-heading text-[15px] leading-snug font-bold text-[#303838] sm:text-base">
                      {member.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-xs font-bold tracking-[0.08em] uppercase ${
                        isOrange ? 'text-[#FC8E31]' : 'text-[#0E6DAA]'
                      }`}
                    >
                      {member.designation}
                    </p>
                  </div>
                </button>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
