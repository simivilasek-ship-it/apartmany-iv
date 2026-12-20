"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { faqItems, getDict } from "@/lib/content";
import { sectionIds, type Locale } from "@/lib/site";

export function Faq({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id={sectionIds.faq}
      className="scroll-mt-6 overflow-x-hidden border-t border-line bg-bg py-14 md:py-18 lg:py-22"
    >
      <div className="mx-auto grid max-w-[1200px] items-start px-5 sm:px-6 lg:grid-cols-[0.85fr_1.6fr] lg:gap-14">
        <SectionHeader align="left" title={t.faq.title} subtitle={t.faq.subtitle} />
        <Reveal className="flex max-w-full flex-col border-t border-line">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div key={index} className="max-w-full border-b border-line">
                <h3 className="m-0 max-w-full">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full max-w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-sans text-base font-semibold text-dark transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-accent md:text-lg"
                  >
                    <span className="min-w-0 flex-1 break-words whitespace-normal">{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-bg-alt text-dark transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="size-4">
                        <path
                          d="M12 5v14M5 12h14"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ${
                    isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-8 pb-6 text-base leading-[1.7] text-mid">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
