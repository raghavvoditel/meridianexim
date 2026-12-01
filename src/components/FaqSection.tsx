import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MotionReveal } from './MotionReveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24 border-t border-[#E3E7EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <div className="max-w-3xl">
            <h2 className="font-display font-bold text-3xl sm:text-[2.25rem] leading-[1.15] text-[#13161B] text-left">
              {siteConfig.faq.heading}
            </h2>

            <div className="mt-8 divide-y divide-[#E3E7EE] bg-white rounded-[12px] border border-[#E3E7EE]">
              {siteConfig.faq.items.map((item, index) => {
                const isOpen = openIndex === index;
                const buttonId = `faq-btn-${index}`;
                const panelId = `faq-panel-${index}`;

                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left font-display font-bold text-base sm:text-lg text-[#13161B] hover:text-[#1F6FE0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1F6FE0]"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#4A5160] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#1F6FE0]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-5 sm:px-6 pb-5 text-[15px] sm:text-[16px] leading-[1.6] text-[#4A5160]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
