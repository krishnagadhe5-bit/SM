import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  Clock,
  Compass,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

type ViewMode = 'both' | 'problems' | 'solutions';

interface SolutionPair {
  num: string;
  problemTitle: string;
  problemDesc: string;
  problemIcon: typeof AlertTriangle;
  solutionTitle: string;
  solutionDesc: string;
  solutionIcon: typeof Sparkles;
}

const PAIRS: SolutionPair[] = [
  {
    num: '01',
    problemTitle: 'Unexpected Vehicle Breakdowns',
    problemDesc:
      'Vehicle breakdowns can happen anywhere, leaving drivers stranded without immediate access to trusted assistance.',
    problemIcon: AlertTriangle,
    solutionTitle: 'AI-Powered Roadside Assistance',
    solutionDesc:
      'Get intelligent assistance for unexpected vehicle problems with AI-powered guidance and support.',
    solutionIcon: BrainCircuit,
  },
  {
    num: '02',
    problemTitle: 'Delayed Emergency Assistance',
    problemDesc:
      'During roadside emergencies, finding the right help at the right time can be difficult and stressful.',
    problemIcon: Clock,
    solutionTitle: 'Quick Emergency Support',
    solutionDesc:
      'Connect with relevant roadside assistance services when your vehicle breaks down or you face an unexpected situation.',
    solutionIcon: Zap,
  },
  {
    num: '03',
    problemTitle: 'Lack of Reliable Support',
    problemDesc:
      'Drivers often struggle to find verified mechanics, towing services, and nearby roadside assistance.',
    problemIcon: Users,
    solutionTitle: 'Trusted Service Connections',
    solutionDesc:
      'Find suitable assistance, including nearby mechanics and towing support, when you need help on the road.',
    solutionIcon: Wrench,
  },
  {
    num: '04',
    problemTitle: 'Driver Safety Concerns',
    problemDesc:
      'Unexpected road situations and emergencies can put drivers and passengers at risk.',
    problemIcon: ShieldAlert,
    solutionTitle: 'Smart Driver Safety',
    solutionDesc:
      'Our technology focuses on helping drivers make informed decisions and handle unexpected road situations more confidently.',
    solutionIcon: ShieldCheck,
  },
  {
    num: '05',
    problemTitle: 'Lack of Intelligent Guidance',
    problemDesc:
      'Drivers need quick, accurate, and accessible information to make better decisions during unexpected situations.',
    problemIcon: Compass,
    solutionTitle: 'Intelligent AI Guidance',
    solutionDesc:
      'Get instant AI-based suggestions and practical guidance to understand vehicle problems and identify the next steps.',
    solutionIcon: Sparkles,
  },
];

export function SolutionsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<ViewMode>('both');

  const activePair = PAIRS[selectedIndex] ?? PAIRS[0];
  const ActiveProblemIcon = activePair.problemIcon;
  const ActiveSolutionIcon = activePair.solutionIcon;

  return (
    <section
      aria-labelledby="solutions-heading"
      className="w-full bg-[#FAF9F0] px-4 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-10 sm:space-y-12">
        {/* Main Heading & Short Description */}
        <RevealOnScroll direction="up" delayMs={0}>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#EAF3FF] px-4 py-1 text-[11px] font-semibold tracking-wide text-[#0C66B0] uppercase ring-1 ring-[#D4E6FF] sm:text-xs">
              Solutions
            </span>
            <h2
              id="solutions-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight sm:mt-4 sm:text-4xl lg:text-[44px]"
            >
              <span className="text-[#102236]">Turning </span>
              <span className="text-[#0C66B0]">Roadside Problems</span>{' '}
              <span className="text-[#102236]">Into </span>
              <span className="text-[#F58220]">Smarter Journeys.</span>
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#4B5B6B] sm:text-base">
              SaarthiMitra is an AI-powered roadside assistance and driver
              safety platform designed to make every journey safer, smarter, and
              stress-free. We connect drivers with intelligent assistance,
              emergency support, and reliable solutions when they need them
              most.
            </p>
          </div>
        </RevealOnScroll>

        {/* Interactive Problem -> Solution Spotlight Bridge */}
        <RevealOnScroll direction="scale" delayMs={80}>
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#0E2238] via-[#102C49] to-[#0C467A] p-5 text-white shadow-[0_20px_48px_rgba(16,34,54,0.22)] ring-1 ring-[#0C66B0]/35 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {PAIRS.map((pair, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={pair.num}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
                        active
                          ? 'bg-[#F58220] text-white shadow-xs'
                          : 'bg-white/10 text-[#DCE9F7] hover:bg-white/20'
                      }`}
                    >
                      {pair.num}
                    </button>
                  );
                })}
              </div>

              {/* View Mode Switcher */}
              <div className="inline-flex rounded-full bg-white/10 p-1">
                {(
                  [
                    { id: 'both', label: 'Compare Both' },
                    { id: 'problems', label: 'Problems' },
                    { id: 'solutions', label: 'Our Solution' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition sm:text-xs ${
                      viewMode === tab.id
                        ? 'bg-[#EAF3FF] text-[#0C66B0]'
                        : 'text-[#DCE9F7] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Problem -> Solution Bridge */}
            <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-11">
              <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-[#F58220]/40 lg:col-span-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F58220] text-white">
                    <ActiveProblemIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-[#FDBA74] uppercase">
                      Challenge {activePair.num}
                    </span>
                    <h3 className="text-sm font-bold text-white sm:text-base">
                      {activePair.problemTitle}
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#DCE9F7] sm:text-[13px]">
                  {activePair.problemDesc}
                </p>
              </div>

              <div className="flex justify-center lg:col-span-1">
                <span className="flex h-10 w-10 rotate-90 items-center justify-center rounded-full bg-[#F58220] text-white shadow-md lg:rotate-0">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </div>

              <div className="rounded-2xl bg-[#EAF3FF] p-4 text-[#102236] ring-1 ring-white/40 lg:col-span-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0C66B0] text-white">
                    <ActiveSolutionIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-[#0C66B0] uppercase">
                      SaarthiMitra Solution {activePair.num}
                    </span>
                    <h3 className="text-sm font-bold text-[#102236] sm:text-base">
                      {activePair.solutionTitle}
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#334155] sm:text-[13px]">
                  {activePair.solutionDesc}
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Detailed Problem & Solution Columns */}
        <div
          className={`grid grid-cols-1 gap-8 ${
            viewMode === 'both' ? 'lg:grid-cols-2' : ''
          }`}
        >
          {/* 1. The Problem We're Solving */}
          {(viewMode === 'both' || viewMode === 'problems') && (
            <div className="min-w-0 w-full space-y-5 rounded-3xl bg-white p-6 shadow-[0_10px_32px_rgba(16,34,54,0.06)] ring-1 ring-[#102236]/8 sm:p-8">
              <div className="space-y-2.5 border-b border-black/[0.06] pb-5">
                <span className="inline-block rounded-full bg-[#FFF3E8] px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#F58220] uppercase">
                  1. The Problem We&apos;re Solving
                </span>
                <h3 className="text-2xl font-extrabold tracking-tight text-[#102236] sm:text-3xl">
                  Every Journey Comes With{' '}
                  <span className="text-[#F58220]">Uncertainties.</span>
                </h3>
                <p className="text-xs leading-relaxed text-[#4B5B6B] sm:text-sm">
                  Millions of drivers face unexpected challenges on the road.
                  From sudden vehicle breakdowns to emergencies and a lack of
                  reliable assistance, even a simple journey can turn into a
                  stressful experience.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold tracking-wider text-[#102236] uppercase">
                  Key Problems
                </p>
                {PAIRS.map((item, idx) => {
                  const Icon = item.problemIcon;
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`flex w-full cursor-pointer items-start gap-3.5 rounded-2xl p-4 text-left transition-all ${
                        isActive
                          ? 'bg-[#FFF3E8] ring-2 ring-[#F58220]'
                          : 'bg-[#FAF9F0] ring-1 ring-black/[0.06] hover:bg-[#FFF8F1]'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                          isActive
                            ? 'bg-[#F58220] text-white'
                            : 'bg-white text-[#F58220] ring-1 ring-[#F58220]/25'
                        }`}
                      >
                        {item.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 shrink-0 text-[#F58220]" />
                          <h4 className="text-sm font-bold text-[#102236]">
                            {item.problemTitle}
                          </h4>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5B6B]">
                          {item.problemDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. Our Solution */}
          {(viewMode === 'both' || viewMode === 'solutions') && (
            <div className="min-w-0 w-full space-y-5 rounded-3xl bg-white p-6 shadow-[0_10px_32px_rgba(16,34,54,0.06)] ring-1 ring-[#102236]/8 sm:p-8">
              <div className="space-y-2.5 border-b border-black/[0.06] pb-5">
                <span className="inline-block rounded-full bg-[#EAF3FF] px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#0C66B0] uppercase">
                  2. Our Solution
                </span>
                <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  <span className="text-[#0C66B0]">One Platform.</span>{' '}
                  <span className="text-[#102236]">Smarter Assistance.</span>{' '}
                  <span className="text-[#F58220]">Safer Journeys.</span>
                </h3>
                <p className="text-xs leading-relaxed text-[#4B5B6B] sm:text-sm">
                  SaarthiMitra brings roadside assistance, AI-powered guidance,
                  and driver-focused safety solutions together in one intelligent
                  platform.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold tracking-wider text-[#102236] uppercase">
                  Our Solutions
                </p>
                {PAIRS.map((item, idx) => {
                  const Icon = item.solutionIcon;
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`flex w-full cursor-pointer items-start gap-3.5 rounded-2xl p-4 text-left transition-all ${
                        isActive
                          ? 'bg-[#EAF3FF] ring-2 ring-[#0C66B0]'
                          : 'bg-[#FAF9F0] ring-1 ring-black/[0.06] hover:bg-[#F1F7FF]'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                          isActive
                            ? 'bg-[#0C66B0] text-white'
                            : 'bg-white text-[#0C66B0] ring-1 ring-[#0C66B0]/25'
                        }`}
                      >
                        {item.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 shrink-0 text-[#0C66B0]" />
                          <h4 className="text-sm font-bold text-[#102236]">
                            {item.solutionTitle}
                          </h4>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5B6B]">
                          {item.solutionDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
