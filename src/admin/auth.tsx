import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { api, API_URL, ApiError } from '../api';

export type StaffRole = 'admin' | 'recruiter';
export interface StaffUser {
  id: string;
  email: string;
  full_name: string;
  role: StaffRole;
  is_active: boolean;
  last_login_at: string | null;
  created_at: string;
}

const KEY = 'ss-admin-session';

interface Session {
  token: string;
  user: StaffUser;
}

function readSession(): Session | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Session | null;
    if (!s?.token) return null;
    // Drop an expired token straight away.
    const { exp } = JSON.parse(atob(s.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))) as { exp?: number };
    if (exp && exp * 1000 < Date.now()) return null;
    return s;
  } catch {
    return null;
  }
}

interface AuthValue {
  user: StaffUser | null;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  /** Calls the API with the staff token. Signs out on 401. */
  request: <T>(path: string, init?: RequestInit) => Promise<T>;
  /** Downloads a protected file (CV, CSV). */
  download: (path: string, fallbackName: string) => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(readSession);

  const logout = useCallback(() => {
    sessionStorage.removeItem(KEY);
    setSession(null);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await api<{ accessToken: string; user: StaffUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    const s = { token: res.accessToken, user: res.user };
    sessionStorage.setItem(KEY, JSON.stringify(s));
    setSession(s);
  }, []);

  const request = useCallback(
    async <T,>(path: string, init: RequestInit = {}) => {
      try {
        return await api<T>(path, { ...init, headers: { ...init.headers, Authorization: `Bearer ${session?.token ?? ''}` } });
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) logout();
        throw err;
      }
    },
    [session?.token, logout],
  );

  const download = useCallback(
    async (path: string, fallbackName: string) => {
      const res = await fetch(`${API_URL}${path}`, { headers: { Authorization: `Bearer ${session?.token ?? ''}` } });
      if (res.status === 401) logout();
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new ApiError(data?.message ?? 'Download failed.', res.status);
      }
      const name = /filename="([^"]+)"/.exec(res.headers.get('content-disposition') ?? '')?.[1] ?? fallbackName;
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    [session?.token, logout],
  );

  const value = useMemo<AuthValue>(
    () => ({ user: session?.user ?? null, isAdmin: session?.user.role === 'admin', login, logout, request, download }),
    [session, login, logout, request, download],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const v = useContext(AuthContext);
  if (!v) throw new Error('useAuth must be used inside AuthProvider');
  return v;
}
