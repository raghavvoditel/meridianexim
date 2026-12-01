import { useEffect, useState, type FormEvent } from 'react';
import { Search, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export function HeroSection({ onNavigate, onScrollToSection }: HeroSectionProps) {
  const [searchType, setSearchType] = useState<string>(siteConfig.hero.searchTypes[0]);
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState<string>(siteConfig.hero.countries[0]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setModalOpen(true);
  };

  return (
    <>
      <section className="bg-[#0B1F3A] hero-dot-grid text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column */}
            <div className="lg:col-span-7 text-left">
              <p className="text-xs font-semibold tracking-wider text-[#F2A93B] mb-4">
                {siteConfig.hero.kicker}
              </p>

              <h1 className="font-display font-extrabold text-[2.25rem] sm:text-[2.85rem] lg:text-[3.35rem] leading-[1.08] tracking-[-0.01em] text-white max-w-2xl text-balance">
                {siteConfig.hero.headline}
              </h1>

              <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-white/80 max-w-2xl">
                {siteConfig.hero.subheadline}
              </p>

              {/* Search bar */}
              <form
                onSubmit={handleSearchSubmit}
                aria-label="Search trade shipments"
                className="mt-8 bg-white rounded-[12px] p-2 border border-[#E3E7EE] shadow-sm"
              >
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2">
                  <div className="md:w-36 shrink-0">
                    <label htmlFor="hero-search-type" className="sr-only">
                      Search category
                    </label>
                    <select
                      id="hero-search-type"
                      value={searchType}
                      onChange={(e) => setSearchType(e.target.value)}
                      className="w-full h-11 px-3 rounded-[8px] bg-[#F7F8FA] border border-[#E3E7EE] text-sm font-medium text-[#13161B] focus-visible:outline-2 focus-visible:outline-[#1F6FE0]"
                    >
                      {siteConfig.hero.searchTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex-1 min-w-0">
                    <label htmlFor="hero-search-query" className="sr-only">
                      Product, HS Code, or Company
                    </label>
                    <input
                      id="hero-search-query"
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={siteConfig.hero.searchPlaceholder}
                      className="w-full h-11 px-3 rounded-[8px] text-sm text-[#13161B] placeholder:text-[#4A5160]/70 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FE0]"
                    />
                  </div>

                  <div className="md:w-40 shrink-0">
                    <label htmlFor="hero-search-country" className="sr-only">
                      Country
                    </label>
                    <select
                      id="hero-search-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full h-11 px-3 rounded-[8px] bg-[#F7F8FA] border border-[#E3E7EE] text-sm font-medium text-[#13161B] focus-visible:outline-2 focus-visible:outline-[#1F6FE0]"
                    >
                      {siteConfig.hero.countries.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="h-11 px-5 rounded-[8px] bg-[#1F6FE0] hover:bg-[#195EC0] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FE0]"
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                    <span>{siteConfig.hero.searchButton}</span>
                  </button>
                </div>
              </form>

              {/* CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onScrollToSection('contact')}
                  className="px-6 py-3 rounded-[8px] bg-[#F2A93B] hover:bg-[#E0992B] text-[#0B1F3A] text-sm font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2A93B]"
                >
                  {siteConfig.hero.primaryCta}
                </button>
                <button
                  type="button"
                  onClick={() => onScrollToSection('trade-data')}
                  className="px-6 py-3 rounded-[8px] border border-white/35 hover:border-white/70 hover:bg-white/5 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {siteConfig.hero.secondaryCta}
                </button>
              </div>
            </div>

            {/* Right column: Realistic HTML dashboard card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-[#13161B] rounded-[12px] border border-[#E3E7EE] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E3E7EE]">
                  <span className="font-display font-bold text-sm text-[#0B1F3A]">
                    Workspace Overview
                  </span>
                  <span className="text-xs font-medium text-[#4A5160]">
                    {siteConfig.hero.dashboard.badge}
                  </span>
                </div>

                {/* 4 summary tiles */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {siteConfig.hero.dashboard.tiles.map((tile) => (
                    <div
                      key={tile.label}
                      className="rounded-[8px] bg-[#F7F8FA] border border-[#E3E7EE] p-3"
                    >
                      <div className="text-xs text-[#4A5160] leading-snug">{tile.label}</div>
                      <div className="mt-1 font-display font-bold text-xl text-[#0B1F3A] tabular-nums">
                        {tile.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Horizontal bar chart */}
                <div className="mt-5 pt-4 border-t border-[#E3E7EE]">
                  <div className="text-xs font-semibold text-[#13161B] mb-3">
                    {siteConfig.hero.dashboard.chartTitle}
                  </div>
                  <div className="space-y-2.5">
                    {siteConfig.hero.dashboard.markets.map((market) => (
                      <div key={market.name} className="grid grid-cols-12 items-center gap-2 text-xs">
                        <span className="col-span-3 text-[#4A5160] font-medium truncate">
                          {market.name}
                        </span>
                        <div className="col-span-6 h-2.5 bg-[#F7F8FA] border border-[#E3E7EE] rounded-[4px] overflow-hidden">
                          <div
                            className="h-full bg-[#1F6FE0] rounded-[3px]"
                            style={{ width: `${market.share}%` }}
                          />
                        </div>
                        <span className="col-span-3 text-right font-semibold text-[#0B1F3A] tabular-nums">
                          {market.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amber-bordered alert */}
                <div className="mt-5 rounded-[8px] border border-[#F2A93B] bg-[#F2A93B]/10 p-3.5">
                  <p className="text-xs leading-relaxed text-[#13161B]">
                    <span className="font-semibold text-[#0B1F3A]">AI price alert: </span>
                    {siteConfig.hero.dashboard.alertText.replace('AI price alert: ', '')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Thin white strip of 4 facts */}
        <div className="bg-white text-[#13161B] border-y border-[#E3E7EE]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E3E7EE]">
              {siteConfig.factStrip.map((fact) => (
                <div
                  key={fact}
                  className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0 text-sm font-semibold text-[#0B1F3A] tabular-nums"
                >
                  {fact}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Industries we cover */}
        <div className="bg-white border-b border-[#E3E7EE]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold text-[#4A5160] mr-1">
              {siteConfig.industries.label}:
            </span>
            {siteConfig.industries.items.map((industry) => (
              <span
                key={industry}
                className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F7F8FA] border border-[#E3E7EE] text-xs font-medium text-[#4A5160]"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Search gate modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/60"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-[12px] border border-[#E3E7EE] max-w-md w-full p-6 text-left shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2
                id="search-modal-title"
                className="font-display font-bold text-xl text-[#13161B]"
              >
                {siteConfig.hero.modal.title}
              </h2>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-[8px] text-[#4A5160] hover:text-[#13161B] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {query.trim() && (
              <p className="mt-2 text-xs text-[#4A5160] bg-[#F7F8FA] border border-[#E3E7EE] rounded-[8px] px-3 py-2">
                Query: <span className="font-semibold text-[#13161B]">{searchType}</span> —{' '}
                <span className="font-semibold text-[#13161B]">{query.trim()}</span> ({country})
              </p>
            )}

            <p className="mt-3 text-sm text-[#4A5160] leading-relaxed">
              {siteConfig.hero.modal.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  onNavigate('/login');
                }}
                className="px-5 py-2.5 rounded-[8px] bg-[#1F6FE0] hover:bg-[#195EC0] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {siteConfig.hero.modal.loginButton}
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  onScrollToSection('contact');
                }}
                className="px-5 py-2.5 rounded-[8px] border border-[#E3E7EE] hover:bg-[#F7F8FA] text-[#0B1F3A] text-sm font-semibold transition-colors cursor-pointer"
              >
                {siteConfig.hero.modal.demoButton}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
