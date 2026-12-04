import { User } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  accent: 'blue' | 'orange';
  // Replace undefined with your imported image path when ready
  image?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'member-1',
    name: 'Guruprasad Baburav Godamgave',
    role: 'CEO',
    accent: 'blue',
    image: undefined,
  },
  {
    id: 'member-2',
    name: 'Krushna Jalindar Gadhe',
    role: 'CTO',
    accent: 'orange',
    image: undefined,
  },
  {
    id: 'member-3',
    name: 'Soham Kishor Zade',
    role: 'CAIO',
    accent: 'blue',
    image: undefined,
  },
  {
    id: 'member-4',
    name: 'Vaishnav Dipak Musmade',
    role: 'CMO',
    accent: 'orange',
    image: undefined,
  },
  {
    id: 'member-5',
    name: 'Aniket Kailas Salunke',
    role: 'CBO',
    accent: 'blue',
    image: undefined,
  },
];

export function TeamSection() {
  return (
    <section
      aria-labelledby="team-heading"
      className="w-full bg-[#FAF9F0] px-4 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Section Header */}
        <RevealOnScroll direction="up" delayMs={0}>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#EAF3FF] px-4 py-1 text-xs font-semibold tracking-wide text-[#0C66B0] uppercase ring-1 ring-[#D4E6FF]">
              Leadership &amp; Core Team
            </span>
            <h2
              id="team-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-[#102236] sm:text-4xl lg:text-[42px]"
            >
              Meet the people{' '}
              <span className="text-[#0C66B0]">powering</span>{' '}
              <span className="text-[#F58220]">safer roads!</span>
            </h2>
          </div>
        </RevealOnScroll>

        {/* 5-Card Modern Asymmetric Grid (Non-Circular Frames) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {TEAM_MEMBERS.map((member, index) => {
            const isBlue = member.accent === 'blue';
            return (
              <RevealOnScroll
                key={member.id}
                direction="up"
                delayMs={100 + index * 90}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-4 shadow-[0_10px_30px_rgba(16,34,54,0.06)] ring-1 ring-[#102236]/8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_44px_rgba(12,102,176,0.14)]">
                  {/* Top Subtle Accent Strip */}
                  <div
                    className={`mb-3.5 h-1.5 w-14 rounded-full transition-all duration-300 group-hover:w-24 ${
                      isBlue ? 'bg-[#0C66B0]' : 'bg-[#F58220]'
                    }`}
                  />

                  {/* Asymmetric Architectural Blank Photo Frame */}
                  <div
                    className={`relative flex aspect-[4/4] w-full items-center justify-center overflow-hidden rounded-tl-[36px] rounded-tr-2xl rounded-br-[36px] rounded-bl-2xl border border-dashed transition-colors ${
                      isBlue
                        ? 'border-[#0C66B0]/30 bg-gradient-to-br from-[#EAF3FF] via-[#F5F9FF] to-white'
                        : 'border-[#F58220]/35 bg-gradient-to-br from-[#FFF4EA] via-[#FFF9F4] to-white'
                    }`}
                  >
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 text-center">
                        <span
                          className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xs ring-1 ${
                            isBlue
                              ? 'text-[#0C66B0]/60 ring-[#0C66B0]/15'
                              : 'text-[#F58220]/65 ring-[#F58220]/20'
                          }`}
                        >
                          <User className="h-8 w-8 stroke-[1.6]" />
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Name & Role */}
                  <div className="mt-5 px-1 pb-1 text-center">
                    <h3 className="text-base font-bold tracking-tight text-[#102236]">
                      {member.name}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-semibold ${
                        isBlue ? 'text-[#0C66B0]' : 'text-[#F58220]'
                      }`}
                    >
                      {member.role}
                    </p>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
