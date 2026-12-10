import { useState } from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Code2,
  Database,
  LayoutDashboard,
  MapPin,
  Server,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface TechPillar {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  technologies: string[];
  icon: typeof Smartphone;
  accent: 'blue' | 'orange';
}

const TECH_PILLARS: TechPillar[] = [
  {
    id: 'mobile',
    title: 'Mobile Application',
    shortTitle: 'Mobile App',
    tagline: 'Technology that stays with every journey.',
    description:
      'Our mobile application provides dedicated experiences for truck drivers and mechanics, bringing essential roadside assistance features directly to their smartphones.',
    technologies: [
      'React Native',
      'Expo',
      'TypeScript',
      'Expo Router',
      'React Navigation',
      'React Native Maps',
    ],
    icon: Smartphone,
    accent: 'blue',
  },
  {
    id: 'backend',
    title: 'Backend & API Infrastructure',
    shortTitle: 'Backend & API',
    tagline: 'The engine connecting everything.',
    description:
      'Our backend infrastructure connects the mobile application with the administration platform, managing user registrations, emergency requests, mechanic verification, and service updates.',
    technologies: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'PostgreSQL',
      'Supabase',
    ],
    icon: Server,
    accent: 'orange',
  },
  {
    id: 'admin',
    title: 'Web Dashboard & Administration',
    shortTitle: 'Web Dashboard',
    tagline: 'Complete operational visibility.',
    description:
      'Our centralized administration dashboard helps the SaarthiMitra team manage drivers, mechanics, emergency requests, verification, complaints, reviews, and service activities.',
    technologies: [
      'React.js',
      'Vite',
      'TypeScript',
      'Tailwind CSS',
      'React Router',
      'Recharts',
      'Leaflet Maps',
    ],
    icon: LayoutDashboard,
    accent: 'blue',
  },
  {
    id: 'location',
    title: 'Location Intelligence',
    shortTitle: 'Location',
    tagline: 'Help is closer than you think.',
    description:
      'Location-based capabilities help identify relevant roadside assistance opportunities and connect emergency requests with available mechanics within their service distance.',
    technologies: [
      'GPS Location',
      'Expo Location',
      'React Native Maps',
      'Leaflet',
      'OpenStreetMap',
    ],
    icon: MapPin,
    accent: 'orange',
  },
  {
    id: 'security',
    title: 'Security & Data Management',
    shortTitle: 'Data & Security',
    tagline: 'Protecting every connection.',
    description:
      'Our platform uses structured data management and secure application practices to support user registrations, administrative access, and roadside assistance operations.',
    technologies: [
      'Supabase',
      'PostgreSQL',
      'Secure Storage',
      'API-based Communication',
    ],
    icon: ShieldCheck,
    accent: 'blue',
  },
];

const ECOSYSTEM_STEPS = [
  {
    step: '01',
    process: 'Driver App',
    description: 'Driver registers and accesses roadside assistance.',
    icon: Smartphone,
  },
  {
    step: '02',
    process: 'Emergency Request',
    description: 'Driver submits an SOS request.',
    icon: Activity,
  },
  {
    step: '03',
    process: 'Backend Processing',
    description: 'Backend processes and manages the request.',
    icon: Server,
  },
  {
    step: '04',
    process: 'Mechanic Connection',
    description: 'Eligible mechanics can view and accept requests.',
    icon: Wrench,
  },
  {
    step: '05',
    process: 'Admin Monitoring',
    description: 'Admin monitors requests and service progress.',
    icon: LayoutDashboard,
  },
];

const TECH_CATEGORIES = [
  {
    category: 'Mobile Development',
    technologies: ['React Native', 'Expo'],
    icon: Smartphone,
    accent: 'blue' as const,
  },
  {
    category: 'Frontend Development',
    technologies: ['React.js', 'TypeScript', 'Vite'],
    icon: Code2,
    accent: 'orange' as const,
  },
  {
    category: 'Backend Development',
    technologies: ['Node.js', 'Express.js'],
    icon: Server,
    accent: 'blue' as const,
  },
  {
    category: 'Database',
    technologies: ['PostgreSQL', 'Supabase'],
    icon: Database,
    accent: 'orange' as const,
  },
  {
    category: 'Maps & Location',
    technologies: ['Leaflet', 'OpenStreetMap', 'GPS'],
    icon: MapPin,
    accent: 'blue' as const,
  },
  {
    category: 'Data Visualization',
    technologies: ['Recharts'],
    icon: BarChart3,
    accent: 'orange' as const,
  },
];

export function TechnologySection() {
  const [selectedPillarId, setSelectedPillarId] = useState<string>(
    TECH_PILLARS[0].id,
  );
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const activePillar =
    TECH_PILLARS.find((pillar) => pillar.id === selectedPillarId) ??
    TECH_PILLARS[0];
  const ActivePillarIcon = activePillar.icon;

  return (
    <section
      aria-labelledby="technology-heading"
      className="w-full bg-[#FAF9F0] px-4 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-14 sm:space-y-16">
        {/* Main Heading & Subtitle */}
        <RevealOnScroll direction="up" delayMs={0}>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#EAF3FF] px-4 py-1 text-[11px] font-semibold tracking-wide text-[#0C66B0] uppercase ring-1 ring-[#D4E6FF] sm:text-xs">
              Technology
            </span>
            <h2
              id="technology-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight sm:mt-4 sm:text-4xl lg:text-[44px]"
            >
              <span className="text-[#102236]">Technology That </span>
              <span className="text-[#0C66B0]">Moves Us </span>
              <span className="text-[#F58220]">Forward.</span>
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#4B5B6B] sm:text-base">
              Behind every safer journey is intelligent technology. SaarthiMitra
              combines modern mobile development, AI-powered assistance,
              real-time communication, location intelligence, and centralized
              management to create a connected roadside assistance ecosystem.
            </p>
          </div>
        </RevealOnScroll>

        {/* 2. Our Technology Stack (Interactive 5-Pillar Explorer) */}
        <div className="space-y-6">
          <RevealOnScroll direction="up" delayMs={60}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#F58220] uppercase">
                  Our Technology Stack
                </p>
                <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#102236] sm:text-3xl">
                  Built Across Every Layer
                </h3>
              </div>
            </div>
          </RevealOnScroll>

          {/* Mobile Selector Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {TECH_PILLARS.map((pillar) => {
              const selected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillarId(pillar.id)}
                  className={`shrink-0 cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    selected
                      ? 'bg-[#0C66B0] text-white shadow-xs'
                      : 'bg-white text-[#102236] ring-1 ring-[#102236]/10'
                  }`}
                >
                  {pillar.shortTitle}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Desktop Pillar List */}
            <div className="hidden space-y-3 lg:col-span-5 lg:block">
              {TECH_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const selected = pillar.id === activePillar.id;
                const isBlue = pillar.accent === 'blue';
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedPillarId(pillar.id)}
                    className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl p-4 text-left transition-all duration-200 ${
                      selected
                        ? 'bg-white shadow-[0_14px_32px_rgba(12,102,176,0.12)] ring-2 ring-[#0C66B0]'
                        : 'bg-white/80 ring-1 ring-[#102236]/8 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isBlue
                          ? 'bg-[#EAF3FF] text-[#0C66B0]'
                          : 'bg-[#FFF3E8] text-[#F58220]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-[#102236]">
                        {pillar.title}
                      </div>
                      <div className="truncate text-xs text-[#64748B]">
                        {pillar.tagline}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Detail Card */}
            <RevealOnScroll
              direction="scale"
              delayMs={90}
              className="min-w-0 w-full lg:col-span-7"
            >
              <div className="flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0E2238] via-[#102C49] to-[#0C467A] p-6 text-white shadow-[0_20px_50px_rgba(16,34,54,0.22)] ring-1 ring-[#0C66B0]/35 sm:p-8 lg:p-10">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-white/10 text-[#F58220] ring-1 ring-white/15">
                      <ActivePillarIcon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-[#F58220] px-3.5 py-1 text-xs font-semibold text-white">
                      {activePillar.tagline}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
                      {activePillar.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#DCE9F7] sm:text-[15px]">
                      {activePillar.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/15 pt-5">
                  <p className="mb-3 text-[11px] font-bold tracking-wider text-[#9EC0E6] uppercase">
                    Core Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activePillar.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#F58220]" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* 3. How Our Technology Works (5-Step Interactive Ecosystem) */}
        <div className="space-y-6">
          <RevealOnScroll direction="up" delayMs={60}>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-wider text-[#0C66B0] uppercase">
                How Our Technology Works
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                <span className="text-[#102236]">One Connected Ecosystem. </span>
                <span className="text-[#0C66B0]">Multiple </span>
                <span className="text-[#F58220]">Possibilities.</span>
              </h3>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ECOSYSTEM_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeStepIndex;
              return (
                <RevealOnScroll
                  key={item.step}
                  direction="up"
                  delayMs={70 + idx * 60}
                  className="min-w-0 w-full"
                >
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`group flex h-full w-full cursor-pointer flex-col justify-between rounded-3xl p-5 text-left transition-all duration-300 ${
                      isActive
                        ? 'bg-[#0C66B0] text-white shadow-[0_16px_36px_rgba(12,102,176,0.28)] -translate-y-1'
                        : 'bg-white text-[#102236] shadow-[0_8px_24px_rgba(16,34,54,0.05)] ring-1 ring-[#102236]/8 hover:-translate-y-1 hover:ring-[#0C66B0]/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold tabular-nums ${
                            isActive
                              ? 'bg-[#F58220] text-white'
                              : 'bg-[#EAF3FF] text-[#0C66B0]'
                          }`}
                        >
                          {item.step}
                        </span>
                        <Icon
                          className={`h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${
                            isActive ? 'text-[#EAF3FF]' : 'text-[#F58220]'
                          }`}
                        />
                      </div>

                      <h4 className="mt-4 text-base font-bold tracking-tight">
                        {item.process}
                      </h4>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isActive ? 'text-[#EAF3FF]' : 'text-[#4B5B6B]'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>

        {/* 4. Six Technology Category Visual Cards */}
        <div className="space-y-6">
          <RevealOnScroll direction="up" delayMs={60}>
            <div className="text-center">
              <p className="text-xs font-bold tracking-wider text-[#F58220] uppercase">
                Technology Stack Overview
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#102236] sm:text-3xl">
                Core Engineering Categories
              </h3>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              const isBlue = cat.accent === 'blue';
              return (
                <RevealOnScroll
                  key={cat.category}
                  direction="up"
                  delayMs={70 + idx * 55}
                  className="min-w-0 w-full"
                >
                  <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 shadow-[0_8px_24px_rgba(16,34,54,0.05)] ring-1 ring-[#102236]/8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(12,102,176,0.14)]">
                    <div
                      className={`mb-4 h-1.5 w-14 rounded-full transition-all duration-300 group-hover:w-24 ${
                        isBlue
                          ? 'bg-gradient-to-r from-[#0C66B0] to-[#38BDF8]'
                          : 'bg-gradient-to-r from-[#F58220] to-[#FBBF24]'
                      }`}
                    />
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                          isBlue
                            ? 'bg-[#EAF3FF] text-[#0C66B0]'
                            : 'bg-[#FFF3E8] text-[#F58220]'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-base font-bold tracking-tight text-[#102236]">
                          {cat.category}
                        </h4>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {cat.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-[#FAF9F0] px-2.5 py-1 text-xs font-semibold text-[#102236] ring-1 ring-black/[0.06]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>

        {/* 5. Closing Statement Banner */}
        <RevealOnScroll direction="scale" delayMs={100}>
          <div className="rounded-3xl bg-gradient-to-r from-[#0E2238] via-[#102C49] to-[#0C467A] p-7 text-center text-white shadow-[0_20px_50px_rgba(16,34,54,0.24)] ring-1 ring-[#0C66B0]/35 sm:p-10">
            <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              <span className="text-white">Built With Technology. </span>
              <span className="text-[#F58220]">Driven By Purpose.</span>
            </h3>
            <p className="mx-auto mt-3.5 max-w-3xl text-sm leading-relaxed text-[#DCE9F7] sm:text-base">
              We believe technology should do more than connect people. It
              should solve real-world problems, simplify unexpected situations,
              and make every journey more reliable.
            </p>
            <div className="mt-6 inline-flex items-center rounded-full bg-white/10 px-5 py-2 text-xs font-semibold text-[#EAF3FF] ring-1 ring-white/20 sm:text-sm">
              SaarthiMitra — Your Technology Partner on Every Road.
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
