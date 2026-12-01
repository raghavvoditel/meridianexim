import { siteConfig } from '../config/siteConfig';
import { MotionReveal } from './MotionReveal';

export function FindBuyersSection() {
  return (
    <section id="find-buyers" className="bg-[#0B1F3A] text-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <div className="max-w-2xl text-left">
            <h2 className="font-display font-bold text-3xl sm:text-[2.25rem] leading-[1.15] text-white text-balance">
              {siteConfig.findBuyers.heading}
            </h2>
            <p className="mt-3 text-[16px] sm:text-[17px] leading-[1.6] text-white/80">
              {siteConfig.findBuyers.subheading}
            </p>
          </div>
        </MotionReveal>

        <MotionReveal delayMs={60}>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: 6 numbered steps in a 2x3 grid connected by subtle hairline */}
            <div className="lg:col-span-7 relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-4 right-4 top-6 h-px bg-white/15 pointer-events-none"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative">
                {siteConfig.findBuyers.steps.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-[12px] border border-white/15 bg-white/[0.04] p-5 text-left"
                  >
                    <div className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] bg-[#1F6FE0] text-white font-display font-bold text-xs tabular-nums mb-3">
                      {step.number}
                    </div>
                    <h3 className="font-display font-bold text-base text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.6] text-white/75">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: White Buyer profile card */}
            <div className="lg:col-span-5">
              <aside className="bg-white text-[#13161B] rounded-[12px] border border-[#E3E7EE] p-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#E3E7EE]">
                  <span className="font-display font-bold text-sm text-[#0B1F3A]">
                    {siteConfig.findBuyers.buyerProfile.header}
                  </span>
                  <span className="text-xs font-semibold text-[#F2A93B] bg-[#0B1F3A] px-2.5 py-0.5 rounded-[6px]">
                    Verified
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-[#E3E7EE]">
                  {siteConfig.findBuyers.buyerProfile.fields.map((field) => (
                    <div
                      key={field.label}
                      className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                    >
                      <dt className="text-[#4A5160] shrink-0">{field.label}</dt>
                      <dd
                        className={`text-right font-semibold tabular-nums ${
                          field.label === 'Next action' ? 'text-[#1F6FE0]' : 'text-[#13161B]'
                        }`}
                      >
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
