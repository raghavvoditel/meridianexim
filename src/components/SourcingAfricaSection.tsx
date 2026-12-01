import { Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MotionReveal } from './MotionReveal';

export function SourcingAfricaSection() {
  return (
    <section id="sourcing" className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24 border-t border-[#E3E7EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left: Sourcing bullets */}
            <div className="lg:col-span-6 text-left flex flex-col justify-center">
              <h3 className="font-display font-bold text-2xl sm:text-[2rem] leading-[1.18] text-[#13161B] text-balance">
                {siteConfig.sourcingAfrica.sourcing.heading}
              </h3>

              <ul className="mt-6 space-y-3.5">
                {siteConfig.sourcingAfrica.sourcing.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[16px] leading-[1.6] text-[#4A5160]"
                  >
                    <Check
                      className="w-5 h-5 text-[#1F6FE0] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Navy Africa card */}
            <div className="lg:col-span-6">
              <div className="h-full bg-[#0B1F3A] text-white rounded-[12px] p-7 sm:p-9 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wider text-[#F2A93B] mb-3">
                  REGIONAL COVERAGE
                </p>
                <h3 className="font-display font-bold text-2xl sm:text-[1.75rem] leading-[1.2] text-white text-balance">
                  {siteConfig.sourcingAfrica.africa.heading}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.65] text-white/85">
                  {siteConfig.sourcingAfrica.africa.body}
                </p>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
