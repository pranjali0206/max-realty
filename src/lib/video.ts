/**
 * Video files live in /public/videos, but the site plays them through /media/<file> (src/app/media/[file]/route.ts).
 * Cloudflare serves static files without Range support (always the whole file, never 206), and Safari on
 * iPhone, iPad and Mac refuses to play a video that way. The route answers Range requests properly.
 */
export const videoSrc = (base: string) => `/media/${base}.mp4`;
export const videoPoster = (base: string) => `/videos/${base}.jpg`;
