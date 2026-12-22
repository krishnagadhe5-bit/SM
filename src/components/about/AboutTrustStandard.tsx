import {
  Cpu,
  Eye,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { TRUST_STANDARD_DATA, type TrustPillar } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SectionHeader } from './SectionHeader';

const PILLAR_ICONS: Record<TrustPillar['iconKey'], typeof ShieldCheck> = {
  verified: ShieldCheck,
  location: MapPin,
  transparency: Eye,
  driver: HeartHandshake,
  mechanic: Wrench,
  tech: Cpu,
};

export function AboutTrustStandard() {
  return (
    <section
      aria-labelledby="trust-standard-heading"
      className="w-full border-t border-[#E4EDF3] bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl" id="trust-standard-heading">
          <RevealOnScroll direction="up">
            <SectionHeader
              label={TRUST_STANDARD_DATA.label}
              headingLine1={TRUST_STANDARD_DATA.headingLine1}
              headingLine2={TRUST_STANDARD_DATA.headingLine2}
            />
            <p className="mt-6 text-[16px] leading-[1.75] text-[#52616B] sm:text-[18px]">
              {TRUST_STANDARD_DATA.intro}
            </p>
          </RevealOnScroll>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TRUST_STANDARD_DATA.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.iconKey];
            const isOrange = pillar.accent === 'orange';

            return (
              <RevealOnScroll key={pillar.number} direction="up" delayMs={idx * 60}>
                <article className="group flex h-full flex-col justify-between rounded-xl border border-[#E4EDF3] bg-white p-7 transition-colors duration-300 hover:border-[#0E6DAA]/50 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-lg border transition-colors duration-300 ${
                          isOrange
                            ? 'border-[#FC8E31]/25 bg-[#FFF5EB] text-[#FC8E31] group-hover:bg-[#FC8E31] group-hover:text-white'
                            : 'border-[#0E6DAA]/20 bg-[#F0F8FF] text-[#0E6DAA] group-hover:bg-[#0E6DAA] group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                      </div>
                      <span className="font-heading text-xs font-bold tracking-[0.14em] text-[#52616B]/70 tabular-nums">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-heading text-xl font-bold text-[#303838]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#52616B]">
                      {pillar.description}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className={`mt-7 h-0.5 w-10 transition-all duration-300 group-hover:w-16 ${
                      isOrange ? 'bg-[#FC8E31]' : 'bg-[#0E6DAA]'
                    }`}
                  />
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
