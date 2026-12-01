import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Wordmark } from './Wordmark';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}

export function LegalPage({ type, onNavigate }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col">
      <header className="bg-white border-b border-[#E3E7EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Wordmark variant="dark" onClick={() => onNavigate('/')} />
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A5160] hover:text-[#0B1F3A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to home</span>
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-[800px] w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 text-left">
        <div className="bg-white rounded-[12px] border border-[#E3E7EE] p-6 sm:p-10">
          <h1 className="font-display font-bold text-3xl text-[#13161B]">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h1>
          <p className="mt-2 text-xs text-[#4A5160]">Last updated: 2026 · {siteConfig.brand.name}</p>

          <div className="mt-6 space-y-5 text-[15px] leading-[1.65] text-[#4A5160]">
            {isPrivacy ? (
              <>
                <p>
                  {siteConfig.brand.name} collects business contact information submitted through our
                  demo request forms solely to respond to inquiries and configure client trade
                  intelligence workspaces.
                </p>
                <p>
                  We do not sell or share client inquiry details, product HS codes, or sourcing
                  specifications with third parties. Workspace access is restricted to authorised
                  company personnel.
                </p>
                <p>
                  For data privacy requests, contact {siteConfig.contact.email}.
                </p>
              </>
            ) : (
              <>
                <p>
                  Access to the {siteConfig.brand.name} platform is provided under an active company
                  service agreement. Shipment records and price benchmarks are compiled from customs
                  and trade filings across covered jurisdictions.
                </p>
                <p>
                  Client logins are provisioned for internal team members of the subscribing company
                  and may not be resold or redistributed.
                </p>
                <p>
                  For account or service inquiries, contact {siteConfig.contact.email}.
                </p>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
