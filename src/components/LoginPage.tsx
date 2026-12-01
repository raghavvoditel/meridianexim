import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { authenticateUser, requestPasswordReset } from '../services/authService';
import { Wordmark } from './Wordmark';

interface LoginPageProps {
  onNavigate: (path: string) => void;
  onRequestAccess: () => void;
}

export function LoginPage({ onNavigate, onRequestAccess }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');
  const [resetNotice, setResetNotice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setEmailError('');
    setPasswordError('');
    setFormError('');
    setResetNotice('');

    let hasError = false;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Enter a valid work email address.');
      hasError = true;
    }
    if (!password || password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      hasError = true;
    }
    if (hasError) return;

    setLoading(true);
    try {
      const result = await authenticateUser({ email, password, rememberMe });
      if (!result.ok) {
        setFormError(result.error || 'Unable to sign in.');
        return;
      }
      onNavigate('/app');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setFormError('');
    setResetNotice('');
    const res = await requestPasswordReset(email);
    if (res.ok) {
      setResetNotice(res.message);
    } else {
      setEmailError(res.message);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left half (navy, hidden on mobile) */}
      <aside className="hidden lg:flex flex-col justify-between bg-[#0B1F3A] hero-dot-grid text-white p-10 xl:p-14">
        <div>
          <Wordmark variant="light" onClick={() => onNavigate('/')} />
          <h1 className="mt-10 font-display font-bold text-3xl xl:text-4xl leading-tight text-white max-w-md text-balance">
            {siteConfig.login.leftHeadline}
          </h1>
        </div>

        {/* Small blurred dashboard preview */}
        <div className="my-8 relative rounded-[12px] border border-white/15 bg-white/5 p-5 overflow-hidden select-none">
          <div className="blur-[2.5px] opacity-80 space-y-4 pointer-events-none" aria-hidden="true">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[8px] bg-white/10 p-3">
                <div className="text-[11px] text-white/70">Shipments</div>
                <div className="font-display font-bold text-lg text-white tabular-nums">80,214</div>
              </div>
              <div className="rounded-[8px] bg-white/10 p-3">
                <div className="text-[11px] text-white/70">Active buyers</div>
                <div className="font-display font-bold text-lg text-white tabular-nums">1,248</div>
              </div>
              <div className="rounded-[8px] bg-white/10 p-3">
                <div className="text-[11px] text-white/70">Target price</div>
                <div className="font-display font-bold text-lg text-[#F2A93B] tabular-nums">
                  $815/MT
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 rounded bg-white/15 w-5/6" />
              <div className="h-3 rounded bg-white/10 w-4/6" />
              <div className="h-3 rounded bg-white/10 w-3/4" />
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-white/10 text-xs text-white/70">
            Client workspace · 65+ country customs coverage
          </div>
        </div>

        <p className="text-xs text-white/60">{siteConfig.brand.copyright}</p>
      </aside>

      {/* Right half (white) */}
      <main className="flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <Wordmark variant="dark" onClick={() => onNavigate('/')} />
          </div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A5160] hover:text-[#0B1F3A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to site</span>
          </a>
        </div>

        <div className="w-full max-w-md mx-auto my-auto py-10 text-left">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#13161B]">
            {siteConfig.login.title}
          </h2>
          <p className="mt-2 text-sm text-[#4A5160]">
            Enter your company credentials to open your trade intelligence workspace.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            {formError && (
              <div
                role="alert"
                className="rounded-[8px] border border-[#B91C1C]/30 bg-[#B91C1C]/5 px-3.5 py-2.5 text-sm text-[#B91C1C]"
              >
                {formError}
              </div>
            )}

            {resetNotice && (
              <div
                role="status"
                className="rounded-[8px] border border-[#1F6FE0]/30 bg-[#1F6FE0]/5 px-3.5 py-2.5 text-sm text-[#0B1F3A]"
              >
                {resetNotice}
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-[#13161B] mb-1.5">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                aria-invalid={Boolean(emailError)}
                className={`w-full h-11 px-3.5 rounded-[8px] border text-sm text-[#13161B] bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FE0] ${
                  emailError ? 'border-[#B91C1C]' : 'border-[#E3E7EE]'
                }`}
              />
              {emailError && <p className="mt-1 text-xs text-[#B91C1C]">{emailError}</p>}
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-[#13161B] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={Boolean(passwordError)}
                  className={`w-full h-11 pl-3.5 pr-11 rounded-[8px] border text-sm text-[#13161B] bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FE0] ${
                    passwordError ? 'border-[#B91C1C]' : 'border-[#E3E7EE]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-[6px] text-[#4A5160] hover:text-[#13161B] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passwordError && <p className="mt-1 text-xs text-[#B91C1C]">{passwordError}</p>}
            </div>

            <div className="flex items-center justify-between gap-4 text-sm">
              <label className="inline-flex items-center gap-2 text-[#4A5160] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-[#1F6FE0] rounded"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm font-medium text-[#1F6FE0] hover:underline underline-offset-4 cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-[8px] bg-[#1F6FE0] hover:bg-[#195EC0] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FE0]"
            >
              {loading ? 'Signing in...' : siteConfig.login.submitLabel}
            </button>
          </form>

          <p className="mt-6 text-sm text-[#4A5160]">
            {siteConfig.login.noAccessPrefix}{' '}
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onRequestAccess();
              }}
              className="font-semibold text-[#1F6FE0] hover:underline underline-offset-4"
            >
              {siteConfig.login.noAccessLink}
            </a>
          </p>
        </div>

        <div className="text-xs text-[#4A5160] lg:hidden">{siteConfig.brand.copyright}</div>
      </main>
    </div>
  );
}
