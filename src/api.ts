import { ROLES, type Role } from './data/roles';
import { HOME_VIDEO, type HomeVideo } from './homeVideo';

/**
 * Talks to the NestJS backend (backend/ folder).
 * In development Vite proxies /api to http://localhost:4000 (see vite.config.ts).
 * In production set VITE_API_URL, e.g. https://api.example.com/api
 */
export const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || '/api';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    /** Field name → message, for showing errors next to form fields. */
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isForm = init.body instanceof FormData;
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { Accept: 'application/json', ...(isForm || !init.body ? {} : { 'Content-Type': 'application/json' }), ...init.headers },
    });
  } catch {
    throw new ApiError('We could not reach our server. Please check your connection and try again.', 0);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const fields: Record<string, string> = { ...(data?.fields ?? {}) };
    if (data?.field && typeof data.message === 'string') fields[data.field] = data.message;
    const message =
      res.status === 429
        ? 'Too many attempts. Please wait a few minutes and try again.'
        : typeof data?.message === 'string'
          ? data.message
          : 'Something went wrong. Please try again.';
    throw new ApiError(message, res.status, fields);
  }
  return data as T;
}

/**
 * Loads what staff manage in the dashboard before the first render:
 * the published vacancies (swapped into ROLES, for the Jobs pages) and the home page video.
 * If the API cannot be reached in time, or has no vacancies, the built-in list and video are used.
 */
export async function loadSiteData(timeoutMs = 3000) {
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const site = await api<{ roles: Role[]; homeVideo?: HomeVideo | null }>('/site', { signal: ctrl.signal });
    if (site.roles?.length) ROLES.splice(0, ROLES.length, ...site.roles);
    HOME_VIDEO.current = site.homeVideo ?? null;
    return true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}
