const VIDEO_ID = /^[\w-]{11}$/;
const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
]);
const PATHS_ENDING_IN_VIDEO_ID = new Set(["shorts", "live", "embed"]);

export function youTubeUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function thumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
}

export function videoIdFromLink(text: string): string | undefined {
  const link = text.trim();
  const url = parseUrl(link) ?? parseUrl(`https://${link}`);
  const candidate = url ? videoIdCandidate(url) : undefined;
  return candidate && VIDEO_ID.test(candidate) ? candidate : undefined;
}

function parseUrl(text: string): URL | undefined {
  return URL.canParse(text) ? new URL(text) : undefined;
}

function videoIdCandidate(url: URL): string | null | undefined {
  const [firstPath = "", secondPath] = url.pathname.split("/").filter(Boolean);
  if (url.hostname === "youtu.be") return firstPath;
  if (!YOUTUBE_HOSTS.has(url.hostname)) return undefined;
  return PATHS_ENDING_IN_VIDEO_ID.has(firstPath)
    ? secondPath
    : url.searchParams.get("v");
}
