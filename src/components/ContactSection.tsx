import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  PhoneCall,
  Send,
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

export function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Roadside Support');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="w-full bg-[#FAF9F0] px-4 py-12 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-10 sm:space-y-12">
        {/* Heading */}
        <RevealOnScroll direction="up" delayMs={0}>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#EAF3FF] px-4 py-1 text-[11px] font-semibold tracking-wide text-[#0C66B0] uppercase ring-1 ring-[#D4E6FF] sm:text-xs">
              Contact Us
            </span>
            <h2
              id="contact-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#102236] sm:mt-4 sm:text-4xl lg:text-[42px]"
            >
              We Are Always{' '}
              <span className="text-[#0C66B0]">Ready</span>{' '}
              <span className="text-[#F58220]">To Help</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#4B5B6B] sm:mt-3 sm:text-base">
              Have a question about fleet plans, mechanic onboarding, or 24/7
              roadside coverage? Reach out anytime.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            <RevealOnScroll direction="up" delayMs={80}>
              <div className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-[0_8px_24px_rgba(16,34,54,0.05)] ring-1 ring-[#102236]/8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3E8] text-[#F58220]">
                  <PhoneCall className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#102236]">
                    24/7 Roadside Control Room
                  </h3>
                  <p className="mt-1 text-base font-extrabold text-[#0C66B0] tabular-nums">
                    1800-266-9900
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Toll-free emergency dispatch across India
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delayMs={150}>
              <div className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-[0_8px_24px_rgba(16,34,54,0.05)] ring-1 ring-[#102236]/8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0C66B0]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#102236]">
                    Support &amp; Partnerships
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#0C66B0]">
                    support@saarthimitra.in
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Typical response within 2 hours
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delayMs={220}>
              <div className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-[0_8px_24px_rgba(16,34,54,0.05)] ring-1 ring-[#102236]/8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0C66B0]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#102236]">
                    Operations Hub
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#102236]">
                    Pune, Maharashtra
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Serving National &amp; State Highways across India
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right: Interactive Contact Form */}
          <RevealOnScroll
            direction="scale"
            delayMs={120}
            className="min-w-0 w-full lg:col-span-7"
          >
            <div className="h-full rounded-3xl bg-white p-6 shadow-[0_12px_32px_rgba(16,34,54,0.06)] ring-1 ring-[#102236]/8 sm:p-8">
              <h3 className="text-lg font-bold text-[#102236] sm:text-xl">
                Send Us a Message
              </h3>
              <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
                Tell us how our team can support your journeys or fleet.
              </p>

              {sent ? (
                <div className="mt-6 space-y-4 rounded-2xl bg-[#EAF3FF] p-5 ring-1 ring-[#D4E6FF]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0C66B0]" />
                    <div>
                      <p className="text-sm font-bold text-[#102236]">
                        Message Sent Successfully!
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4B5B6B]">
                        Thank you, <strong>{name}</strong>. Our team will reach
                        out to <strong>{contact}</strong> regarding{' '}
                        <strong>{topic}</strong> shortly.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setContact('');
                      setMessage('');
                    }}
                    className="cursor-pointer rounded-full bg-[#0C66B0] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#095392]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-[#102236]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter full name"
                        className="w-full rounded-xl border border-black/10 bg-[#FAF9F0] px-4 py-2.5 text-sm text-[#102236] placeholder:text-[#64748B] focus:border-[#0C66B0] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="mb-1.5 block text-xs font-semibold text-[#102236]"
                      >
                        Phone or Email
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+91 98XXX XXXXX or email"
                        className="w-full rounded-xl border border-black/10 bg-[#FAF9F0] px-4 py-2.5 text-sm text-[#102236] placeholder:text-[#64748B] focus:border-[#0C66B0] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-1.5 block text-xs font-semibold text-[#102236]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-black/10 bg-[#FAF9F0] px-4 py-2.5 text-sm text-[#102236] focus:border-[#0C66B0] focus:bg-white focus:outline-none"
                    >
                      <option value="Roadside Support">Roadside Support</option>
                      <option value="Mechanic Partnership">Mechanic Partnership</option>
                      <option value="Fleet Onboarding">Fleet Onboarding</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold text-[#102236]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can SaarthiMitra assist you?"
                      className="w-full rounded-xl border border-black/10 bg-[#FAF9F0] px-4 py-2.5 text-sm text-[#102236] placeholder:text-[#64748B] focus:border-[#0C66B0] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0C66B0] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#095392] active:scale-[0.99] sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
