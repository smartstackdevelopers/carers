import { cleanVideoLink, looksLikeVideo, toPublicHomeVideo, VIDEO_FILE_RE } from './home-video.js';

describe('cleanVideoLink', () => {
  it.each([
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtu.be/dQw4w9WgXcQ',
    'https://www.youtube.com/shorts/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://vimeo.com/1085618966',
    'https://vimeo.com/1085618966/9f327e4ed9',
    'https://player.vimeo.com/video/1085618966?h=9f327e4ed9',
    'https://cdn.example.com/videos/hero.mp4',
    'https://cdn.example.com/videos/hero.webm?v=2',
  ])('accepts %s', (url) => {
    expect(cleanVideoLink(` ${url} `)).toBe(new URL(url).toString());
  });

  it.each([
    'http://www.youtube.com/watch?v=dQw4w9WgXcQ', // not https
    'https://www.youtube.com/watch?v=short',
    'https://vimeo.com/channels/staffpicks',
    'https://example.com/page.html',
    'javascript:alert(1)',
    'https://user:pass@cdn.example.com/hero.mp4',
    'not a link',
  ])('rejects %s', (url) => {
    expect(cleanVideoLink(url)).toBeNull();
  });
});

describe('looksLikeVideo', () => {
  it('knows MP4 by its ftyp box', () => {
    expect(looksLikeVideo('.mp4', Buffer.from('0000001866747970', 'hex'))).toBe(true);
    expect(looksLikeVideo('.mp4', Buffer.from('%PDF-1.7 hello'))).toBe(false);
  });
  it('knows WebM by its EBML header', () => {
    expect(looksLikeVideo('.webm', Buffer.from('1a45dfa3a3428681', 'hex'))).toBe(true);
    expect(looksLikeVideo('.webm', Buffer.from('0000001866747970', 'hex'))).toBe(false);
  });
});

describe('toPublicHomeVideo', () => {
  const file = '1b4e28ba-2fa1-41d2-883f-0016d3cca427.mp4';
  it('turns an upload into a media path', () => {
    expect(toPublicHomeVideo({ type: 'file', file, name: 'clip.mp4', size: 10, mime: 'video/mp4' })).toEqual({
      type: 'file',
      src: `/media/${file}`,
      mime: 'video/mp4',
    });
  });
  it('passes links through and ignores anything else', () => {
    expect(toPublicHomeVideo({ type: 'link', url: 'https://youtu.be/dQw4w9WgXcQ' })).toEqual({ type: 'link', url: 'https://youtu.be/dQw4w9WgXcQ' });
    expect(toPublicHomeVideo({ type: 'file', file: '../../etc/passwd', name: 'x', size: 1, mime: 'video/mp4' })).toBeNull();
    expect(toPublicHomeVideo(null)).toBeNull();
  });
  it('only allows server-made file names', () => {
    expect(VIDEO_FILE_RE.test(file)).toBe(true);
    expect(VIDEO_FILE_RE.test('../evil.mp4')).toBe(false);
  });
});
