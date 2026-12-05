import {
  Clock,
  MapPin,
  MoonStar,
  PhoneCall,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

const SAFETY_PILLARS = [
  {
    title: 'KYC-Verified Mechanics',
    desc: 'Every mechanic and workshop undergoes identity, skill, and address verification before onboarding.',
    icon: UserCheck,
    accent: 'blue' as const,
  },
  {
    title: 'Live GPS Tracking',
    desc: 'Share real-time breakdown coordinates and mechanic arrival progress with family or fleet owners.',
    icon: MapPin,
    accent: 'orange' as const,
  },
  {
    title: 'Priority Night Rescue',
    desc: 'Elevated control-room monitoring for late-night and isolated highway stops across India.',
    icon: MoonStar,
    accent: 'blue' as const,
  },
  {
    title: '12-Min Target Dispatch',
    desc: 'Smart proximity routing pairs you with the nearest available recovery unit within seconds.',
    icon: Clock,
    accent: 'orange' as const,
  },
];

const HELPLINES = [
  { label: 'Highway Police', number: '112', tag: 'Patrol' },
  { label: 'Trauma Ambulance', number: '108', tag: 'Medical' },
  { label: 'NHAI Highway', number: '1033', tag: 'Emergency' },
  { label: 'SM Towing Control', number: '1800-266-9900', tag: '24x7' },
];

export function SafetySection() {
  return (
    <section
      aria-labelledby="safety-heading"
      className="w-full bg-[#FAF9F0] px-4 py-12 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-10 sm:space-y-12">
        {/* Heading */}
        <RevealOnScroll direction="up" delayMs={0}>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#EAF3FF] px-4 py-1 text-[11px] font-semibold tracking-wide text-[#0C66B0] uppercase ring-1 ring-[#D4E6FF] sm:text-xs">
              Safety Standards
            </span>
            <h2
              id="safety-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#102236] sm:mt-4 sm:text-4xl lg:text-[42px]"
            >
              Built for <span className="text-[#0C66B0]">Driver Safety</span>,{' '}
              <span className="text-[#F58220]">Every Mile</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#4B5B6B] sm:mt-3 sm:text-base">
              Verified roadside responders, transparent tracking, and instant
              access to national highway emergency lines.
            </p>
          </div>
        </RevealOnScroll>

        {/* 4 Safety Pillars */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SAFETY_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            const isBlue = item.accent === 'blue';
            return (
              <RevealOnScroll
                key={item.title}
                direction="up"
                delayMs={80 + idx * 70}
                className="min-w-0 w-full"
              >
                <article className="flex h-full flex-col justify-between rounded-3xl bg-white p-6 shadow-[0_8px_24px_rgba(16,34,54,0.05)] ring-1 ring-[#102236]/8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(12,102,176,0.12)]">
                  <div>
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isBlue
                          ? 'bg-[#EAF3FF] text-[#0C66B0]'
                          : 'bg-[#FFF3E8] text-[#F58220]'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-base font-bold tracking-tight text-[#102236]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4B5B6B] sm:text-[13px]">
                      {item.desc}
                    </p>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* 24/7 Emergency Helplines Banner */}
        <RevealOnScroll direction="scale" delayMs={120}>
          <div className="rounded-3xl bg-gradient-to-r from-[#0E2238] via-[#102C49] to-[#0C467A] p-6 text-white shadow-[0_18px_44px_rgba(16,34,54,0.22)] ring-1 ring-[#0C66B0]/30 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#F58220] uppercase">
                  <ShieldAlert className="h-4 w-4" />
                  24/7 Direct Emergency Bridge
                </div>
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  National Highway Helplines
                </h3>
                <p className="text-xs text-[#DCE9F7] sm:text-sm">
                  One-tap dialing directly from the SaarthiMitra app during any
                  roadside emergency.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {HELPLINES.map((line) => (
                  <a
                    key={line.number}
                    href={`tel:${line.number.replace(/-/g, '')}`}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15 transition hover:bg-white/18"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-[#9EC0E6]">
                        {line.label}
                      </div>
                      <div className="text-sm font-extrabold text-white tabular-nums">
                        {line.number}
                      </div>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-white">
                      <PhoneCall className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
