import { resolve } from 'node:path';

/** Key in site_settings. */
export const HOME_VIDEO_KEY = 'home_video';

export const VIDEO_EXT = /\.(mp4|m4v|webm)$/i;
export const VIDEO_MAX = 100 * 1024 * 1024;

/** Names the server gives uploaded videos: a UUID and the extension. */
export const VIDEO_FILE_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(mp4|m4v|webm)$/;

/** Folder for uploaded videos: UPLOAD_DIR/media (read when needed, after .env is loaded). */
export const mediaDir = () => resolve(process.env.UPLOAD_DIR || './uploads', 'media');

/** What staff chose for the home page video. No setting means the website's own default video. */
export type HomeVideoSetting =
  | { type: 'file'; file: string; name: string; size: number; mime: string }
  | { type: 'link'; url: string };

/** The same, as the public website needs it (src is relative to the API root). */
export type PublicHomeVideo = { type: 'file'; src: string; mime: string } | { type: 'link'; url: string };

/** Checks the first bytes, so a renamed file of another kind can't pass as a video. */
export function looksLikeVideo(ext: string, head: Buffer): boolean {
  if (ext === '.webm') return head.subarray(0, 4).toString('hex') === '1a45dfa3'; // EBML (Matroska / WebM)
  return head.subarray(4, 8).toString('latin1') === 'ftyp'; // ISO base media (MP4, M4V)
}

export const youtubeId = (u: URL): string | null => {
  const host = u.hostname.replace(/^(www|m)\./, '');
  let id: string | null = null;
  if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com')
    id = u.pathname === '/watch' ? u.searchParams.get('v') : (/^\/(?:embed|shorts|live)\/([^/]+)/.exec(u.pathname)?.[1] ?? null);
  return id && /^[\w-]{11}$/.test(id) ? id : null;
};

export const vimeoId = (u: URL): { id: string; hash: string | null } | null => {
  const host = u.hostname.replace(/^www\./, '');
  const m =
    host === 'vimeo.com'
      ? /^\/(\d+)(?:\/([\da-f]+))?\/?$/.exec(u.pathname)
      : host === 'player.vimeo.com'
        ? /^\/video\/(\d+)\/?$/.exec(u.pathname)
        : null;
  if (!m) return null;
  return { id: m[1], hash: m[2] ?? u.searchParams.get('h') };
};

/**
 * Accepts a YouTube or Vimeo address, or an https link straight to an .mp4 / .webm file.
 * Returns the link to store, or null when it is none of these.
 */
export function cleanVideoLink(raw: string): string | null {
  let u: URL;
  try {
    u = new URL(raw.trim());
  } catch {
    return null;
  }
  if (u.protocol !== 'https:' || u.username || u.password) return null;
  if (youtubeId(u) || vimeoId(u) || VIDEO_EXT.test(u.pathname)) return u.toString();
  return null;
}

export function toPublicHomeVideo(value: unknown): PublicHomeVideo | null {
  const v = value as HomeVideoSetting | null;
  if (v?.type === 'file' && VIDEO_FILE_RE.test(v.file)) return { type: 'file', src: `/media/${v.file}`, mime: v.mime };
  if (v?.type === 'link' && typeof v.url === 'string') return { type: 'link', url: v.url };
  return null;
}
