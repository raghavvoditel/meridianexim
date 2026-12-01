import { siteConfig } from '../config/siteConfig';
import { MotionReveal } from './MotionReveal';

export function WhoItsForSection() {
  return (
    <section className="bg-white py-16 sm:py-20 border-t border-[#E3E7EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#13161B] text-left">
            {siteConfig.whoItsFor.heading}
          </h2>
        </MotionReveal>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.whoItsFor.items.map((item, idx) => (
            <MotionReveal key={item.role} delayMs={idx * 50}>
              <article className="h-full bg-white rounded-[12px] border border-[#E3E7EE] border-t-[3px] border-t-[#1F6FE0] p-5 text-left transition-transform duration-200 hover:-translate-y-0.5">
                <h3 className="font-display font-bold text-lg text-[#13161B]">{item.role}</h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#4A5160]">{item.description}</p>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
