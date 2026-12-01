export interface AuthSession {
  email: string;
  rememberMe: boolean;
  authenticatedAt: string;
}

export interface AuthResult {
  ok: boolean;
  session?: AuthSession;
  error?: string;
}

const SESSION_KEY = 'meridian_exim_session';

/**
 * Placeholder authentication service.
 * Replace the body of `authenticateUser` and `signOutUser` with your
 * identity provider (e.g., Supabase Auth `supabase.auth.signInWithPassword`)
 * when connecting your backend.
 */
export async function authenticateUser(params: {
  email: string;
  password: string;
  rememberMe: boolean;
}): Promise<AuthResult> {
  const email = params.email.trim();
  const password = params.password;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Enter a valid business email address.' };
  }

  if (!password || password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }

  // Simulated network latency for placeholder auth flow
  await new Promise((resolve) => setTimeout(resolve, 650));

  const session: AuthSession = {
    email,
    rememberMe: params.rememberMe,
    authenticatedAt: new Date().toISOString(),
  };

  try {
    const storage = params.rememberMe ? window.localStorage : window.sessionStorage;
    storage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors in restricted browser contexts
  }

  return { ok: true, session };
}

export function getStoredSession(): AuthSession | null {
  try {
    const raw =
      window.localStorage.getItem(SESSION_KEY) ||
      window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export async function signOutUser(): Promise<void> {
  try {
    window.localStorage.removeItem(SESSION_KEY);
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

export async function requestPasswordReset(email: string): Promise<{ ok: boolean; message: string }> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return { ok: false, message: 'Enter your work email above first to receive reset instructions.' };
  }
  return {
    ok: true,
    message: `If an account exists for ${email.trim()}, reset instructions have been queued by your account administrator.`,
  };
}
