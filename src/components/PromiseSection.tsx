import promiseLogoUrl from '../assets/saarthimitra-promise-logo.png';
import { RevealOnScroll } from './RevealOnScroll';

const PROMISES = [
  {
    highlight: 'Reliable Roadside Support',
    detail:
      'Helping drivers find assistance when unexpected problems occur.',
  },
  {
    highlight: 'Smarter Assistance, Anytime',
    detail:
      'Making roadside support easier through technology and intelligent assistance.',
  },
  {
    highlight: 'Safety Comes First',
    detail:
      'Putting driver safety, trust and peace of mind at the heart of every journey.',
  },
];

export function PromiseSection() {
  return (
    <section
      aria-labelledby="promise-heading"
      className="w-full bg-[#FAF9F0] px-4 py-14 text-black sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Story & Our Promise */}
        <div className="space-y-8 lg:col-span-7">
          <RevealOnScroll direction="up" delayMs={0}>
            <div className="space-y-4">
              <h2
                id="promise-heading"
                className="text-3xl font-bold tracking-tight sm:text-4xl"
              >
                <span className="text-[#0C66B0]">Roadside</span>{' '}
                <span className="text-[#F58220]">Assistance Begins</span>
              </h2>
              <p className="text-sm leading-relaxed text-black sm:text-[15px]">
                SaarthiMitra is transforming roadside assistance through smarter
                technology and driver-focused support. We aim to make every
                journey safer, easier and more reliable by connecting drivers
                with roadside assistance when unexpected vehicle troubles arise.
                Whether it&apos;s a breakdown, flat tyre, battery issue or an
                emergency, SaarthiMitra is here to make getting help simpler.
              </p>
            </div>
          </RevealOnScroll>

          <div className="space-y-4">
            <RevealOnScroll direction="up" delayMs={100}>
              <h3 className="text-xl font-bold tracking-tight text-[#102236]">
                Our Promise
              </h3>
            </RevealOnScroll>
            <ul className="space-y-3 text-sm text-black sm:text-[15px]">
              {PROMISES.map((item, idx) => (
                <li key={item.highlight}>
                  <RevealOnScroll direction="up" delayMs={180 + idx * 90}>
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-black"
                      />
                      <span>
                        <strong className="font-bold text-black">
                          {item.highlight}
                        </strong>{' '}
                        – {item.detail}
                      </span>
                    </div>
                  </RevealOnScroll>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: SaarthiMitra Brand Card */}
        <RevealOnScroll
          direction="scale"
          delayMs={160}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="w-full max-w-[300px] overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/10 transition-transform duration-500 hover:-translate-y-1.5 hover:shadow-md">
            <img
              src={promiseLogoUrl}
              alt="SaarthiMitra — Driving Safety, Delivering Trust"
              className="h-auto w-full object-contain select-none"
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
