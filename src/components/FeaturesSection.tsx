import { useState } from 'react';
import {
  CheckCircle2,
  CircleDot,
  CreditCard,
  MapPin,
  Mic,
  ShieldAlert,
  Truck,
  Wrench,
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface FeatureItem {
  id: string;
  title: string;
  shortTitle: string;
  badge: string;
  shortDesc: string;
  accent: 'blue' | 'orange';
  icon: typeof ShieldAlert;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'sos',
    title: 'Instant Highway SOS',
    shortTitle: 'Highway SOS',
    badge: 'Emergency',
    shortDesc:
      'One-tap emergency alert that locks your live GPS coordinates and dispatches help immediately.',
    accent: 'orange',
    icon: ShieldAlert,
    highlights: [
      'Auto-detects highway KM marker & GPS pin',
      'Supports accident, breakdown & medical alerts',
      'Direct bridge to 112, 108 & NHAI 1033',
    ],
    metricLabel: 'Alert Broadcast',
    metricValue: '< 3 Sec',
  },
  {
    id: 'mechanic',
    title: 'Verified Mechanic Locator',
    shortTitle: 'Mechanics',
    badge: 'Live Tracking',
    shortDesc:
      'Match instantly with nearby verified roadside specialists and track their arrival step by step.',
    accent: 'blue',
    icon: Wrench,
    highlights: [
      '4-stage live progress: Sent → Assigned → En Route → Repairing',
      'Share damage photos so mechanics bring exact spares',
      'Direct 1-tap voice call with assigned technician',
    ],
    metricLabel: 'Avg. Arrival Time',
    metricValue: '12 Mins',
  },
  {
    id: 'towing',
    title: '24/7 Towing & Recovery',
    shortTitle: 'Towing 24/7',
    badge: 'All Highways',
    shortDesc:
      'Heavy-duty flatbed cranes and mobile engine recovery vans ready across major national corridors.',
    accent: 'blue',
    icon: Truck,
    highlights: [
      'Supports cars, LCVs & heavy commercial trucks',
      'Day & night control room coordination',
      'Safe towing to nearest certified service bay',
    ],
    metricLabel: 'Coverage',
    metricValue: '24 × 7',
  },
  {
    id: 'tyre',
    title: 'On-Spot Tyre & Battery Care',
    shortTitle: 'Tyre & Battery',
    badge: 'Rapid Van',
    shortDesc:
      'Mobile puncture repair, air pressure top-ups, and 12V/24V battery jumpstarts wherever you stop.',
    accent: 'orange',
    icon: CircleDot,
    highlights: [
      'Tubeless & heavy radial tyre repair on location',
      'Alternator & battery health diagnostics',
      'Genuine OEM spare parts from partner shops',
    ],
    metricLabel: 'First-Visit Fix',
    metricValue: '94%',
  },
  {
    id: 'voice',
    title: 'Multilingual AI Voice Helper',
    shortTitle: 'AI Voice',
    badge: 'Hands-Free',
    shortDesc:
      'Speak naturally in English, हिन्दी, मराठी, or ਪੰਜਾਬੀ to request help or translate mechanic updates.',
    accent: 'blue',
    icon: Mic,
    highlights: [
      'Hands-free voice commands for safer driving',
      'Instant mechanic-to-driver message translation',
      'Quick presets for tyre, towing & patrol helplines',
    ],
    metricLabel: 'Regional Languages',
    metricValue: '4+ Supported',
  },
  {
    id: 'billing',
    title: 'Transparent Digital Billing',
    shortTitle: 'Digital Billing',
    badge: 'Zero Surprises',
    shortDesc:
      'Clear itemized invoices for service fees and spare parts with UPI, FastTag, or Cash checkout.',
    accent: 'orange',
    icon: CreditCard,
    highlights: [
      'Upfront estimate before repair begins',
      'UPI, FastTag Wallet & Cash receipt support',
      'Automatic digital invoice saved to Repair History',
    ],
    metricLabel: 'Pricing Clarity',
    metricValue: '100% Upfront',
  },
];

export function FeaturesSection() {
  const [selectedId, setSelectedId] = useState<string>(FEATURES[0].id);
  const activeFeature =
    FEATURES.find((item) => item.id === selectedId) ?? FEATURES[0];
  const ActiveIcon = activeFeature.icon;

  return (
    <section
      aria-labelledby="features-heading"
      className="w-full bg-[#FAF9F0] px-4 py-12 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-8 sm:space-y-12">
        {/* Section Title */}
        <RevealOnScroll direction="up" delayMs={0}>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#EAF3FF] px-4 py-1 text-[11px] font-semibold tracking-wide text-[#0C66B0] uppercase ring-1 ring-[#D4E6FF] sm:text-xs">
              Smart Platform Features
            </span>
            <h2
              id="features-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#102236] sm:mt-4 sm:text-4xl lg:text-[42px]"
            >
              Everything You Need{' '}
              <span className="text-[#0C66B0]">On Any</span>{' '}
              <span className="text-[#F58220]">Highway</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#4B5B6B] sm:mt-3 sm:text-base">
              Built for fast roadside rescue, verified mechanic dispatch, and
              stress-free journeys across India.
            </p>
          </div>
        </RevealOnScroll>

        {/* Mobile Quick Feature Switcher Pills */}
        <div
          aria-label="Feature selector"
          className="flex gap-2 overflow-x-auto pb-1 lg:hidden"
        >
          {FEATURES.map((feature) => {
            const isSelected = feature.id === activeFeature.id;
            return (
              <button
                key={feature.id}
                type="button"
                onClick={() => setSelectedId(feature.id)}
                className={`shrink-0 cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-[#0C66B0] text-white shadow-xs'
                    : 'bg-white text-[#102236] ring-1 ring-[#102236]/10'
                }`}
              >
                {feature.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Interactive Feature Spotlight + 6-Card Grid */}
        <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Spotlight Panel */}
          <RevealOnScroll
            direction="scale"
            delayMs={80}
            className="min-w-0 w-full lg:col-span-5"
          >
            <div className="flex h-full w-full flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0E2238] via-[#102C49] to-[#0C467A] p-5 text-white shadow-[0_20px_50px_rgba(16,34,54,0.22)] ring-1 ring-[#0C66B0]/35 sm:p-8 lg:p-9">
              <div className="space-y-5 sm:space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#F58220] ring-1 ring-white/15 sm:h-14 sm:w-14">
                    <ActiveIcon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </span>
                  <span className="rounded-full bg-[#F58220] px-3.5 py-1 text-xs font-semibold text-white">
                    {activeFeature.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
                    {activeFeature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#DCE9F7] sm:mt-3 sm:text-[15px]">
                    {activeFeature.shortDesc}
                  </p>
                </div>

                <ul className="space-y-2.5 border-t border-white/15 pt-4 sm:space-y-3 sm:pt-5">
                  {activeFeature.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs text-[#EAF3FF] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F58220]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Live Metric Strip */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/10 px-4 py-3.5 ring-1 ring-white/15 sm:mt-8 sm:px-5 sm:py-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#DCE9F7]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#F58220]" />
                  <span>{activeFeature.metricLabel}</span>
                </div>
                <span className="text-base font-extrabold tracking-tight text-white tabular-nums sm:text-lg">
                  {activeFeature.metricValue}
                </span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right 6-Card Interactive Feature Bento */}
          <div className="grid min-w-0 w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              const isSelected = feature.id === activeFeature.id;
              const isBlue = feature.accent === 'blue';

              return (
                <RevealOnScroll
                  key={feature.id}
                  direction="up"
                  delayMs={80 + index * 50}
                  className="min-w-0 w-full"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(feature.id)}
                    className={`group flex h-full w-full cursor-pointer flex-col justify-between rounded-3xl p-5 text-left transition-all duration-300 ${
                      isSelected
                        ? 'bg-white shadow-[0_14px_34px_rgba(12,102,176,0.14)] ring-2 ring-[#0C66B0] lg:-translate-y-1'
                        : 'bg-white shadow-[0_8px_24px_rgba(16,34,54,0.05)] ring-1 ring-[#102236]/8 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(16,34,54,0.10)]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-2xl transition sm:h-11 sm:w-11 ${
                            isBlue
                              ? 'bg-[#EAF3FF] text-[#0C66B0]'
                              : 'bg-[#FFF3E8] text-[#F58220]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            isBlue
                              ? 'bg-[#EAF3FF] text-[#0C66B0]'
                              : 'bg-[#FFF3E8] text-[#F58220]'
                          }`}
                        >
                          {feature.badge}
                        </span>
                      </div>

                      <h3 className="mt-3.5 text-base font-bold tracking-tight text-[#102236] sm:mt-4">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4B5B6B] sm:text-[13px]">
                        {feature.shortDesc}
                      </p>

                      {/* Inline Highlights on Mobile when Selected */}
                      {isSelected && (
                        <ul className="mt-3 space-y-1.5 border-t border-black/[0.06] pt-3 lg:hidden">
                          {feature.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs text-[#102236]"
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                  isBlue ? 'text-[#0C66B0]' : 'text-[#F58220]'
                                }`}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-black/[0.06] pt-3 text-xs font-semibold">
                      <span className="text-[#64748B]">
                        {feature.metricLabel}
                      </span>
                      <span
                        className={
                          isBlue ? 'text-[#0C66B0]' : 'text-[#F58220]'
                        }
                      >
                        {feature.metricValue}
                      </span>
                    </div>
                  </button>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
