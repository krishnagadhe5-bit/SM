import { useEffect, useState } from 'react';
import { ArrowRight, Play, ShieldCheck, X } from 'lucide-react';
import handPhoneUrl from '../assets/hand-phone.png';
import { RevealOnScroll } from './RevealOnScroll';

const DEMO_VIDEO_STREAM_URL =
  'https://drive.google.com/file/d/16Z3i5hMvyLzqFRIVX-aV15aKSraV2XBT/preview';

export function HandPhoneShowcase() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  useEffect(() => {
    if (!isDemoOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDemoOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDemoOpen]);

  return (
    <>
      <section
        aria-label="SaarthiMitra Hero"
        className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-10 px-4 pt-8 pb-10 sm:px-8 lg:flex-row lg:items-center lg:px-12 lg:pt-10"
      >
        {/* Left: Hero Badge & Headline */}
        <div className="w-full max-w-2xl space-y-5 text-left lg:-translate-y-6">
          <RevealOnScroll direction="up" delayMs={0}>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#EAF3FF] px-4 py-1.5 ring-1 ring-[#D4E6FF]">
              <ShieldCheck className="h-4 w-4 fill-[#0C66B0] text-white" />
              <span className="text-xs font-semibold text-[#102236] sm:text-[13px]">
                Driving safety, Delivering trust.
              </span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delayMs={110}>
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-[56px] xl:text-[62px]">
              <span className="block text-[#0C66B0]">SM Provides</span>
              <span className="block text-[#102236]">Roadside Help</span>
              <span className="block text-[#F58220]">Anytime, Anywhere</span>
            </h1>
          </RevealOnScroll>

          {/* CTA Buttons */}
          <RevealOnScroll direction="up" delayMs={220}>
            <div className="flex flex-wrap items-center gap-6 pt-6 sm:gap-8">
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0C66B0] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#095392] active:scale-95"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsDemoOpen(true)}
                className="group inline-flex cursor-pointer items-center gap-3 text-sm font-semibold text-[#102236] transition hover:text-[#0C66B0]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white ring-2 ring-[#CFE3F8] transition group-hover:ring-[#0C66B0]">
                  <Play className="ml-0.5 h-4 w-4 fill-[#0C66B0] text-[#0C66B0]" />
                </span>
                <span>Watch Demo</span>
              </button>
            </div>
          </RevealOnScroll>
        </div>

        {/* Right: Hand Holding SaarthiMitra Smartphone */}
        <RevealOnScroll
          direction="right"
          delayMs={160}
          className="flex w-full justify-center lg:w-auto lg:shrink-0 lg:justify-end"
        >
          <img
            src={handPhoneUrl}
            alt="Hand holding SaarthiMitra mobile app"
            className="h-auto w-full max-w-[420px] object-contain transition-transform duration-500 hover:-translate-y-1.5 select-none lg:max-w-[480px] xl:max-w-[520px]"
          />
        </RevealOnScroll>
      </section>

      {/* Watch Demo Video Modal — mounted only when Watch Demo is clicked */}
      {isDemoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          onClick={() => setIsDemoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#084B78]/75 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0E2238] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-6">
              <h2 id="demo-modal-title" className="font-heading text-base font-bold sm:text-lg">
                SaarthiMitra Platform Demo
              </h2>

              <button
                type="button"
                onClick={() => setIsDemoOpen(false)}
                aria-label="Close demo video"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-[#FC8E31]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={DEMO_VIDEO_STREAM_URL}
                title="SaarthiMitra Demo Video"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
