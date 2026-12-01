import { siteConfig } from '../config/siteConfig';
import { getStoredSession, signOutUser } from '../services/authService';
import { Wordmark } from './Wordmark';

interface AppDashboardPlaceholderProps {
  onNavigate: (path: string) => void;
}

export function AppDashboardPlaceholder({ onNavigate }: AppDashboardPlaceholderProps) {
  const session = getStoredSession();

  const handleLogout = async () => {
    await signOutUser();
    onNavigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col">
      <header className="bg-white border-b border-[#E3E7EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Wordmark variant="dark" onClick={() => onNavigate('/')} />
          <div className="flex items-center gap-4">
            {session?.email && (
              <span className="hidden sm:inline text-sm text-[#4A5160]">{session.email}</span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-[8px] border border-[#E3E7EE] bg-white hover:bg-[#F7F8FA] text-sm font-semibold text-[#0B1F3A] transition-colors cursor-pointer"
            >
              {siteConfig.login.logoutLabel}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full bg-white rounded-[12px] border border-[#E3E7EE] p-8 text-left">
          <p className="text-xs font-semibold tracking-wider text-[#F2A93B] uppercase mb-2">
            WORKSPACE PROVISIONING
          </p>
          <h1 className="font-display font-bold text-2xl text-[#13161B]">
            {siteConfig.login.appPlaceholderTitle}
          </h1>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#4A5160]">
            {siteConfig.login.appPlaceholderBody}
          </p>

          <div className="mt-6 pt-5 border-t border-[#E3E7EE] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-[8px] bg-[#1F6FE0] hover:bg-[#195EC0] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {siteConfig.login.logoutLabel}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-4 py-2 rounded-[8px] border border-[#E3E7EE] hover:bg-[#F7F8FA] text-sm font-semibold text-[#0B1F3A] transition-colors cursor-pointer"
            >
              Back to home
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
