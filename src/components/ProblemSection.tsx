import { siteConfig } from '../config/siteConfig';
import { MotionReveal } from './MotionReveal';

export function ProblemSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 text-left">
              <h2 className="font-display font-bold text-3xl sm:text-[2.25rem] leading-[1.15] text-[#13161B] text-balance">
                {siteConfig.problem.heading}
              </h2>
              <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-[#4A5160]">
                {siteConfig.problem.body}
              </p>
            </div>

            <div className="lg:col-span-6">
              <blockquote className="bg-[#0B1F3A] text-white rounded-[12px] p-6 sm:p-8 border border-[#0B1F3A]">
                <p className="text-[16px] sm:text-[17px] leading-[1.65] text-white/95 font-normal">
                  “{siteConfig.problem.quote}”
                </p>
              </blockquote>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
