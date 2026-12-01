/**
 * Extracts the video id from the usual YouTube URL shapes:
 * youtu.be/ID, youtube.com/watch?v=ID, youtube.com/embed/ID, youtube.com/shorts/ID.
 */
export function getYouTubeId(url: string): string {
  const { hostname, pathname, searchParams } = new URL(url);

  const id =
    hostname === 'youtu.be'
      ? pathname.slice(1)
      : (searchParams.get('v') ?? pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1]);

  if (!id) throw new Error(`Not a YouTube video URL: ${url}`);
  return id;
}

export const youTubeWatchUrl = (id: string): string => `https://www.youtube.com/watch?v=${id}`;

/** Privacy-friendly player; only loaded after the visitor clicks play. */
export const youTubeEmbedUrl = (id: string): string =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;

/** hqdefault exists for every video (maxresdefault does not). */
export const youTubeThumbnailUrl = (id: string): string =>
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
