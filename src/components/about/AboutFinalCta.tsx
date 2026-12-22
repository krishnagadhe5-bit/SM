import { ArrowRight, Handshake, Wrench } from 'lucide-react';
import logoUrl from '../../assets/sarthimitra-logo.png';
import { BRAND_INFO, FINAL_CTA_DATA } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';

interface AboutFinalCtaProps {
  onSelectAction: (action: 'driver' | 'mechanic' | 'partner') => void;
}

export function AboutFinalCta({ onSelectAction }: AboutFinalCtaProps) {
  return (
    <section
      id="contact"
      aria-labelledby="final-cta-heading"
      className="w-full scroll-mt-24 border-t border-[#E4EDF3] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1040px] px-5 text-center sm:px-8 lg:px-12">
        <RevealOnScroll direction="up">
          <h2
            id="final-cta-heading"
            className="font-heading text-[34px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#303838] sm:text-[44px] lg:text-[52px]"
          >
            <span className="block">{FINAL_CTA_DATA.headingLine1}</span>
            <span className="block text-[#0E6DAA]">{FINAL_CTA_DATA.headingLine2}</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-[1.75] text-[#52616B] sm:text-[18px]">
            {FINAL_CTA_DATA.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onSelectAction('driver')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0E6DAA] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#084B78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6DAA]"
            >
              <span>I&apos;m a Driver</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onSelectAction('mechanic')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#FC8E31] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E57B20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FC8E31]"
            >
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>Join as a Mechanic</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectAction('partner')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#0E6DAA] bg-white px-6 py-3.5 text-sm font-semibold text-[#0E6DAA] transition-colors duration-200 hover:bg-[#F0F8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6DAA]"
            >
              <Handshake className="h-4 w-4" aria-hidden="true" />
              <span>Partner With Us</span>
            </button>
          </div>

          <div className="mt-14 inline-flex items-center gap-3 rounded-full border border-[#E4EDF3] bg-[#F0F8FF]/70 px-5 py-2.5">
            <img
              src={logoUrl}
              alt="SaarthiMitra Logo"
              className="h-7 w-7 rounded-full bg-white object-contain p-0.5"
            />
            <span className="font-heading text-sm font-bold tracking-wide text-[#303838]">
              {BRAND_INFO.tagline}
            </span>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
