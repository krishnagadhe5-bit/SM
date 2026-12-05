import { useState, type FormEvent } from 'react';
import {
  BadgeCheck,
  BellRing,
  CheckCircle2,
  IndianRupee,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

const MECHANIC_BENEFITS = [
  {
    title: 'Instant Breakdown Requests',
    desc: 'Receive live GPS-pinned job alerts from stranded drivers within your highway radius.',
    icon: BellRing,
    accent: 'blue' as const,
  },
  {
    title: 'Guaranteed Digital Payouts',
    desc: 'Transparent itemized invoices settled via UPI, FastTag wallet, or verified cash receipts.',
    icon: IndianRupee,
    accent: 'orange' as const,
  },
  {
    title: 'Steady Highway Demand',
    desc: 'Serve passenger cars, LCVs, and commercial trucks 24/7 with zero lead-hunting cost.',
    icon: TrendingUp,
    accent: 'orange' as const,
  },
  {
    title: 'Verified Partner Badge',
    desc: 'Build trust and higher ratings with a SaarthiMitra Verified Workshop profile.',
    icon: BadgeCheck,
    accent: 'blue' as const,
  },
];

export function MechanicsSection() {
  const [workshopName, setWorkshopName] = useState('');
  const [phone, setPhone] = useState('');
  const [highwayArea, setHighwayArea] = useState('');
  const [specialty, setSpecialty] = useState('Engine & Towing');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!workshopName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      aria-labelledby="mechanics-heading"
      className="w-full bg-[#FAF9F0] px-4 py-12 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-10 sm:space-y-12">
        {/* Heading */}
        <RevealOnScroll direction="up" delayMs={0}>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#FFF3E8] px-4 py-1 text-[11px] font-semibold tracking-wide text-[#F58220] uppercase ring-1 ring-[#F58220]/25 sm:text-xs">
              For Mechanics &amp; Workshops
            </span>
            <h2
              id="mechanics-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#102236] sm:mt-4 sm:text-4xl lg:text-[42px]"
            >
              Grow Your <span className="text-[#0C66B0]">Workshop</span> With{' '}
              <span className="text-[#F58220]">SaarthiMitra</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#4B5B6B] sm:mt-3 sm:text-base">
              Join India&apos;s trusted roadside network—get verified breakdown
              jobs nearby and paid on time.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: 4 Partner Benefits */}
          <div className="grid min-w-0 w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {MECHANIC_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              const isBlue = item.accent === 'blue';
              return (
                <RevealOnScroll
                  key={item.title}
                  direction="up"
                  delayMs={80 + idx * 60}
                  className="min-w-0 w-full"
                >
                  <article className="flex h-full flex-col justify-between rounded-3xl bg-white p-6 shadow-[0_8px_24px_rgba(16,34,54,0.05)] ring-1 ring-[#102236]/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(12,102,176,0.12)]">
                    <div>
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                          isBlue
                            ? 'bg-[#EAF3FF] text-[#0C66B0]'
                            : 'bg-[#FFF3E8] text-[#F58220]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-base font-bold tracking-tight text-[#102236]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4B5B6B] sm:text-[13px]">
                        {item.desc}
                      </p>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Right: Mechanic Onboarding Card */}
          <RevealOnScroll
            direction="scale"
            delayMs={120}
            className="min-w-0 w-full lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0E2238] via-[#102C49] to-[#0C467A] p-6 text-white shadow-[0_20px_50px_rgba(16,34,54,0.22)] ring-1 ring-[#0C66B0]/35 sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#F58220] ring-1 ring-white/15">
                    <Wrench className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      Join as a Verified Partner
                    </h3>
                    <p className="text-xs text-[#DCE9F7]">
                      Quick onboarding in under 24 hours
                    </p>
                  </div>
                </div>

                {submitted ? (
                  <div className="mt-6 space-y-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4ADE80]" />
                      <div>
                        <p className="text-sm font-bold text-white">
                          Partner Request Received!
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#DCE9F7]">
                          Thank you, <strong>{workshopName}</strong>. Our
                          onboarding team will contact{' '}
                          <strong>{phone}</strong> for quick verification.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setWorkshopName('');
                        setPhone('');
                        setHighwayArea('');
                      }}
                      className="cursor-pointer rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/25"
                    >
                      Register Another Workshop
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                    <div>
                      <label
                        htmlFor="mech-name"
                        className="mb-1 block text-xs font-medium text-[#DCE9F7]"
                      >
                        Mechanic / Workshop Name
                      </label>
                      <input
                        id="mech-name"
                        type="text"
                        required
                        value={workshopName}
                        onChange={(e) => setWorkshopName(e.target.value)}
                        placeholder="e.g., Sahyadri Highway Auto Works"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/65 focus:border-[#F58220] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="mech-phone"
                          className="mb-1 block text-xs font-medium text-[#DCE9F7]"
                        >
                          Mobile Number
                        </label>
                        <input
                          id="mech-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98200 XXXXX"
                          className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/65 focus:border-[#F58220] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="mech-specialty"
                          className="mb-1 block text-xs font-medium text-[#DCE9F7]"
                        >
                          Specialty
                        </label>
                        <select
                          id="mech-specialty"
                          value={specialty}
                          onChange={(e) => setSpecialty(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-[#102C49] px-3.5 py-2.5 text-sm text-white focus:border-[#F58220] focus:outline-none"
                        >
                          <option value="Engine & Towing">Engine &amp; Towing</option>
                          <option value="Tyre & Puncture">Tyre &amp; Puncture</option>
                          <option value="Air Brakes">Air Brakes</option>
                          <option value="24V Electrical">24V Electrical</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="mech-area"
                        className="mb-1 block text-xs font-medium text-[#DCE9F7]"
                      >
                        City / Highway Stretch
                      </label>
                      <input
                        id="mech-area"
                        type="text"
                        value={highwayArea}
                        onChange={(e) => setHighwayArea(e.target.value)}
                        placeholder="e.g., NH-48 Pune–Lonavala"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/65 focus:border-[#F58220] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-2 w-full cursor-pointer rounded-full bg-[#F58220] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E07114] active:scale-[0.99]"
                    >
                      Apply as Mechanic Partner
                    </button>
                  </form>
                )}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
