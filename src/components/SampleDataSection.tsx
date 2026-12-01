import { siteConfig } from '../config/siteConfig';
import { MotionReveal } from './MotionReveal';

export function SampleDataSection() {
  return (
    <section id="trade-data" className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24 border-t border-[#E3E7EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <div className="max-w-2xl text-left">
            <h2 className="font-display font-bold text-3xl sm:text-[2.25rem] leading-[1.15] text-[#13161B]">
              {siteConfig.sampleData.heading}
            </h2>
            <p className="mt-3 text-[16px] sm:text-[17px] leading-[1.6] text-[#4A5160]">
              {siteConfig.sampleData.subheading}
            </p>
          </div>
        </MotionReveal>

        <MotionReveal delayMs={60}>
          <div className="mt-8">
            <p className="text-xs font-semibold text-[#4A5160] mb-2.5">
              {siteConfig.sampleData.tableLabel}
            </p>

            <div className="bg-white rounded-[12px] border border-[#E3E7EE] overflow-hidden">
              <div className="overflow-x-auto max-h-[440px]">
                <table className="w-full min-w-[920px] text-left border-collapse text-sm">
                  <thead className="sticky top-0 z-10 bg-[#0B1F3A] text-white">
                    <tr>
                      {siteConfig.sampleData.columns.map((col, index) => {
                        const isNumeric = index === 3 || index === 5 || index === 6;
                        return (
                          <th
                            key={col}
                            className={`py-3.5 px-4 text-xs font-semibold whitespace-nowrap ${
                              isNumeric ? 'text-right' : 'text-left'
                            }`}
                          >
                            {col}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3E7EE]">
                    {siteConfig.sampleData.rows.map((row, idx) => (
                      <tr
                        key={`${row.date}-${row.hsCode}`}
                        className={idx % 2 === 1 ? 'bg-[#F7F8FA]' : 'bg-white'}
                      >
                        <td className="py-3.5 px-4 text-[#4A5160] tabular-nums whitespace-nowrap">
                          {row.date}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#1F6FE0] tabular-nums whitespace-nowrap">
                          {row.hsCode}
                        </td>
                        <td className="py-3.5 px-4 text-[#13161B] font-medium">
                          {row.description}
                        </td>
                        <td className="py-3.5 px-4 text-right text-[#13161B] tabular-nums whitespace-nowrap">
                          {row.qty}
                        </td>
                        <td className="py-3.5 px-4 text-[#4A5160] whitespace-nowrap">{row.unit}</td>
                        <td className="py-3.5 px-4 text-right text-[#13161B] font-medium tabular-nums whitespace-nowrap">
                          {row.valueUsd}
                        </td>
                        <td className="py-3.5 px-4 text-right font-semibold text-[#0B1F3A] tabular-nums whitespace-nowrap">
                          {row.unitPriceUsd}
                        </td>
                        <td className="py-3.5 px-4 text-[#4A5160] font-mono text-xs whitespace-nowrap">
                          {row.consignee}
                        </td>
                        <td className="py-3.5 px-4 text-[#13161B] whitespace-nowrap">
                          {row.destination}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-3 text-xs text-[#4A5160]">{siteConfig.sampleData.footnote}</p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
