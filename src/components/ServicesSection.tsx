import { Database, Globe, Layers, Send, TrendingDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MotionReveal } from './MotionReveal';

const iconMap = {
  Database,
  Globe,
  TrendingDown,
  Send,
  Layers,
};

export function ServicesSection() {
  const topServices = siteConfig.services.items.filter((s) => s.size === 'large');
  const bottomServices = siteConfig.services.items.filter((s) => s.size === 'small');

  return (
    <section id="platform" className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24 border-t border-[#E3E7EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <div className="max-w-2xl text-left">
            <h2 className="font-display font-bold text-3xl sm:text-[2.25rem] leading-[1.15] text-[#13161B]">
              {siteConfig.services.heading}
            </h2>
            <p className="mt-3 text-[16px] sm:text-[17px] leading-[1.6] text-[#4A5160]">
              {siteConfig.services.subheading}
            </p>
          </div>
        </MotionReveal>

        {/* Top row: 2 large cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {topServices.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <MotionReveal key={service.number} delayMs={idx * 60}>
                <article className="h-full bg-white rounded-[12px] border border-[#E3E7EE] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-display font-bold text-sm text-[#1F6FE0] tabular-nums">
                        {service.number}
                      </span>
                      <Icon className="w-5 h-5 text-[#4A5160]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#13161B]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[16px] leading-[1.6] text-[#4A5160]">
                      {service.description}
                    </p>
                  </div>

                  {service.example && (
                    <div className="mt-5 bg-[#F7F8FA] border-l-2 border-[#F2A93B] px-4 py-3 rounded-r-[8px]">
                      <p className="text-sm leading-relaxed text-[#13161B]">
                        <span className="font-semibold text-[#0B1F3A]">Example: </span>
                        {service.example}
                      </p>
                    </div>
                  )}
                </article>
              </MotionReveal>
            );
          })}
        </div>

        {/* Bottom row: 3 smaller cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {bottomServices.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <MotionReveal key={service.number} delayMs={(idx + 2) * 60}>
                <article className="h-full bg-white rounded-[12px] border border-[#E3E7EE] p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-display font-bold text-sm text-[#1F6FE0] tabular-nums">
                        {service.number}
                      </span>
                      <Icon className="w-5 h-5 text-[#4A5160]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#13161B]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#4A5160]">
                      {service.description}
                    </p>
                  </div>

                  {service.example && (
                    <div className="mt-5 bg-[#F7F8FA] border-l-2 border-[#F2A93B] px-3.5 py-2.5 rounded-r-[8px]">
                      <p className="text-sm leading-relaxed text-[#13161B]">
                        <span className="font-semibold text-[#0B1F3A]">Example: </span>
                        {service.example}
                      </p>
                    </div>
                  )}
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
