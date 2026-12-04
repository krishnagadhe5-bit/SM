import { useEffect, useRef, useState } from 'react';
import { RevealOnScroll } from './RevealOnScroll';

interface StatItem {
  target: number;
  label: string;
}

const STATS: StatItem[] = [
  { target: 42172, label: 'Happy Riders' },
  { target: 421724, label: 'Clean Kms Covered' },
  { target: 21086, label: 'kgs of CO2 emission reduced' },
];

const DURATION_MS = 1800;

export function ImpactStatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [counts, setCounts] = useState<number[]>(() => STATS.map(() => 0));

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    let frameId = 0;
    let started = false;

    const startAnimation = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const linearProgress = Math.min(elapsed / DURATION_MS, 1);
        const easedProgress = 1 - Math.pow(1 - linearProgress, 3);

        setCounts(
          STATS.map((stat) => Math.round(stat.target * easedProgress)),
        );

        if (linearProgress < 1) {
          frameId = window.requestAnimationFrame(tick);
        } else {
          setCounts(STATS.map((stat) => stat.target));
        }
      };

      frameId = window.requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      frameId = window.requestAnimationFrame(startAnimation);
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="SaarthiMitra impact statistics"
      className="w-full bg-[#FAF9F0] px-4 py-12 sm:px-8 lg:px-12 lg:py-16"
    >
      <RevealOnScroll direction="scale" delayMs={80}>
        <div className="mx-auto w-full max-w-[1440px] rounded-2xl bg-gradient-to-r from-[#0E2238] via-[#102C49] to-[#0C467A] px-6 py-8 shadow-[0_14px_36px_rgba(16,34,54,0.20)] ring-1 ring-[#0C66B0]/30 sm:px-12 sm:py-10">
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15">
            {STATS.map((stat, index) => (
              <div key={stat.label} className="space-y-1.5 sm:px-6">
                <div className="text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl lg:text-[42px]">
                  {counts[index].toLocaleString('en-US')}
                  <span className="text-[#F58220]">+</span>
                </div>
                <p className="text-sm font-medium text-[#DCE9F7]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
