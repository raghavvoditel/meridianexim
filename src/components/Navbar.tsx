import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Wordmark } from './Wordmark';

interface NavbarProps {
  onNavigate: (path: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Navbar({ onNavigate, onScrollToSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith('#')) {
      onScrollToSection(href.slice(1));
    } else {
      onNavigate(href);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E3E7EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <Wordmark
          variant="dark"
          onClick={() => {
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A5160]"
        >
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="hover:text-[#0B1F3A] hover:underline underline-offset-4 decoration-[#1F6FE0] transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F6FE0]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('/login');
            }}
            className="px-2.5 sm:px-3 py-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#1F6FE0] transition-colors whitespace-nowrap shrink-0 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FE0] cursor-pointer"
          >
            {siteConfig.nav.loginLabel}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('#contact')}
            className="px-3.5 sm:px-4 py-2 text-sm font-semibold text-white bg-[#1F6FE0] hover:bg-[#195EC0] rounded-[8px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FE0] cursor-pointer"
          >
            {siteConfig.nav.ctaLabel}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-[#E3E7EE] text-[#0B1F3A] hover:bg-[#F7F8FA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FE0] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E3E7EE] bg-white">
          <nav aria-label="Mobile" className="max-w-[1200px] mx-auto px-4 py-3 flex flex-col">
            {siteConfig.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="py-3 text-base font-medium text-[#13161B] border-b border-[#E3E7EE] last:border-b-0 hover:text-[#1F6FE0] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
