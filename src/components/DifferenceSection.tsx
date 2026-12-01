import { Check, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MotionReveal } from './MotionReveal';

export function DifferenceSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-t border-[#E3E7EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <div className="max-w-2xl text-left">
            <h2 className="font-display font-bold text-3xl sm:text-[2.25rem] leading-[1.15] text-[#13161B] text-balance">
              {siteConfig.difference.heading}
            </h2>
          </div>
        </MotionReveal>

        <MotionReveal delayMs={60}>
          <div className="mt-8 bg-white rounded-[12px] border border-[#E3E7EE] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E3E7EE]">
                    <th className="py-4 px-5 text-sm font-semibold text-[#13161B] bg-[#F7F8FA] w-[52%]">
                      {siteConfig.difference.columns[0]}
                    </th>
                    <th className="py-4 px-5 text-sm font-semibold text-[#4A5160] bg-[#F7F8FA] text-center w-[24%]">
                      {siteConfig.difference.columns[1]}
                    </th>
                    <th className="py-4 px-5 text-sm font-bold text-white bg-[#0B1F3A] text-center w-[24%]">
                      {siteConfig.difference.columns[2]}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E7EE]">
                  {siteConfig.difference.rows.map((row) => (
                    <tr key={row.label}>
                      <td className="py-3.5 px-5 text-sm font-medium text-[#13161B]">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-5 text-center text-sm text-[#4A5160]">
                        {row.typicalText ? (
                          <span>{row.typicalText}</span>
                        ) : row.typical ? (
                          <span className="inline-flex items-center justify-center" aria-label="Included">
                            <Check className="w-4 h-4 text-[#1F6FE0]" />
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center" aria-label="Not included">
                            <X className="w-4 h-4 text-[#4A5160]/60" />
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-center text-sm font-semibold text-[#0B1F3A] bg-[#1F6FE0]/[0.04]">
                        {row.meridianText ? (
                          <span className="text-[#1F6FE0]">{row.meridianText}</span>
                        ) : row.meridian ? (
                          <span className="inline-flex items-center justify-center" aria-label="Included">
                            <Check className="w-4 h-4 text-[#1F6FE0]" />
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center" aria-label="Not included">
                            <X className="w-4 h-4 text-[#4A5160]" />
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </MotionReveal>

        {/* 3 proof cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.difference.proofCards.map((card, idx) => (
            <MotionReveal key={card.title} delayMs={idx * 60}>
              <article className="h-full bg-[#F7F8FA] rounded-[12px] border border-[#E3E7EE] p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#13161B]">{card.title}</h3>

                  {card.kind === 'unit-price' && (
                    <div className="mt-3 rounded-[8px] bg-white border border-[#E3E7EE] p-3.5 text-sm space-y-1 tabular-nums">
                      <div className="text-[#B91C1C] line-through font-medium">
                        {card.struckText}
                      </div>
                      <div className="text-[#15803D] font-bold">{card.actualText}</div>
                    </div>
                  )}

                  {card.kind === 'price-swing' && (
                    <div className="mt-3 rounded-[8px] bg-white border border-[#E3E7EE] p-3.5 text-sm font-semibold text-[#0B1F3A] tabular-nums">
                      {card.highlight}
                    </div>
                  )}

                  {card.kind === 'hidden-shipments' && (
                    <div className="mt-3 rounded-[8px] bg-white border border-[#E3E7EE] p-3.5 text-sm font-semibold text-[#0B1F3A]">
                      {card.highlight}
                    </div>
                  )}
                </div>

                <p className="mt-4 text-sm leading-[1.6] text-[#4A5160]">{card.body}</p>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
