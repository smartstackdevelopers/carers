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

/** Signs a staff member in and keeps the session for the dashboard (also used by the website's Sign in page). */
export async function staffLogin(email: string, password: string): Promise<Session> {
  const res = await api<{ accessToken: string; user: StaffUser }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  const s = { token: res.accessToken, user: res.user };
  sessionStorage.setItem(KEY, JSON.stringify(s));
  return s;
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
  /** Sends a large file with the staff token, reporting progress from 0 to 1. */
  upload: <T>(path: string, body: FormData, onProgress?: (done: number) => void) => Promise<T>;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(readSession);

  const logout = useCallback(() => {
    sessionStorage.removeItem(KEY);
    setSession(null);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setSession(await staffLogin(email, password));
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

  // fetch() cannot report upload progress, so this uses XMLHttpRequest.
  const upload = useCallback(
    <T,>(path: string, body: FormData, onProgress?: (done: number) => void) =>
      new Promise<T>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `${API_URL}${path}`);
        xhr.setRequestHeader('Accept', 'application/json');
        xhr.setRequestHeader('Authorization', `Bearer ${session?.token ?? ''}`);
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) onProgress?.(e.loaded / e.total);
        };
        xhr.onerror = () => reject(new ApiError('We could not reach our server. Please check your connection and try again.', 0));
        xhr.onload = () => {
          let data: { message?: unknown; field?: string; fields?: Record<string, string> } = {};
          try {
            data = JSON.parse(xhr.responseText || '{}');
          } catch {
            /* not JSON */
          }
          if (xhr.status >= 200 && xhr.status < 300) return resolve(data as T);
          if (xhr.status === 401) logout();
          const fields = { ...(data.fields ?? {}) };
          if (data.field && typeof data.message === 'string') fields[data.field] = data.message;
          const message =
            xhr.status === 413
              ? 'That file is too large.'
              : typeof data.message === 'string'
                ? data.message
                : 'The upload did not work. Please try again.';
          reject(new ApiError(message, xhr.status, fields));
        };
        xhr.send(body);
      }),
    [session?.token, logout],
  );

  const value = useMemo<AuthValue>(
    () => ({ user: session?.user ?? null, isAdmin: session?.user.role === 'admin', login, logout, request, download, upload }),
    [session, login, logout, request, download, upload],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const v = useContext(AuthContext);
  if (!v) throw new Error('useAuth must be used inside AuthProvider');
  return v;
}
