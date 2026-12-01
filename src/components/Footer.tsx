import { MessageCircle } from 'lucide-react';
import { getWhatsAppHref, siteConfig } from '../config/siteConfig';
import { Wordmark } from './Wordmark';

interface FooterProps {
  onNavigate: (path: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Footer({ onNavigate, onScrollToSection }: FooterProps) {
  const handleLink = (href: string) => {
    if (href.startsWith('#')) {
      onScrollToSection(href.slice(1));
    } else {
      onNavigate(href);
    }
  };

  return (
    <>
      <footer className="bg-[#0B1F3A] text-white border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 text-left">
              <Wordmark
                variant="light"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              />
              <p className="mt-3 text-sm text-white/75 max-w-sm leading-relaxed">
                {siteConfig.brand.tagline}
              </p>
            </div>

            <div className="md:col-span-2 text-left">
              <h3 className="text-xs font-semibold tracking-wider text-white/60 uppercase mb-3">
                Platform
              </h3>
              <ul className="space-y-2.5 text-sm">
                {siteConfig.footer.platformLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLink(link.href);
                      }}
                      className="text-white/85 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 text-left">
              <h3 className="text-xs font-semibold tracking-wider text-white/60 uppercase mb-3">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                {siteConfig.footer.companyLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLink(link.href);
                      }}
                      className="text-white/85 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 text-left">
              <h3 className="text-xs font-semibold tracking-wider text-white/60 uppercase mb-3">
                Contact
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>{siteConfig.contact.phone}</li>
                <li>{siteConfig.contact.email}</li>
                <li>{siteConfig.contact.location}</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
            <p>{siteConfig.brand.copyright}</p>
            <div className="flex items-center gap-5">
              {siteConfig.footer.legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.href);
                  }}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={getWhatsAppHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#0B1F3A] text-white border border-white/25 shadow-md hover:bg-[#1F6FE0] transition-colors text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FE0]"
      >
        <MessageCircle className="w-4 h-4 text-[#F2A93B]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
