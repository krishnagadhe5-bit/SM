import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react';
import heroHighwayImg from '../../assets/about-hero-highway.jpg';
import { HERO_DATA } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';

export function AboutHero() {
  const scrollToTarget = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative w-full overflow-hidden bg-white pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Typography & Introduction */}
          <div className="lg:col-span-6">
            <RevealOnScroll direction="up">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#0E6DAA] uppercase sm:text-[13px]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FC8E31]" />
                <span>{HERO_DATA.label}</span>
              </div>

              <h1
                id="about-hero-heading"
                className="mt-5 font-heading text-[38px] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#303838] sm:text-[52px] lg:text-[62px] xl:text-[68px]"
              >
                <span className="block">{HERO_DATA.headingPrefix}</span>
                <span className="block">
                  <span className="text-[#0E6DAA]">{HERO_DATA.headingBlue}</span>{' '}
                  {HERO_DATA.headingConnector}{' '}
                  <span className="relative inline-block whitespace-nowrap">
                    <span>{HERO_DATA.headingOrange}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 280 14"
                      fill="none"
                      preserveAspectRatio="none"
                      className="absolute -bottom-1.5 left-0 h-3 w-full"
                    >
                      <path
                        d="M2 10C74 3 188 2 278 9"
                        stroke="#FC8E31"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>

              <div className="mt-8 space-y-4 text-[16px] leading-[1.75] text-[#52616B] sm:text-[18px]">
                {HERO_DATA.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToTarget('how-it-works')}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#0E6DAA] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#084B78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6DAA]"
                >
                  <span>{HERO_DATA.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToTarget('our-vision')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E4EDF3] bg-white px-6 py-3.5 text-sm font-semibold text-[#303838] transition-colors duration-200 hover:border-[#FC8E31] hover:text-[#084B78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6DAA]"
                >
                  <span>{HERO_DATA.secondaryCta}</span>
                  <ArrowDownRight className="h-4 w-4 text-[#FC8E31]" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-7 border-t border-[#E4EDF3] pt-5 text-xs font-medium tracking-wide text-[#52616B] sm:text-[13px]">
                {HERO_DATA.supportedVehiclesNote}
              </p>
            </RevealOnScroll>
          </div>

          {/* Right: Authentic Indian Highway Photography + Minimal Route Connectivity */}
          <div className="lg:col-span-6">
            <RevealOnScroll direction="right" delayMs={100}>
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-[#E4EDF3] bg-[#F0F8FF]">
                  <img
                    src={heroHighwayImg}
                    alt="Indian roadside mechanic assisting a driver beside a sedan on an Indian highway"
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                </div>

                {/* Minimal Connectivity Route Overlay */}
                <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-[#E4EDF3] bg-[#F0F8FF]/75 px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0E6DAA] text-white">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.1em] text-[#0E6DAA] uppercase">
                        Driver Location
                      </p>
                      <p className="text-xs font-medium text-[#303838]">
                        Shared breakdown pin
                      </p>
                    </div>
                  </div>

                  {/* Minimal Animated Route Line */}
                  <div aria-hidden="true" className="hidden flex-1 px-2 sm:block">
                    <svg className="h-4 w-full" viewBox="0 0 160 16" fill="none">
                      <line
                        x1="4"
                        y1="8"
                        x2="156"
                        y2="8"
                        stroke="#0E6DAA"
                        strokeOpacity="0.25"
                        strokeWidth="2"
                      />
                      <line
                        x1="4"
                        y1="8"
                        x2="156"
                        y2="8"
                        stroke="#FC8E31"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        className="animate-route-flow"
                      />
                    </svg>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FC8E31] text-white">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.1em] text-[#FC8E31] uppercase">
                        Verified Mechanic
                      </p>
                      <p className="text-xs font-medium text-[#303838]">
                        Nearby assistance en route
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
