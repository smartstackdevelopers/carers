import { COMPANY, FAQS, STATS, TESTIMONIALS } from './data/content';
import { LOCATIONS, ROLES, type Role } from './data/roles';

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

interface SiteData {
  roles: Role[];
  faqs: typeof FAQS;
  testimonials: typeof TESTIMONIALS;
  company: typeof COMPANY | null;
  stats: typeof STATS | null;
}

const replace = <T,>(target: T[], items: T[]) => target.splice(0, target.length, ...items);

/**
 * Loads live vacancies and content before the first render and swaps them into the shared
 * data arrays, so every component keeps importing ROLES, FAQS, ... as before.
 * If the API cannot be reached in time, the built-in content is used.
 */
export async function loadSiteData(timeoutMs = 4000) {
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const site = await api<SiteData>('/site', { signal: ctrl.signal });
    replace(ROLES, site.roles);
    replace(LOCATIONS, Array.from(new Set(site.roles.map((r) => r.location.replace(/ \(.*\)$/, '')))).sort());
    if (site.faqs.length) replace(FAQS, site.faqs);
    if (site.testimonials.length) replace(TESTIMONIALS, site.testimonials);
    if (site.stats?.length) replace(STATS, site.stats);
    if (site.company) Object.assign(COMPANY, site.company);
    return true;
  } catch (err) {
    console.warn('Using built-in site content: the careers API is not reachable.', err);
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}
