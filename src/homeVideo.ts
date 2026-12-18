import { IMAGES } from './data/site';

/** What the super admin chose in the dashboard (Website settings → Home page video). */
export type HomeVideo = { type: 'file'; src: string; mime: string } | { type: 'link'; url: string };

/** Filled from /api/site before the first render (src/api.ts). null: PST Group's own video. */
export const HOME_VIDEO: { current: HomeVideo | null } = { current: null };

/** How to play it: an embedded player (YouTube, Vimeo) or a plain <video> file. */
export type VideoSource = { kind: 'iframe'; src: string; poster?: string } | { kind: 'file'; src: string; type?: string };

const DEFAULT: VideoSource = { kind: 'iframe', src: IMAGES.homeVideo, poster: IMAGES.homePoster };

function youtubeId(u: URL) {
  const host = u.hostname.replace(/^(www|m)\./, '');
  let id: string | null = null;
  if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com')
    id = u.pathname === '/watch' ? u.searchParams.get('v') : (/^\/(?:embed|shorts|live)\/([^/]+)/.exec(u.pathname)?.[1] ?? null);
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

function vimeoId(u: URL) {
  const host = u.hostname.replace(/^www\./, '');
  const m =
    host === 'vimeo.com'
      ? /^\/(\d+)(?:\/([\da-f]+))?\/?$/.exec(u.pathname)
      : host === 'player.vimeo.com'
        ? /^\/video\/(\d+)\/?$/.exec(u.pathname)
        : null;
  return m ? { id: m[1], hash: m[2] ?? u.searchParams.get('h') } : null;
}

/**
 * Turns the saved choice into something the page can play: muted, looping, without controls.
 * `apiUrl` is prefixed to uploaded files (they are served by the API).
 */
export function videoSource(video: HomeVideo | null, apiUrl: string): VideoSource {
  if (!video) return DEFAULT;
  if (video.type === 'file') return { kind: 'file', src: `${apiUrl}${video.src}`, type: video.mime };
  let u: URL;
  try {
    u = new URL(video.url);
  } catch {
    return DEFAULT;
  }
  const yt = youtubeId(u);
  if (yt)
    return {
      kind: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&mute=1&loop=1&playlist=${yt}&controls=0&playsinline=1&rel=0&disablekb=1`,
      poster: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`,
    };
  const vimeo = vimeoId(u);
  if (vimeo)
    return {
      kind: 'iframe',
      src: `https://player.vimeo.com/video/${vimeo.id}?${vimeo.hash ? `h=${vimeo.hash}&` : ''}background=1&autoplay=1&loop=1&muted=1&dnt=1`,
    };
  if (/\.(mp4|m4v|webm)$/i.test(u.pathname)) return { kind: 'file', src: u.toString() };
  return DEFAULT;
}
