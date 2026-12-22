import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function AboutFaq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full border-t border-[#E4EDF3] bg-[#F0F8FF]/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[960px] px-5 sm:px-8 lg:px-12">
        <RevealOnScroll direction="up">
          <div id="faq-heading">
            <SectionHeader
              label={FAQ_DATA.label}
              headingLine1={FAQ_DATA.heading}
              align="center"
            />
          </div>
        </RevealOnScroll>

        <div className="mt-12 divide-y divide-[#E4EDF3] rounded-2xl border border-[#E4EDF3] bg-white px-6 sm:px-8">
          {FAQ_DATA.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6DAA]"
                  >
                    <span className="font-heading text-base font-bold text-[#303838] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#0E6DAA] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#FC8E31]' : ''
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-[15px] leading-[1.75] text-[#52616B] sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
