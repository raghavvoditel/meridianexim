import { useState } from 'react';
import { Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MotionReveal } from './MotionReveal';

type TabId = (typeof siteConfig.platform.tabs)[number]['id'];

export function PlatformSection() {
  const [activeTab, setActiveTab] = useState<TabId>('competitors');

  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20 lg:py-24 border-t border-[#E3E7EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <div className="max-w-2xl text-left">
            <h2 className="font-display font-bold text-3xl sm:text-[2.25rem] leading-[1.15] text-[#13161B] text-balance">
              {siteConfig.platform.heading}
            </h2>
            <p className="mt-3 text-[16px] sm:text-[17px] leading-[1.6] text-[#4A5160]">
              {siteConfig.platform.subheading}
            </p>
          </div>
        </MotionReveal>

        <MotionReveal delayMs={60}>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Tabbed product preview */}
            <div className="lg:col-span-7 bg-[#F7F8FA] rounded-[12px] border border-[#E3E7EE] overflow-hidden">
              {/* Tab strip */}
              <div
                role="tablist"
                aria-label="Platform capabilities preview"
                className="flex items-center gap-1 p-2 bg-white border-b border-[#E3E7EE] overflow-x-auto"
              >
                {siteConfig.platform.tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      id={`tab-${tab.id}`}
                      aria-selected={isActive}
                      aria-controls={`panel-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3.5 py-2 rounded-[8px] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1F6FE0] ${
                        isActive
                          ? 'bg-[#0B1F3A] text-white'
                          : 'text-[#4A5160] hover:text-[#13161B] hover:bg-[#F7F8FA]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab panels */}
              <div className="p-4 sm:p-6 bg-white">
                {activeTab === 'competitors' && (
                  <div
                    role="tabpanel"
                    id="panel-competitors"
                    aria-labelledby="tab-competitors"
                    className="overflow-x-auto"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-[#13161B]">
                        Competitor export benchmarks
                      </span>
                      <span className="text-xs text-[#4A5160]">USD FOB / CIF unit pricing</span>
                    </div>
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[#E3E7EE] text-xs text-[#4A5160]">
                          <th className="py-2.5 pr-3 font-semibold">Product</th>
                          <th className="py-2.5 px-3 font-semibold">Market</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Volume</th>
                          <th className="py-2.5 pl-3 font-semibold text-right">Unit Price</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E3E7EE]">
                        {siteConfig.platform.competitorsData.map((row) => (
                          <tr key={row.product}>
                            <td className="py-3 pr-3 font-medium text-[#13161B]">{row.product}</td>
                            <td className="py-3 px-3 text-[#4A5160]">{row.destination}</td>
                            <td className="py-3 px-3 text-right text-[#4A5160] tabular-nums">
                              {row.volume}
                            </td>
                            <td className="py-3 pl-3 text-right font-semibold text-[#1F6FE0] tabular-nums whitespace-nowrap">
                              {row.price}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'buyers' && (
                  <div
                    role="tabpanel"
                    id="panel-buyers"
                    aria-labelledby="tab-buyers"
                    className="space-y-2.5"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#13161B]">
                        Active importers matched by HS code
                      </span>
                      <span className="text-xs text-[#4A5160]">Names masked in preview</span>
                    </div>
                    {siteConfig.platform.buyersData.map((buyer) => (
                      <div
                        key={buyer.name}
                        className="rounded-[8px] border border-[#E3E7EE] bg-[#F7F8FA] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#13161B]">{buyer.name}</div>
                          <div className="text-xs text-[#4A5160] mt-0.5 tabular-nums">
                            {buyer.masked} · Last import {buyer.lastImport}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-xs shrink-0">
                          <span className="font-semibold text-[#0B1F3A] tabular-nums">
                            Fit {buyer.fitScore}
                          </span>
                          <span className="font-semibold text-[#1F6FE0]">{buyer.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'prices' && (
                  <div role="tabpanel" id="panel-prices" aria-labelledby="tab-prices">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-[#13161B]">
                        Unit price benchmark (Galvanised steel coil · USD/MT)
                      </span>
                      <span className="text-xs text-[#4A5160]">Last 90 days</span>
                    </div>
                    <div className="space-y-3.5">
                      {siteConfig.platform.pricesData.map((bar) => (
                        <div key={bar.label} className="grid grid-cols-12 items-center gap-3">
                          <span className="col-span-4 sm:col-span-3 text-xs font-medium text-[#13161B]">
                            {bar.label}
                          </span>
                          <div className="col-span-5 sm:col-span-6 h-6 bg-[#F7F8FA] border border-[#E3E7EE] rounded-[6px] overflow-hidden p-0.5">
                            <div
                              className={`h-full rounded-[4px] ${
                                bar.highlight ? 'bg-[#F2A93B]' : 'bg-[#1F6FE0]'
                              }`}
                              style={{ width: `${bar.value}%` }}
                            />
                          </div>
                          <span
                            className={`col-span-3 text-right text-xs font-semibold tabular-nums ${
                              bar.highlight ? 'text-[#0B1F3A]' : 'text-[#4A5160]'
                            }`}
                          >
                            {bar.display}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'outreach' && (
                  <div role="tabpanel" id="panel-outreach" aria-labelledby="tab-outreach">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-[#13161B]">
                        Buyer outreach pipeline
                      </span>
                      <span className="text-xs text-[#4A5160]">Current campaign</span>
                    </div>
                    <div className="space-y-3">
                      {siteConfig.platform.outreachPipeline.map((stage) => (
                        <div key={stage.stage} className="grid grid-cols-12 items-center gap-3">
                          <span className="col-span-4 sm:col-span-3 text-xs font-semibold text-[#13161B]">
                            {stage.stage}
                          </span>
                          <div className="col-span-6 sm:col-span-7 h-5 bg-[#F7F8FA] border border-[#E3E7EE] rounded-[6px] overflow-hidden">
                            <div
                              className="h-full bg-[#0B1F3A] rounded-[4px]"
                              style={{ width: `${Math.max(stage.pct, 6)}%` }}
                            />
                          </div>
                          <span className="col-span-2 text-right text-sm font-bold text-[#1F6FE0] tabular-nums">
                            {stage.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: 2-column checklist */}
            <div className="lg:col-span-5">
              <div className="rounded-[12px] border border-[#E3E7EE] bg-[#F7F8FA] p-6">
                <h3 className="font-display font-bold text-lg text-[#13161B]">
                  Everything configured for your desk
                </h3>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-5 gap-y-4">
                  {siteConfig.platform.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#13161B]">
                      <Check
                        className="w-4 h-4 text-[#1F6FE0] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Amber callout */}
        <MotionReveal delayMs={100}>
          <div className="mt-8 rounded-[12px] border border-[#F2A93B] bg-[#F2A93B]/10 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B1F3A] tabular-nums shrink-0">
              {siteConfig.platform.callout.metric}
            </div>
            <p className="text-[16px] leading-[1.6] text-[#13161B] max-w-3xl">
              {siteConfig.platform.callout.text}
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
