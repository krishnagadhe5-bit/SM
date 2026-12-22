import whoWeAreImg from '../../assets/about-who-we-are.jpg';
import logoUrl from '../../assets/sarthimitra-logo.png';
import { WHO_WE_ARE_DATA } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function AboutWhoWeAre() {
  return (
    <section
      aria-labelledby="who-we-are-heading"
      className="w-full border-t border-[#E4EDF3] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Asymmetric Large Authentic Image */}
          <div className="lg:col-span-6">
            <RevealOnScroll direction="left">
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-[#E4EDF3] bg-[#F0F8FF]">
                  <img
                    src={whoWeAreImg}
                    alt="Indian mechanic and commercial driver collaborating beside a vehicle"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                </div>

                {/* Subtle Partnership Anchor inspired by the SaarthiMitra logo */}
                <div className="mt-4 flex items-center gap-4 rounded-xl border border-[#E4EDF3] bg-white px-5 py-4">
                  <img
                    src={logoUrl}
                    alt="SaarthiMitra symbol of driver and mechanic joining hands"
                    loading="lazy"
                    className="h-11 w-11 shrink-0 rounded-full border border-[#E4EDF3] bg-white object-contain p-0.5"
                  />
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-[#303838]">
                      Driver &amp; Mechanic — Connected in Trust
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#52616B]">
                      Inspired by the two figures joining hands in the SaarthiMitra emblem.
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-6">
            <RevealOnScroll direction="up" delayMs={80}>
              <div id="who-we-are-heading">
                <SectionHeader
                  label={WHO_WE_ARE_DATA.label}
                  headingLine1={WHO_WE_ARE_DATA.headingLine1}
                  headingLine2={WHO_WE_ARE_DATA.headingLine2}
                  labelTone="orange"
                />
              </div>

              <div className="mt-7 space-y-5 text-[16px] leading-[1.78] text-[#52616B] sm:text-[17px]">
                {WHO_WE_ARE_DATA.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-[#E4EDF3] pt-6">
                <p className="font-heading text-lg font-bold text-[#0E6DAA] sm:text-xl">
                  {WHO_WE_ARE_DATA.closingLine}
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
